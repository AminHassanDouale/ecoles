const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function loginApi(email: string, password: string) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Erreur de connexion");
  }

  return res.json(); // { token, user, redirect }
}