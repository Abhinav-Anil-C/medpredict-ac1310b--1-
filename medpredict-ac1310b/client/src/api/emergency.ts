import api from './api';

// Description: Send emergency SOS alert
// Endpoint: POST /api/emergency/sos
// Request: { contactName: string, contactNumber: string }
// Response: { success: boolean, message: string }
export const sendEmergencySOS = (data: {
  contactName: string;
  contactNumber: string;
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: `Emergency alert sent to ${data.contactName} at ${data.contactNumber}`
      });
    }, 1000);
  });
  
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/emergency/sos', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};