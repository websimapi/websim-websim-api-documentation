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
      e.preventDefault(); // Prevent form submission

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
            result = await window.api.searchFeed(params.sort, params.search, params);
            break;
          case '/users/{user}':
            result = await window.api.getUser(params.user);
            break;
          case '/users/{user}/feed':
            result = await window.api.getUserFeed(params.user, params);
            break;
          case '/users/{user}/follow':
            result = await window.api.followUser(params.user);
            break;
          case '/user/followers':
            result = await window.api.getFollowers(params);
            break;
          case '/user/following':
            result = await window.api.getFollowing(params);
            break;
          case '/user/projects':
            result = await window.api.getUserProjects(params);
            break;
          case '/projects/{id}':
            result = await window.api.getProject(params.id);
            break;
          case '/sites/{id}':
            result = await window.api.getSite(params.id);
            break;
          case '/projects/{id}/comments':
            if (form.dataset.method === 'POST') {
              result = await window.api.createComment(params.id, params.content, params.parent_comment_id);
            } else {
              result = await window.api.getComments(params.id, params);
            }
            break;
          case '/projects/{id}/comments/{comment_id}/replies':
            result = await window.api.getCommentReplies(params.id, params.comment_id, params);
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