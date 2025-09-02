export function saveAuth(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}

export function getRole() {
  return localStorage.getItem("role");
}

export function isLoggedIn() {
  return !!localStorage.getItem("token");
}
