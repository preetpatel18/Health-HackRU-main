const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const getHelloMessage = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/hello`);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching message:', error);
    throw error;
  }
};
