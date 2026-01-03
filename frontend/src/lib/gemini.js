import axios from 'axios';

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

export const sendMessageToGemini = async (message, pageContent, history = []) => {
  try {
    // Construct the context-aware prompt
    const systemPrompt = `You are a helpful AI assistant embedded in a Todo List application. 
    The user is asking a question about the current page content or general help.
    
    CURRENT PAGE CONTENT:
    """
    ${pageContent.slice(0, 20000)} 
    """
    
    Instructions:
    - Answer the user's question based on the page content above.
    - If the user asks about tasks, reference the specific tasks visible in the content.
    - Be concise and helpful.
    - Format your response with simple text, using bullet points if necessary.
    `;

    // Format history for Gemini
    // Gemini expects: [{ role: "user", parts: [{ text: ... }] }, { role: "model", parts: [{ text: ... }] }]
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: systemPrompt }] 
        },
        ...formattedHistory, // Add conversation history
        {
          role: "user",
          parts: [{ text: message }]
        }
      ]
    };

    const response = await axios.post(API_URL, payload);
    
    if (response.data.candidates && response.data.candidates[0].content) {
      return response.data.candidates[0].content.parts[0].text;
    } else {
      throw new Error("Invalid response format from Gemini");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please check your internet connection or API key.";
  }
};
