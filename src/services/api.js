import axios from 'axios';

axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/auth';
        }
        return Promise.reject(error);
    }
);

// Auth
export const signup = (data) => api.post('/signup', data);
export const login = (data) => api.post('/login', data);
export const getMe = () => api.get('/users/me');

// Meals
export const getMeals = () => api.get('/meals');
export const searchMeals = (query) => api.get(`/meals/search?q=${query}`);
export const addMeal = (data) => api.post('/meals', {
    meal_name: data.meal_name,
    quantity: data.quantity || 100,
    unit: data.unit || 'grams'
});
export const deleteMeal = (id) => api.delete(`/meals/${id}`);

// Workouts
export const getWorkouts = () => api.get('/workouts/');
export const addWorkout = (data) => api.post('/workouts/', data);
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`);

// Goals
export const getGoals = () => api.get('/goals/');
export const setGoals = (data) => api.post('/goals/', data);

export default api;
