import api from './api';

// Description: User login
// Endpoint: POST /api/auth/login
// Request: { email: string, password: string }
// Response: { accessToken: string, refreshToken: string, user: { name: string, email: string, role: string } }
export const login = (data: { email: string; password: string }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        user: {
          name: "Ramesh Kumar",
          email: data.email,
          role: "patient"
        }
      });
    }, 800);
  });

  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.post('/api/auth/login', data);
  //   return response.data;
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: User registration
// Endpoint: POST /api/auth/register
// Request: { name: string, email: string, password: string }
// Response: { accessToken: string, user: { name: string, email: string, role: string } }
export const register = (data: { name: string; email: string; password: string }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        accessToken: "mock-access-token",
        user: {
          name: data.name,
          email: data.email,
          role: "patient"
        }
      });
    }, 800);
  });

  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.post('/api/auth/register', data);
  //   return response.data;
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: User logout
// Endpoint: POST /api/auth/logout
// Request: {}
// Response: { success: boolean }
export const logout = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true
      });
    }, 500);
  });

  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/auth/logout');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};