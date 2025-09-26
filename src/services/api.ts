import { TaskDto, LoginDto, RegisterDto } from '../types/api';

const API_BASE_URL = 'http://localhost:8080/api';

class ApiService {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    console.log('Token from localStorage:', token); // Debug log
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }

  private async handleResponse(response: Response): Promise<any> {
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error:', response.status, errorText);
      
      if (response.status === 401) {
        // Token expired or invalid, logout user
        localStorage.removeItem('token');
        window.location.reload();
        throw new Error('Session expired. Please login again.');
      }
      
      if (response.status === 403) {
        throw new Error('Access denied. Please check your permissions.');
      }
      
      throw new Error(`Request failed: ${response.status} ${errorText}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    }
    return response.text();
  }

  // Méthode spéciale pour les authentifications qui retournent un token directement
  private async handleAuthResponse(response: Response): Promise<string> {
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Auth API Error:', response.status, errorText);
      throw new Error(`Authentication failed: ${response.status} ${errorText}`);
    }
    
    // Pour l'auth, on récupère directement le texte (token)
    const token = await response.text();
    console.log('Received token:', token);
    return token.trim(); // Enlever les espaces éventuels
  }

  async login(credentials: LoginDto): Promise<string> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'text/plain' // On attend du texte, pas du JSON
        },
        body: JSON.stringify(credentials),
      });

      const token = await this.handleAuthResponse(response);
      console.log('Login successful, token received:', token);
      return token;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Login failed. Please check your credentials.');
    }
  }

  async register(userData: RegisterDto): Promise<string> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'text/plain' // On attend du texte, pas du JSON
        },
        body: JSON.stringify(userData),
      });

      const token = await this.handleAuthResponse(response);
      console.log('Registration successful, token received:', token);
      return token;
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Registration failed. Please try again.');
    }
  }

  async getTasks(): Promise<TaskDto[]> {
    try {
      const headers = this.getAuthHeaders();
      console.log('GET /tasks headers:', headers); // Debug log
      
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'GET',
        headers,
        mode: 'cors',
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error('Get tasks error:', error);
      throw new Error('Failed to load tasks. Please try again.');
    }
  }

  async createTask(task: Omit<TaskDto, 'id'>): Promise<TaskDto> {
    try {
      const headers = this.getAuthHeaders();
      console.log('POST /tasks headers:', headers); // Debug log
      console.log('Creating task:', task); // Debug log
      
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers,
        body: JSON.stringify(task),
        mode: 'cors',
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error('Create task error:', error);
      throw new Error('Failed to create task. Please try again.');
    }
  }

  async updateTask(id: number, task: TaskDto): Promise<TaskDto> {
    try {
      const headers = this.getAuthHeaders();
      console.log('PUT /tasks headers:', headers); // Debug log
      
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(task),
        mode: 'cors',
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error('Update task error:', error);
      throw new Error('Failed to update task. Please try again.');
    }
  }

  async deleteTask(id: number): Promise<void> {
    try {
      const headers = this.getAuthHeaders();
      console.log('DELETE /tasks headers:', headers); // Debug log
      
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers,
        mode: 'cors',
      });

      await this.handleResponse(response);
    } catch (error) {
      console.error('Delete task error:', error);
      throw new Error('Failed to delete task. Please try again.');
    }
  }
}

export const apiService = new ApiService();