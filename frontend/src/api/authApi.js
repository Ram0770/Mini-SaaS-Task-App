import client from "./client";

export const signup = async (payload) => {
  const { data } = await client.post("/auth/signup", payload);
  return data;
};

export const login = async (payload) => {
  const { data } = await client.post("/auth/login", payload);
  return data;
};
