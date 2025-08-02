import api from './api';

// Description: Book an appointment
// Endpoint: POST /api/appointments
// Request: { patientName: string, doctorName: string, date: string, time: string, reason: string }
// Response: { success: boolean, message: string, appointment: { id: string, patientName: string, doctorName: string, date: string, time: string, reason: string } }
export const bookAppointment = (data: {
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Appointment booked successfully",
        appointment: {
          id: Math.random().toString(36).substring(2, 15),
          ...data
        }
      });
    }, 800);
  });
  
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/appointments', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get all appointments
// Endpoint: GET /api/appointments
// Request: {}
// Response: { appointments: Array<{ id: string, patientName: string, doctorName: string, date: string, time: string, reason: string }> }
export const getAppointments = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        appointments: [
          {
            id: "app1",
            patientName: "Anjali Sharma",
            doctorName: "Dr. Ramesh Iyer",
            date: "2023-12-15",
            time: "10:00",
            reason: "Regular checkup"
          },
          {
            id: "app2",
            patientName: "Vikram Malhotra",
            doctorName: "Dr. Priya Patel",
            date: "2023-12-18",
            time: "14:30",
            reason: "Follow-up consultation"
          },
          {
            id: "app3",
            patientName: "Neha Gupta",
            doctorName: "Dr. Suresh Kumar",
            date: "2023-12-20",
            time: "11:15",
            reason: "Blood test results review"
          }
        ]
      });
    }, 800);
  });
  
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/appointments');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};