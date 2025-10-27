import Api from "../api/apiService.js";

export class AuthService {

    async createAccount(fullname, username,email, password) {
        try {
            const response = await Api.post('/users/register', {fullname, username, email, password})
            console.log('Registration response:', response);
            
            if(response.status === 200 || response.status === 201){
                return this.login(email, password);
            }else{
                throw new Error('Failed to create account');
            }

        } catch (error) {   
            console.error('Error creating account:', error);
            
            // Extract more detailed error information
            if (error.response) {
                // Server responded with error status
                const status = error.response.status;
                const message = error.response.data?.message || error.response.data?.error || 'Registration failed';
                console.error(`Server error ${status}:`, error.response.data);
                throw new Error(`${message} (Status: ${status})`);
            } else if (error.request) {
                // Request was made but no response received
                console.error('No response received:', error.request);
                throw new Error('Unable to connect to server. Please check if the backend is running.');
            } else {
                // Something else happened
                console.error('Request setup error:', error.message);
                throw new Error(error.message || 'Registration failed');
            }
        }
    }

    async login(email, password) {
        try {
            const response = await Api.post('/users/login', {email, password})
            console.log('Login response:', response);
            
            if(response.status === 200){
                return response;
            }else{
                throw new Error('Failed to login');
            }

        } catch (error) {   
            console.error('Error logging in:', error);
            
            // Extract more detailed error information
            if (error.response) {
                const status = error.response.status;
                const message = error.response.data?.message || error.response.data?.error || 'Login failed';
                console.error(`Server error ${status}:`, error.response.data);
                throw new Error(`${message} (Status: ${status})`);
            } else if (error.request) {
                console.error('No response received:', error.request);
                throw new Error('Unable to connect to server. Please check if the backend is running.');
            } else {
                console.error('Request setup error:', error.message);
                throw new Error(error.message || 'Login failed');
            }
        }
    }

    async logout() {
        try {
            const response = await Api.post('/users/logout')
            if(response.status === 200){
                return response;
            }else{
                throw new Error('Failed to logout');
            }

        } catch (error) {   
            console.error('Error logging out:', error);
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            const response = await Api.get('/users/get-current-user')
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to get current user');
            }

        } catch (error) {   
            console.error('Error getting current user:', error);
            throw error;
        }
    }
    async getAllUsers() {
        try {
            const response = await Api.get('/users/')
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to get all users');
            }

        } catch (error) {   
            console.error('Error getting all users:', error);
            throw error;
        }
    }

}

const authService = new AuthService();

export default authService;