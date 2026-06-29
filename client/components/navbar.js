const Navbar = {
  render: async () => {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    const isLoggedIn  = auth.isAuthenticated();
    const currentUser = auth.getCurrentUser();
    const path        = window.location.pathname;

    const isActive = (p) => path === p ? 'active' : '';
    const isActiveStart = (p) => path.startsWith(p) ? 'active' : '';

    if (isLoggedIn && currentUser) {
      // ── Desktop/Mobile Sleek Top Navbar ────────────────────────────────
      placeholder.innerHTML = `
        <nav class="navbar">
          <div class="container navbar-container" style="width:100%;">
            <a href="/feed" class="navbar-logo">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:26px;height:26px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
              </svg>
              ConnectHub
            </a>

            <!-- Header Quick Info/Search (Desktop) -->
            <div class="navbar-search-bar" style="display:none; max-width:280px; width:100%; position:relative;">
              <!-- Placeholder for top search if needed -->
            </div>

            <!-- Mobile actions (privacy + avatar) -->
            <div class="navbar-mobile-actions" style="display:none;" id="mobile-nav-right">
              <a href="/privacy" style="display:flex;align-items:center;padding:0.5rem;color:var(--text-secondary);">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:22px;height:22px;"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
              </a>
              <a href="/profile/${currentUser.username}">
                <img src="${currentUser.profilePicture || '/uploads/default-avatar.png'}" alt="${currentUser.username}" class="avatar avatar-sm">
              </a>
            </div>
          </div>
        </nav>

        <!-- ── Mobile Bottom Tab Bar ─────────────────────────── -->
        <nav class="bottom-nav" id="bottom-nav">
          <a href="/feed" class="bottom-nav-item ${isActive('/feed')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="${path==='/feed'?'currentColor':'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>
            Home
          </a>
          <a href="/explore" class="bottom-nav-item ${isActive('/explore')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l2.5-7.5L12 12l-2.5 7.5L12 12z" /></svg>
            Explore
          </a>
          <a href="/reels" class="bottom-nav-item ${isActive('/reels')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125" /></svg>
            Reels
          </a>
          <a href="/messages" class="bottom-nav-item ${isActiveStart('/messages')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="${path.startsWith('/messages')?'currentColor':'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/></svg>
            <span id="bottom-unread-badge" class="bottom-nav-badge" style="display:none;">0</span>
            Chat
          </a>
          <a href="/notifications" class="bottom-nav-item nav-badge-container ${isActive('/notifications')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="${path==='/notifications'?'currentColor':'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/></svg>
            <span id="bottom-unread-alerts" class="bottom-nav-badge" style="display:none;">0</span>
            Alerts
          </a>
        </nav>
      `;

      // ── Left Sidebar Navigation (Populated if placeholder exists) ──
      const sidebarPlaceholder = document.getElementById('left-sidebar-placeholder');
      if (sidebarPlaceholder) {
        sidebarPlaceholder.innerHTML = `
          <a href="/feed" class="sidebar-nav-item ${isActive('/feed')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>
            </svg>
            <span>Home</span>
          </a>
          <a href="/search" class="sidebar-nav-item ${isActive('/search')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>
            </svg>
            <span>Search</span>
          </a>
          <a href="/explore" class="sidebar-nav-item ${isActive('/explore')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 12l2.5-7.5L12 12l-2.5 7.5L12 12z" />
            </svg>
            <span>Explore</span>
          </a>
          <a href="/reels" class="sidebar-nav-item ${isActive('/reels')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125" />
            </svg>
            <span>Reels</span>
          </a>
          <a href="/create-post" class="sidebar-nav-item ${isActive('/create-post')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span>Create Post</span>
          </a>
          <a href="/messages" class="sidebar-nav-item ${isActiveStart('/messages')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/>
            </svg>
            <span>Messages</span>
            <span id="sidebar-unread-messages" class="sidebar-badge" style="display:none;">0</span>
          </a>
          <a href="/notifications" class="sidebar-nav-item ${isActive('/notifications')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/>
            </svg>
            <span>Notifications</span>
            <span id="sidebar-unread-alerts" class="sidebar-badge" style="display:none;">0</span>
          </a>
          <a href="/profile/${currentUser.username}" class="sidebar-nav-item ${isActiveStart('/profile/')}">
            <img src="${currentUser.profilePicture || '/uploads/default-avatar.png'}" alt="${currentUser.username}" class="avatar avatar-xs" style="width:22px; height:22px; margin-right: 2px;">
            <span>Profile</span>
          </a>
          <a href="/privacy" class="sidebar-nav-item ${isActive('/privacy')}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
            </svg>
            <span>Privacy</span>
          </a>
          <button id="sidebar-logout-btn" class="sidebar-nav-item" style="cursor:pointer; background:none; border:none; width:100%; text-align:left;">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"/>
            </svg>
            <span>Exit</span>
          </button>
        `;
      }


      // Show mobile actions on small screen resizing
      const mobileRight = document.getElementById('mobile-nav-right');
      if (mobileRight) {
        const applyMobileVisibility = () => {
          mobileRight.style.display = window.innerWidth <= 768 ? 'flex' : 'none';
        };
        applyMobileVisibility();
        window.addEventListener('resize', applyMobileVisibility);
      }

      // Logout triggers
      const triggerLogout = (e) => {
        e.preventDefault();
        auth.logout();
      };
      
      const sidebarLogoutBtn = document.getElementById('sidebar-logout-btn');
      if (sidebarLogoutBtn) sidebarLogoutBtn.addEventListener('click', triggerLogout);

      // Load badges for alerts & conversations
      Navbar.updateBadges();

    } else {
      // ── Guest simple navbar ──────────────────────────────────────────
      placeholder.innerHTML = `
        <nav class="navbar">
          <div class="container navbar-container">
            <a href="/" class="navbar-logo">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:26px;height:26px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
              </svg>
              ConnectHub
            </a>
            <ul class="navbar-links">
              <li><a href="/login" class="navbar-link ${path==='/login'?'active':''}">Sign In</a></li>
              <li><a href="/register" class="btn btn-primary" style="padding:0.45rem 1rem;font-size:0.875rem;">Sign Up Free</a></li>
            </ul>
          </div>
        </nav>
      `;
    }
  }
};

