const AUTH_URL = "http://4.224.186.213/evaluation-service/auth";
const CLIENT_DATA_KEY = "campus-notifications-auth";

export function getStoredAuth() {
  try {
    const raw = window.localStorage.getItem(CLIENT_DATA_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredAuth(auth) {
  try {
    window.localStorage.setItem(CLIENT_DATA_KEY, JSON.stringify(auth));
  } catch {
    // ignore localStorage errors
  }
}

export async function fetchAuthToken({ email, name, rollNo, accessCode, clientID, clientSecret }) {
  const body = { email, name, rollNo, accessCode, clientID, clientSecret };
  const response = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const responseText = await response.text();
    let message = responseText;
    try {
      const errorBody = JSON.parse(responseText);
      message = errorBody.message || JSON.stringify(errorBody);
    } catch {
      // ignore parse failure
    }
    throw new Error(`Auth request failed with status ${response.status}: ${message}`);
  }

  const json = await response.json();
  if (!json.access_token) {
    throw new Error("Auth response did not include access_token");
  }

  const auth = {
    access_token: json.access_token,
    token_type: json.token_type ?? "Bearer",
    expires_in: json.expires_in ?? 0,
    created_at: Date.now(),
  };

  setStoredAuth(auth);
  return auth;
}
