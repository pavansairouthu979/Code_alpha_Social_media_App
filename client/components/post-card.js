const PostCard = {
  create: (post, onDeleteSuccess = null) => {
    const currentUser = auth.getCurrentUser();
    const isAuthor = currentUser && post.author._id === currentUser._id;
    
    const card = document.createElement('article');
    card.className = 'card post-card';
    card.id = `post-${post._id}`;

    // Format post content with HTML escape and linebreaks
    const contentHtml = utils.escapeHtml(post.content);
    
    // Check if post has media
    let mediaHtml = '';
    if (post.image) {
      const lowerPath = post.image.toLowerCase();
      if (lowerPath.endsWith('.mp4') || lowerPath.endsWith('.webm') || lowerPath.endsWith('.ogg') || lowerPath.endsWith('.mov')) {
        mediaHtml = `
          <div class="post-image-wrapper">
            <video src="${post.image}" controls class="post-video" style="width:100%; border-radius:0; max-height:450px; background:#000; outline:none; display:block;"></video>
          </div>`;
      } else if (lowerPath.endsWith('.mp3') || lowerPath.endsWith('.wav') || lowerPath.endsWith('.aac') || lowerPath.endsWith('.m4a')) {
        mediaHtml = `<audio src="${post.image}" controls class="post-audio" style="width:100%; margin-top:0.5rem; margin-bottom:1rem; outline:none; display:block;"></audio>`;
      } else {
        mediaHtml = `
          <div class="post-image-wrapper" style="cursor: pointer; position:relative;">
            <img src="${post.image}" alt="Post Image" class="post-image" loading="lazy">
            <div class="like-heart-overlay">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="width:100%; height:100%;">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
            </div>
          </div>`;
      }
    }

    // Likes text descriptor helper
    const getLikesDescriptor = (count, liked) => {
      if (count === 0) return 'Be the first to like this';
      if (count === 1) return liked ? 'Liked by you' : 'Liked by 1 person';
      return liked ? `Liked by you and ${count - 1} others` : `Liked by others and ${count - 1} others`;
    };

    // Card inside layout
    card.innerHTML = `
      <div class="post-header">
        <div class="post-author">
          <a href="/profile/${post.author.username}">
            <img src="${post.author.profilePicture || '/uploads/default-avatar.png'}" alt="${post.author.username}" class="avatar avatar-md">
          </a>
          <div class="author-info">
            <div style="display:flex; align-items:center; gap:0.35rem;">
              <a href="/profile/${post.author.username}" class="author-name hover-link">${post.author.fullName}</a>
              ${!isAuthor && !post.isFollowing ? `
                <span style="font-size:0.8rem; color:var(--text-muted);">•</span>
                <button class="inline-follow-btn" data-id="${post.author._id}" style="background:none; border:none; color:var(--primary-color); font-weight:600; cursor:pointer; font-size:0.75rem; padding:0; outline:none;">Follow</button>
              ` : ''}
            </div>
            <span class="author-username">@${post.author.username}</span>
          </div>
        </div>
        <div style="position:relative; display:flex; align-items:center; gap:0.5rem;">
          <span class="post-time">${utils.formatDate(post.createdAt)}</span>
          <button class="btn-icon post-menu-btn" title="Options">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:20px; height:20px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
          </button>
          
          <!-- Dropdown menu -->
          <div class="card post-dropdown-menu" style="display:none; position:absolute; right:0; top:36px; z-index:80; width:150px; padding:0.5rem; box-shadow:var(--shadow-lg);">
            <button class="btn-icon copy-link-btn" style="width:100%; border-radius:var(--radius-sm); font-size:0.85rem; gap:0.5rem; justify-content:flex-start; padding:0.5rem; color:var(--text-primary);">
              🔗 Copy Link
            </button>
            ${isAuthor ? `
              <button class="btn-icon delete-post-btn" style="width:100%; border-radius:var(--radius-sm); font-size:0.85rem; gap:0.5rem; justify-content:flex-start; padding:0.5rem; color:var(--danger-color);">
                🗑️ Delete Post
              </button>
            ` : ''}
          </div>
        </div>
      </div>
      
      <div class="post-caption-block">
        <span class="post-caption-username"><a href="/profile/${post.author.username}" class="hover-link">${post.author.username}</a></span>
        <span class="post-content-text">${contentHtml}</span>
      </div>
      
      ${mediaHtml}
      
      <div class="post-actions" style="border-top:none; padding-top:0;">
        <button class="action-btn like-btn ${post.isLiked ? 'liked' : ''}" data-id="${post._id}" style="padding-left:0;">
          <svg xmlns="http://www.w3.org/2000/svg" fill="${post.isLiked ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
        
        <a href="/posts/${post._id}" class="action-btn comment-icon-btn">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785 4.5 4.5 0 002.384-.635c.504-.242 1.1-.121 1.595.277 1.258.833 2.77 1.302 4.385 1.302z" />
          </svg>
        </a>

        <button class="action-btn share-icon-btn">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186l.543-.272a5.003 5.003 0 003 0l.543.272m-4.086 2.186l.543.272a5.003 5.003 0 003 0l.543-.272M10.5 7.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm0 13.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
          </svg>
        </button>

        <button class="action-btn bookmark-icon-btn" style="margin-left:auto; padding-right:0;">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="bookmark-svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
          </svg>
        </button>
      </div>

      <div class="post-meta-likes">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="width:16px; height:16px; color:var(--danger-color);">
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
        <span class="likes-desc-text">${getLikesDescriptor(post.likesCount, post.isLiked)}</span>
      </div>

      ${post.commentsCount > 0 ? `<a href="/posts/${post._id}" class="view-comments-link">View all ${post.commentsCount} comments</a>` : ''}

      <!-- Inline quick commenting -->
      <form class="post-comment-form-inline">
        <input type="text" placeholder="Add a comment..." class="post-comment-input-inline" required>
        <button type="submit" class="post-comment-btn-inline">Post</button>
      </form>
    `;

    // Bind inline follow button click
    const inlineFollowBtn = card.querySelector('.inline-follow-btn');
    if (inlineFollowBtn) {
      inlineFollowBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        inlineFollowBtn.disabled = true;
        try {
          await api.post(`/users/${post.author._id}/follow`);
          inlineFollowBtn.style.display = 'none';
          const bullet = inlineFollowBtn.previousElementSibling;
          if (bullet) bullet.style.display = 'none';
          toast.success(`Following @${post.author.username}`);
          if (onDeleteSuccess) onDeleteSuccess();
        } catch (err) {
          toast.error(err.message || 'Follow failed');
          inlineFollowBtn.disabled = false;
        }
      });
    }

    // Dropdown toggle trigger
    const menuBtn = card.querySelector('.post-menu-btn');
    const dropdownMenu = card.querySelector('.post-dropdown-menu');
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdownMenu.style.display === 'block';
      // Close all open post dropdowns first
      document.querySelectorAll('.post-dropdown-menu').forEach(el => el.style.display = 'none');
      dropdownMenu.style.display = open ? 'none' : 'block';
    });

    document.addEventListener('click', () => {
      if (dropdownMenu) dropdownMenu.style.display = 'none';
    });

    // Copy Link functionality
    const copyLinkBtn = card.querySelector('.copy-link-btn');
    copyLinkBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const link = `${window.location.origin}/posts/${post._id}`;
      navigator.clipboard.writeText(link).then(() => {
        toast.success('Link copied to clipboard!');
      }).catch(err => {
        toast.error('Failed to copy link');
      });
    });

    // Like functions
    const likeBtn = card.querySelector('.like-btn');
    const likesDescSpan = card.querySelector('.likes-desc-text');
    let isLikeProcessing = false;

    const handleLike = async () => {
      if (isLikeProcessing) return;
      isLikeProcessing = true;
      
      const isLiked = likeBtn.classList.contains('liked');
      const postId = post._id;

      try {
        if (isLiked) {
          const res = await api.delete(`/posts/${postId}/unlike`);
          likeBtn.classList.remove('liked');
          const svg = likeBtn.querySelector('svg');
          if (svg) svg.setAttribute('fill', 'none');
          likesDescSpan.textContent = getLikesDescriptor(res.likesCount, false);
        } else {
          const res = await api.post(`/posts/${postId}/like`);
          likeBtn.classList.add('liked');
          const svg = likeBtn.querySelector('svg');
          if (svg) svg.setAttribute('fill', 'currentColor');
          likesDescSpan.textContent = getLikesDescriptor(res.likesCount, true);
        }
      } catch (err) {
        toast.error(err.message || 'Action failed');
      } finally {
        isLikeProcessing = false;
      }
    };

    // Bind like actions
    likeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleLike();
    });

    // Double tap support
    const imageWrapper = card.querySelector('.post-image-wrapper');
    if (imageWrapper) {
      let lastTap = 0;
      imageWrapper.addEventListener('click', (e) => {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0) {
          // Double-tap!
          const heartOverlay = imageWrapper.querySelector('.like-heart-overlay');
          if (heartOverlay) {
            heartOverlay.classList.remove('pop');
            void heartOverlay.offsetWidth; // Trigger reflow to restart animation
            heartOverlay.classList.add('pop');
          }
          // Perform like if not already liked
          if (!likeBtn.classList.contains('liked')) {
            handleLike();
          }
        }
        lastTap = currentTime;
      });
    }

    // Bookmark / Save feature toggle (stored locally)
    const bookmarkBtn = card.querySelector('.bookmark-icon-btn');
    const bookmarkSvg = bookmarkBtn.querySelector('.bookmark-svg');
    const bookmarkKey = `saved_post_${post._id}`;
    
    // Initial load state
    if (localStorage.getItem(bookmarkKey) === 'true') {
      bookmarkSvg.setAttribute('fill', 'currentColor');
      bookmarkBtn.classList.add('bookmarked');
    }

    bookmarkBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isBookmarked = bookmarkBtn.classList.contains('bookmarked');
      if (isBookmarked) {
        localStorage.removeItem(bookmarkKey);
        bookmarkSvg.setAttribute('fill', 'none');
        bookmarkBtn.classList.remove('bookmarked');
        toast.success('Post removed from bookmarks');
      } else {
        localStorage.setItem(bookmarkKey, 'true');
        bookmarkSvg.setAttribute('fill', 'currentColor');
        bookmarkBtn.classList.add('bookmarked');
        toast.success('Post saved to bookmarks!');
      }
    });

    // Share button
    const shareBtn = card.querySelector('.share-icon-btn');
    shareBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const link = `${window.location.origin}/posts/${post._id}`;
      if (navigator.share) {
        navigator.share({
          title: `ConnectHub Post by ${post.author.fullName}`,
          text: post.content,
          url: link
        }).catch(console.error);
      } else {
        navigator.clipboard.writeText(link).then(() => {
          toast.success('Share link copied to clipboard!');
        }).catch(() => {
          toast.error('Failed to copy share link');
        });
      }
    });

    // Inline commenting logic
    const commentForm = card.querySelector('.post-comment-form-inline');
    const commentInput = card.querySelector('.post-comment-input-inline');
    
    commentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = commentInput.value.trim();
      if (!text) return;

      try {
        const res = await api.post(`/comments/post/${post._id}`, { content: text });
        toast.success('Comment added successfully!');
        commentInput.value = '';
        
        // Dynamically increment comments count on card
        post.commentsCount += 1;
        
        // Remove or update the view comments link
        let viewCommentsLink = card.querySelector('.view-comments-link');
        if (!viewCommentsLink) {
          viewCommentsLink = document.createElement('a');
          viewCommentsLink.className = 'view-comments-link';
          viewCommentsLink.href = `/posts/${post._id}`;
          card.insertBefore(viewCommentsLink, commentForm);
        }
        viewCommentsLink.textContent = `View all ${post.commentsCount} comments`;
      } catch (err) {
        toast.error(err.message || 'Failed to post comment');
      }
    });

    // Event binding: Delete post (if author)
    if (isAuthor) {
      const deleteBtn = card.querySelector('.delete-post-btn');
      deleteBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
          try {
            await api.delete(`/posts/${post._id}`);
            toast.success('Post deleted successfully');
            
            // Visual fade out and remove
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              card.remove();
              if (onDeleteSuccess) onDeleteSuccess();
            }, 300);
          } catch (err) {
            toast.error(err.message || 'Failed to delete post');
          }
        }
      });
    }

    return card;
  }
};

window.PostCard = PostCard;
