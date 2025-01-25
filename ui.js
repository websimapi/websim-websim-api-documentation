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
      const method = form.dataset.method || 'GET';
      const resultDiv = form.nextElementSibling;
      const formData = new FormData(form);
      const params = Object.fromEntries(formData.entries());

      try {
        resultDiv.textContent = 'Loading...';
        resultDiv.classList.add('active');

        let result;
        const paramKeys = ['first', 'last', 'before', 'after', 'range', 'feed', 'class', 'has_site', 'posted', 'sort_by', 'query', 'count'];
        const queryParams = {};
        paramKeys.forEach(key => {
          if (params[key]) queryParams[key] = params[key];
        });
        
        switch(method) {
          case 'POST':
            if (endpoint.includes('/comments')) {
              result = await window.api.createComment(params.id, params.content, params.parent_comment_id);
            } else if (endpoint.includes('/follow')) {
              result = await window.api.followUser(params.user);
            }
            break;
            
          case 'DELETE':
            if (endpoint.includes('/follow')) {
              result = await window.api.unfollowUser(params.user);
            }
            break;
            
          default: // GET
            let path = endpoint;
            // Replace path parameters
            if (path.includes('{user}')) path = path.replace('{user}', params.user);
            if (path.includes('{id}')) path = path.replace('{id}', params.id);
            if (path.includes('{comment_id}')) path = path.replace('{comment_id}', params.comment_id);
            if (path.includes('{sort}')) path = path.replace('{sort}', params.sort);
            if (path.includes('{search}')) path = path.replace('{search}', params.search);
            
            result = await window.api.request(path, { params: queryParams });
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