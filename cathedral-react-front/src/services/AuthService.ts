import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: 'STUDENT' | 'PROFESSOR' | 'ADMIN';
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    username: string;
    role: string;
    id: number;
}

export const register = async (request: RegisterRequest) => {
    const response = await axios.post<AuthResponse>(`${API_URL}/register`, request);
    return response.data;
};

export const login = async (request: LoginRequest) => {
    const response = await axios.post<AuthResponse>(`${API_URL}/login`, request);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

export const getCurrentUser = () => {
    const userStr = localStorage.getItem('user');
    if (userStr) return JSON.parse(userStr);
    return null;
};
