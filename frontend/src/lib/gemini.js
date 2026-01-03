import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

export const sendMessageToGemini = async (message, pageContent, history = []) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/api/chat`, {
      message,
      pageContent,
      history: history.map(msg => ({
        role: msg.role,
        text: msg.text
      }))
    });
    
    return response.data.response;
  } catch (error) {
    console.error("API Error:", error);
    
    // Better error messages
    if (error.response) {
      console.error("Response error:", error.response.data);
      return `Sorry, I encountered an error: ${error.response.data.detail || 'Unknown error'}`;
    } else if (error.request) {
      return "Sorry, I couldn't reach the AI service. Please check your connection.";
    } else {
      return "Sorry, I encountered an error while processing your request.";
    }
  }
};
