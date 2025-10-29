import API from "./api";

export const register = async (data) => {
  const res = await API.post("/users/register", data);
  return res.data;
};

export const login = async (data) => {
  const res = await API.post("/users/login", data);
  return res.data;
};
