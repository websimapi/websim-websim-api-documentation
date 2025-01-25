class WebsimAPI {
  constructor() {
    this.baseUrl = '/api/v1';
  }

  async request(endpoint, options = {}) {
    const url = new URL(this.baseUrl + endpoint, window.location.origin);
    
    // Add query parameters
    if (options.params) {
      Object.keys(options.params).forEach(key => {
        if (options.params[key] != null && options.params[key] !== '') {
          url.searchParams.append(key, options.params[key]);
        }
      });
    }

    try {
      const response = await fetch(url, {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        },
        body: options.body ? JSON.stringify(options.body) : undefined
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Current Context
  async getCurrentContext() {
    const results = await Promise.all([
      window.websim.getUser(),
      window.websim.getCreatedBy(),
      window.websim.getCurrentProject()
    ]);
    return {
      user: results[0],
      creator: results[1],
      project: results[2]
    };
  }

  // Feed Endpoints
  async getUserFeed(params) {
    return this.request('/user/feed', { params });
  }

  async getTrendingFeed(params) {
    return this.request('/feed/trending', { params });
  }

  async searchFeed(sort, search, params) {
    return this.request(`/feed/search/${sort}/${search}`, { params });
  }

  // User Endpoints
  async getUser(username) {
    return this.request(`/users/${username}`);
  }

  async getUserFeed(username, params) {
    return this.request(`/users/${username}/feed`, { params });
  }

  // Follow System
  async followUser(username) {
    return this.request(`/users/${username}/follow`, { method: 'POST' });
  }

  async unfollowUser(username) {
    return this.request(`/users/${username}/follow`, { method: 'DELETE' });
  }

  async getFollowers(params) {
    return this.request('/user/followers', { params });
  }

  async getFollowing(params) {
    return this.request('/user/following', { params });
  }

  // Projects & Sites
  async getUserProjects(params) {
    return this.request('/user/projects', { params });
  }

  async getProject(id) {
    return this.request(`/projects/${id}`);
  }

  async getSite(id) {
    return this.request(`/sites/${id}`);
  }

  // Comments
  async createComment(projectId, content, parentCommentId = null) {
    return this.request(`/projects/${projectId}/comments`, {
      method: 'POST',
      body: { content, parent_comment_id: parentCommentId }
    });
  }

  async getComments(projectId, params) {
    return this.request(`/projects/${projectId}/comments`, { params });
  }

  async getCommentReplies(projectId, commentId, params) {
    return this.request(`/projects/${projectId}/comments/${commentId}/replies`, { params });
  }
}

// Initialize API
window.api = new WebsimAPI();