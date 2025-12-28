const API = '/api'

export async function tokenLogin(credentials) {
    const resp = await fetch(`${API}/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: credentials.username,
            password: credentials.password
        })
    });
    if (!resp.ok) throw new Error("Usuario o contraseña incorrectos");
    const jsw = await resp.json();  // { access: "...", refresh: "..." }
    return jsw;
}