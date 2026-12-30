// Creates test data through the API, so we never click through the UI to set up.
// This runs on your computer, so it uses localhost (not 10.0.2.2).
const API = process.env.API_URL ?? 'http://localhost:3000';

async function post(path: string, body: object, token?: string) {
  const res = await fetch(API + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path} failed with status ${res.status}`);
  return res.json();
}

export async function createUser() {
  const email = `ws4-${Date.now()}@example.com`;
  const password = `Pw!${Date.now()}`;
  await post('/api/Users', {
    email, password, passwordRepeat: password,
    securityQuestion: { id: 1 }, securityAnswer: 'test',
  });
  return { email, password };
}

export async function loginByApi(email: string, password: string) {
  const data = await post('/rest/user/login', { email, password });
  return data.authentication as { token: string; bid: number };
}

export async function addToBasket(token: string, BasketId: number, ProductId: number) {
  await post('/api/BasketItems', { BasketId, ProductId, quantity: 1 }, token);
}
