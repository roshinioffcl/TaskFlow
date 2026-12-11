import API from "./api";
export const getTasks = async () => {
  const response = await API.get("/tasks/");
  return response.data;
};
export const createTask = async (taskData) => {
  const response = await API.post("/tasks/", taskData);
  return response.data;
};
export const updateTask = async (taskId, taskData) => {
  const response = await API.patch(`/tasks/${taskId}`, taskData);
  return response.data;
};
export const deleteTask = async (taskId) => {
  await API.delete(`/tasks/${taskId}`);
};