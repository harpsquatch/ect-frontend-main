import axios from 'axios';

const FASTAPI_BASE_URL = 'http://127.0.0.1:8000'; // Update if needed

export async function fastapiLogin(username: string, password: string) {
  const params = new URLSearchParams();
  params.append('username', username);
  params.append('password', password);

  const response = await axios.post(
    `${FASTAPI_BASE_URL}/token`,
    params,
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  );
  return response.data; // { access_token, token_type }
} 