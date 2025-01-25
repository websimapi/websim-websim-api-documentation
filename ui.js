// UI handling code
document.addEventListener('DOMContentLoaded', () => {
  // Add copy buttons to code blocks
  document.querySelectorAll('pre').forEach(block => {
    const button = document.createElement('button');
    button.className = 'copy-button';
    button.innerText = 'Copy';
    block.appendChild(button);
    
    button.addEventListener('click', () => {
      const code = block.querySelector('code');
      navigator.clipboard.writeText(code.innerText);
      button.innerText = 'Copied!';
      setTimeout(() => button.innerText = 'Copy', 2000);
    });
  });

  // Handle form submissions
  document.querySelectorAll('.api-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const endpoint = form.dataset.endpoint;
      const resultDiv = form.nextElementSibling;
      const formData = new FormData(form);
      const params = Object.fromEntries(formData.entries());

      try {
        resultDiv.textContent = 'Loading...';
        resultDiv.classList.add('active');
        
        let result;
        switch(endpoint) {
          case '/user/feed':
            result = await window.api.getUserFeed(params);
            break;
          case '/feed/trending':
            result = await window.api.getTrendingFeed(params);
            break;
          case '/feed/search/{sort}/{search}':
            const sort = params.sort;
            const search = params.search;
            result = await window.api.searchFeed(sort, search, params);
            break;
          case '/users/{user}':
            const user = params.user;
            result = await window.api.getUserDetails(user);
            break;
          case '/users/{user}/feed':
            const userFeed = params.user;
            result = await window.api.getUserFeedForUser(userFeed, params);
            break;
          case '/users/{user}/follow':
            const followUser = params.user;
            result = await window.api.followUser(followUser);
            break;
          case '/users/{user}/unfollow':
            const unfollowUser = params.user;
            result = await window.api.unfollowUser(unfollowUser);
            break;
          case '/user/followers':
            result = await window.api.getCurrentUserFollowers(params);
            break;
          case '/user/following':
            result = await window.api.getCurrentUserFollowing(params);
            break;
          case '/user/projects':
            result = await window.api.getCurrentUserProjects(params);
            break;
          case '/projects/{id}':
            const projectId = params.id;
            result = await window.api.getProjectDetails(projectId);
            break;
          case '/sites/{id}':
            const siteId = params.id;
            result = await window.api.getSiteDetails(siteId);
            break;
          case '/projects/{id}/comments':
            const commentProjectId = params.id;
            result = await window.api.getCommentsForProject(commentProjectId, params);
            break;
          case '/projects/{id}/comments/{comment_id}/replies':
            const replyProjectId = params.id;
            const replyCommentId = params.comment_id;
            result = await window.api.getRepliesForComment(replyProjectId, replyCommentId, params);
            break;
          case '/projects/{id}/comments/create':
            const createCommentProjectId = params.id;
            const commentContent = params.content;
            const parentCommentId = params.parent_comment_id;
            result = await window.api.createComment(createCommentProjectId, commentContent, parentCommentId);
            break;
        }

        resultDiv.textContent = JSON.stringify(result, null, 2);
      } catch (error) {
        resultDiv.textContent = `Error: ${error.message}`;
      }
    });
  });
});

// Test current context
async function testCurrentContext() {
  const resultDiv = document.getElementById('context-result');
  try {
    resultDiv.textContent = 'Loading...';
    resultDiv.classList.add('active');
    const context = await window.api.getCurrentContext();
    resultDiv.textContent = JSON.stringify(context, null, 2);
  } catch (error) {
    resultDiv.textContent = `Error: ${error.message}`;
  }
}