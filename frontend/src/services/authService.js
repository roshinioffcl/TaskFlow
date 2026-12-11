import API from "./api";

export const login = async (email, password) => {
  const response = await API.post("/auth/login", {
    email,
    password,
  });

  localStorage.setItem("access_token", response.data.access_token);

  return response.data;
};
export const register = async (username, email, password) => {
  const response = await API.post("/auth/register", {
    username,
    email,
    password,
  });

  return response.data;
};
export const logout = () => {
  localStorage.removeItem("access_token");
};

export const isAuthenticated = () => !!localStorage.getItem("access_token");