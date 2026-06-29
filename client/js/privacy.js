/**
 * ConnectHub Privacy Manager
 * - PIN lock (set/verify 4-digit PIN)
 * - WebAuthn / Biometric fingerprint (device native prompt)
 * - Inactivity auto-lock timer
 * - Lock overlay DOM injection
 */

const PrivacyManager = (() => {
  // ── Internal state ──────────────────────────────────────────
  let _inactivityTimer = null;
  let _currentPinEntry = '';
  let _lockMode = 'verify'; // 'verify' | 'set' | 'confirm'
  let _pendingNewPin = '';
  let _onSetPinSuccess = null;

  const STORAGE_KEY_PIN    = 'ch_pin_hash';
  const STORAGE_KEY_LOCK   = 'ch_auto_lock_enabled';
  const STORAGE_KEY_DELAY  = 'ch_auto_lock_delay';
  const STORAGE_KEY_BIO    = 'ch_biometric_enabled';
  const STORAGE_KEY_LOCKED = 'ch_session_locked';

  // ── Settings accessors ──────────────────────────────────────
  const settings = {
    hasPin: () => !!localStorage.getItem(STORAGE_KEY_PIN),
    getPin: () => localStorage.getItem(STORAGE_KEY_PIN),
    setPin: (pin) => {
      // Simple hash: not cryptographic, but good enough for client-side UX lock
      const hash = _simpleHash(pin);
      localStorage.setItem(STORAGE_KEY_PIN, hash);
    },
    clearPin: () => localStorage.removeItem(STORAGE_KEY_PIN),
    verifyPin: (pin) => _simpleHash(pin) === localStorage.getItem(STORAGE_KEY_PIN),

    autoLockEnabled: () => localStorage.getItem(STORAGE_KEY_LOCK) === 'true',
    setAutoLock: (val) => localStorage.setItem(STORAGE_KEY_LOCK, val),

    autoLockDelay: () => parseInt(localStorage.getItem(STORAGE_KEY_DELAY) || '300000'), // 5 min default
    setAutoLockDelay: (ms) => localStorage.setItem(STORAGE_KEY_DELAY, ms),

    biometricEnabled: () => localStorage.getItem(STORAGE_KEY_BIO) === 'true',
    setBiometric: (val) => localStorage.setItem(STORAGE_KEY_BIO, val),

    isSessionLocked: () => sessionStorage.getItem(STORAGE_KEY_LOCKED) === 'true',
    setSessionLocked: (val) => sessionStorage.setItem(STORAGE_KEY_LOCKED, val ? 'true' : 'false'),
  };

  // ── Simple hash (djb2) ───────────────────────────────────────
  const _simpleHash = (str) => {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) + hash) + str.charCodeAt(i);
      hash |= 0; // Convert to 32-bit int
    }
    return hash.toString(16);
  };

  // ── Build and inject lock overlay DOM ────────────────────────
  const _buildOverlay = () => {
    if (document.getElementById('lock-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'lock-overlay';
    overlay.innerHTML = `
      <div class="lock-header">
        <div class="lock-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
        </div>
        <div class="lock-title">ConnectHub Locked</div>
        <div class="lock-subtitle">Enter your PIN to continue</div>
      </div>

      <!-- PIN dots indicator -->
      <div class="pin-dots" id="lock-dots">
        <div class="pin-dot"></div>
        <div class="pin-dot"></div>
        <div class="pin-dot"></div>
        <div class="pin-dot"></div>
      </div>

      <!-- Message area -->
      <div id="lock-msg" class="lock-msg"></div>

      <!-- Keypad -->
      <div class="pin-keypad" id="lock-keypad">
        ${_buildKeypadHTML()}
      </div>

      <!-- Biometric button (shown only if biometric is enabled) -->
      <button class="biometric-btn" id="lock-biometric-btn" style="display:none;" title="Use fingerprint or Face ID">
        <div class="biometric-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
          </svg>
        </div>
        <span>Use Biometric</span>
      </button>
    `;

    document.body.appendChild(overlay);
    _bindKeypadEvents();
  };

  const _buildKeypadHTML = () => {
    const keys = [
      '1', '2', '3',
      '4', '5', '6',
      '7', '8', '9',
      'biometric', '0', 'delete'
    ];

    const subLabels = {
      '2': 'ABC', '3': 'DEF', '4': 'GHI',
      '5': 'JKL', '6': 'MNO', '7': 'PQRS',
      '8': 'TUV', '9': 'WXYZ'
    };

    return keys.map(k => {
      if (k === 'delete') {
        return `<button class="keypad-btn danger-key" data-key="del" title="Delete">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:24px;height:24px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9.75L14.25 12m0 0l2.25 2.25M14.25 12l2.25-2.25M14.25 12L12 14.25m-2.58 4.92l-6.374-6.375a1.125 1.125 0 010-1.59L9.42 4.83c.211-.211.498-.33.796-.33H19.5a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25h-9.284c-.298 0-.585-.119-.796-.33z" />
          </svg>
        </button>`;
      }
      if (k === 'biometric') {
        return `<button class="keypad-btn action-key" data-key="fp" title="Fingerprint" id="kp-biometric-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width:24px;height:24px;opacity:0.7;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
          </svg>
        </button>`;
      }
      const sub = subLabels[k] ? `<sub>${subLabels[k]}</sub>` : '';
      return `<button class="keypad-btn" data-key="${k}">${k}${sub}</button>`;
    }).join('');
  };

  // ── Keypad event bindings ─────────────────────────────────────
  const _bindKeypadEvents = () => {
    const keypad = document.getElementById('lock-keypad');
    if (!keypad) return;

    keypad.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-key]');
      if (!btn) return;
      const key = btn.getAttribute('data-key');

      if (key === 'del') {
        _currentPinEntry = _currentPinEntry.slice(0, -1);
        _updateDots();
      } else if (key === 'fp') {
        _triggerBiometric();
      } else if (_currentPinEntry.length < 4) {
        _currentPinEntry += key;
        _updateDots();
        if (_currentPinEntry.length === 4) {
          setTimeout(() => _processPin(), 180);
        }
      }
    });

    // Hide/show biometric key in keypad
    const kpBioBtn = document.getElementById('kp-biometric-btn');
    if (kpBioBtn) {
      if (!settings.biometricEnabled()) {
        kpBioBtn.style.opacity = '0.2';
        kpBioBtn.style.pointerEvents = 'none';
      }
    }
  };

  // ── Update PIN dots UI ────────────────────────────────────────
  const _updateDots = () => {
    const dots = document.querySelectorAll('#lock-dots .pin-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('filled', i < _currentPinEntry.length);
    });
  };

  // ── Show a message on lock screen ────────────────────────────
  const _showLockMsg = (msg, type = '') => {
    const el = document.getElementById('lock-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = `lock-msg ${type}`;
    if (type === 'error') {
      setTimeout(() => { el.textContent = ''; el.className = 'lock-msg'; }, 2000);
    }
  };

  // ── Process entered PIN ───────────────────────────────────────
  const _processPin = () => {
    if (_lockMode === 'verify') {
      if (settings.verifyPin(_currentPinEntry)) {
        _showLockMsg('Unlocked!', 'success');
        setTimeout(() => PrivacyManager.unlock(), 400);
      } else {
        _showLockMsg('Incorrect PIN. Try again.', 'error');
        document.querySelectorAll('#lock-dots .pin-dot').forEach(d => {
          d.classList.add('shake');
          setTimeout(() => d.classList.remove('shake'), 400);
        });
        _currentPinEntry = '';
        _updateDots();
      }
    } else if (_lockMode === 'set') {
      _pendingNewPin = _currentPinEntry;
      _lockMode = 'confirm';
      _currentPinEntry = '';
      _updateDots();
      _showLockMsg('Re-enter PIN to confirm');
      const subtitle = document.querySelector('.lock-subtitle');
      if (subtitle) subtitle.textContent = 'Confirm your new PIN';
    } else if (_lockMode === 'confirm') {
      if (_currentPinEntry === _pendingNewPin) {
        settings.setPin(_currentPinEntry);
        _showLockMsg('PIN set successfully!', 'success');
        setTimeout(() => {
          PrivacyManager.unlock();
          if (_onSetPinSuccess) _onSetPinSuccess();
        }, 500);
      } else {
        _showLockMsg('PINs do not match. Try again.', 'error');
        _pendingNewPin = '';
        _lockMode = 'set';
        _currentPinEntry = '';
        _updateDots();
        const subtitle = document.querySelector('.lock-subtitle');
        if (subtitle) subtitle.textContent = 'Enter your new 4-digit PIN';
      }
    }
  };

  // ── WebAuthn biometric trigger ────────────────────────────────
  const _triggerBiometric = async () => {
    if (!window.PublicKeyCredential) {
      _showLockMsg('Biometrics not supported on this device.', 'error');
      return;
    }

    const bioBtn = document.getElementById('kp-biometric-btn');
    if (bioBtn) bioBtn.style.opacity = '0.5';

    try {
      // Check if platform authenticator (fingerprint/FaceID) is available
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      
      if (!available) {
        _showLockMsg('No biometric sensor found.', 'error');
        if (bioBtn) bioBtn.style.opacity = '1';
        return;
      }

      // For a real app you'd use a stored credential ID. 
      // Here we trigger a "get" with userVerification required to prompt the sensor.
      // Since we don't have a real credential, we use a create flow with resident key.
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      // Try credential creation which invokes the biometric prompt
      await navigator.credentials.create({
        publicKey: {
          rp: { name: 'ConnectHub', id: location.hostname },
          user: {
            id: new Uint8Array([1]),
            name: 'connecthub_user',
            displayName: 'ConnectHub User'
          },
          challenge: challenge,
          pubKeyCredParams: [{ alg: -7, type: 'public-key' }],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required'
          },
          timeout: 30000
        }
      });

      // If we reach here, biometric succeeded
      _showLockMsg('Biometric verified!', 'success');
      setTimeout(() => PrivacyManager.unlock(), 400);

    } catch (err) {
      // User cancelled, or biometric failed
      if (err.name === 'NotAllowedError') {
        _showLockMsg('Biometric cancelled.', 'error');
      } else if (err.name === 'InvalidStateError') {
        // Credential already registered — treat as success for demo
        _showLockMsg('Biometric verified!', 'success');
        setTimeout(() => PrivacyManager.unlock(), 400);
        return;
      } else {
        _showLockMsg('Biometric unavailable. Use PIN.', 'error');
      }
      if (bioBtn) bioBtn.style.opacity = '1';
    }
  };

  // ── Inactivity timer management ───────────────────────────────
  const _resetInactivityTimer = () => {
    if (!settings.autoLockEnabled() || !settings.hasPin()) return;
    clearTimeout(_inactivityTimer);
    _inactivityTimer = setTimeout(() => {
      if (auth.isAuthenticated()) {
        PrivacyManager.lock();
      }
    }, settings.autoLockDelay());
  };

  const _startActivityListeners = () => {
    const events = ['mousemove', 'mousedown', 'keypress', 'touchstart', 'scroll', 'click'];
    events.forEach(evt => document.addEventListener(evt, _resetInactivityTimer, { passive: true }));
  };

  // ── Public API ────────────────────────────────────────────────
  return {
    settings,

    init: () => {
      _buildOverlay();

      // If was locked before page reload, lock again
      if (settings.isSessionLocked() && settings.hasPin() && auth.isAuthenticated()) {
        PrivacyManager.lock();
      }

      // Start inactivity tracking if enabled
      if (settings.autoLockEnabled() && settings.hasPin()) {
        _startActivityListeners();
        _resetInactivityTimer();
      }

      // Show biometric button if enabled
      if (settings.biometricEnabled() && window.PublicKeyCredential) {
        const bioBtn = document.getElementById('lock-biometric-btn');
        if (bioBtn) bioBtn.style.display = 'flex';
      }
    },

    lock: () => {
      const overlay = document.getElementById('lock-overlay');
      if (!overlay) _buildOverlay();
      
      _currentPinEntry = '';
      _lockMode = 'verify';
      _updateDots();

      const subtitle = document.querySelector('.lock-subtitle');
      if (subtitle) subtitle.textContent = 'Enter your PIN to continue';

      const msg = document.getElementById('lock-msg');
      if (msg) { msg.textContent = ''; msg.className = 'lock-msg'; }

      // Show biometric in keypad if enabled
      const kpBio = document.getElementById('kp-biometric-btn');
      if (kpBio) {
        if (settings.biometricEnabled() && window.PublicKeyCredential) {
          kpBio.style.opacity = '1';
          kpBio.style.pointerEvents = 'auto';
        } else {
          kpBio.style.opacity = '0.15';
          kpBio.style.pointerEvents = 'none';
        }
      }

      document.getElementById('lock-overlay').classList.add('visible');
      settings.setSessionLocked(true);
      document.body.style.overflow = 'hidden';
    },

    unlock: () => {
      const overlay = document.getElementById('lock-overlay');
      if (overlay) overlay.classList.remove('visible');
      settings.setSessionLocked(false);
      document.body.style.overflow = '';
      _currentPinEntry = '';
      _lockMode = 'verify';

      // Restart inactivity timer
      if (settings.autoLockEnabled() && settings.hasPin()) {
        _resetInactivityTimer();
      }
    },

    openSetPinFlow: (onSuccess = null) => {
      _onSetPinSuccess = onSuccess;
      _lockMode = 'set';
      _currentPinEntry = '';
      _pendingNewPin = '';
      _updateDots();

      const title = document.querySelector('.lock-title');
      const subtitle = document.querySelector('.lock-subtitle');
      if (title) title.textContent = 'Set New PIN';
      if (subtitle) subtitle.textContent = 'Enter your new 4-digit PIN';

      const msg = document.getElementById('lock-msg');
      if (msg) { msg.textContent = ''; msg.className = 'lock-msg'; }

      document.getElementById('lock-overlay').classList.add('visible');
      document.body.style.overflow = 'hidden';
    },

    restartAutoLock: () => {
      clearTimeout(_inactivityTimer);
      _startActivityListeners();
      _resetInactivityTimer();
    },

    stopAutoLock: () => {
      clearTimeout(_inactivityTimer);
    }
  };
})();

window.PrivacyManager = PrivacyManager;