Navbar.updateBadges = async () => {
  const isLoggedIn  = auth.isAuthenticated();
  const currentUser = auth.getCurrentUser();
  if (!isLoggedIn || !currentUser) return;

  try {
    // 1. Alerts
    const alertsRes = await api.get('/notifications');
    const unreadAlerts = alertsRes.data.filter(n => !n.read).length;
    const alertEl1 = document.getElementById('bottom-unread-alerts');
    const alertEl2 = document.getElementById('sidebar-unread-alerts');
    if (unreadAlerts > 0) {
      if (alertEl1) { alertEl1.textContent = unreadAlerts; alertEl1.style.display = 'flex'; }
      if (alertEl2) { alertEl2.textContent = unreadAlerts; alertEl2.style.display = 'flex'; }
    } else {
      if (alertEl1) { alertEl1.style.display = 'none'; alertEl1.textContent = '0'; }
      if (alertEl2) { alertEl2.style.display = 'none'; alertEl2.textContent = '0'; }
    }

    // 2. Messages
    const msgRes = await api.get('/messages/conversations');
    const unreadMsgs = msgRes.data.reduce((acc, convo) => acc + (convo.unread || 0), 0);
    const msgEl1 = document.getElementById('bottom-unread-badge');
    const msgEl2 = document.getElementById('sidebar-unread-messages');
    if (unreadMsgs > 0) {
      if (msgEl1) { msgEl1.textContent = unreadMsgs; msgEl1.style.display = 'flex'; }
      if (msgEl2) { msgEl2.textContent = unreadMsgs; msgEl2.style.display = 'flex'; }
    } else {
      if (msgEl1) { msgEl1.style.display = 'none'; msgEl1.textContent = '0'; }
      if (msgEl2) { msgEl2.style.display = 'none'; msgEl2.textContent = '0'; }
    }

    // 3. Dynamic Browser Tab Title Badge
    const totalUnread = unreadAlerts + unreadMsgs;
    const cleanTitle = document.title.replace(/^\(\d+\)\s*/, '');
    if (totalUnread > 0) {
      document.title = `(${totalUnread}) ${cleanTitle}`;
    } else {
      document.title = cleanTitle;
    }
  } catch (err) {
    console.error('Navbar badge error:', err);
  }
};

document.addEventListener('DOMContentLoaded', Navbar.render);
window.Navbar = Navbar;
