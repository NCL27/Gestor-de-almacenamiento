import api from "./api";

export const Dashboard = async (token: string | null): Promise<any> => {
  const response = await api.get<any>("/Dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
