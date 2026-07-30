import api from "./api";

export const login = async (request: any): Promise<any> => {
  const response = await api.post<any>("/Authenticate", request);
  return response.data;
};

export const logOut = async (request: any, token: string | null): Promise<any> => {
  const response = await api.post<any>("/SignOut", request, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

