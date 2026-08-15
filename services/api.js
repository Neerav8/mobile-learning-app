const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=8';

export async function fetchLearningItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }
  return response.json();
}
