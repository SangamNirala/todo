import axios from 'axios';

const EMERGENT_API_KEY = process.env.REACT_APP_EMERGENT_API_KEY;
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

// Try emergent API first, fallback to Gemini
const useEmergentAPI = EMERGENT_API_KEY && EMERGENT_API_KEY.startsWith('sk-emergent');

const EMERGENT_API_URL = 'https://api.emergent.sh/v1/chat/completions';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

export const sendMessageToGemini = async (message, pageContent, history = []) => {
  try {
    if (useEmergentAPI) {
      return await sendMessageToEmergent(message, pageContent, history);
    } else {
      return await sendMessageToGeminiAPI(message, pageContent, history);
    }
  } catch (error) {
    console.error("API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please check your internet connection or API configuration.";
  }
};

const sendMessageToEmergent = async (message, pageContent, history = []) => {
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

  // Format messages for OpenAI-compatible API
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map(msg => ({
      role: msg.role === 'model' ? 'assistant' : msg.role,
      content: msg.text
    })),
    { role: "user", content: message }
  ];

  const payload = {
    model: "gpt-4o-mini", // Using a common model name
    messages: messages,
    max_tokens: 500,
    temperature: 0.7
  };

  const response = await axios.post(EMERGENT_API_URL, payload, {
    headers: {
      'Authorization': `Bearer ${EMERGENT_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  if (response.data.choices && response.data.choices[0].message) {
    return response.data.choices[0].message.content;
  } else {
    throw new Error("Invalid response format from Emergent API");
  }
};

const sendMessageToGeminiAPI = async (message, pageContent, history = []) => {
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
      ...formattedHistory,
      {
        role: "user",
        parts: [{ text: message }]
      }
    ]
  };

  const response = await axios.post(GEMINI_API_URL, payload);
  
  if (response.data.candidates && response.data.candidates[0].content) {
    return response.data.candidates[0].content.parts[0].text;
  } else {
    throw new Error("Invalid response format from Gemini");
  }
};
