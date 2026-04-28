import client from "./client";

export const fetchTasks = async () => {
  const { data } = await client.get("/tasks");
  return data.tasks;
};

export const fetchStats = async () => {
  const { data } = await client.get("/tasks/stats");
  return data.stats;
};

export const createTask = async (payload) => {
  const { data } = await client.post("/tasks", payload);
  return data.task;
};

export const updateTask = async (taskId, payload) => {
  const { data } = await client.put(`/tasks/${taskId}`, payload);
  return data.task;
};

export const deleteTask = async (taskId) => {
  await client.delete(`/tasks/${taskId}`);
};
