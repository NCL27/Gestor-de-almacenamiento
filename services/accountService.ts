import api from "./api";

export const RegisterClient = async (request: any, token: string | null): Promise<any> => {
  const response = await api.post<any>("/Register", request, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const RegisterAdmin = async (request: any, token: string | null): Promise<any> => {
  const response = await api.post<any>("/RegisterAdmin", request, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const GetAllUser = async (token: string | null): Promise<any> => {
  const response = await api.get<any>("/GetAllUsers", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const DisableUserByEmailAsync = async (request: any, token: string | null): Promise<any> => {
  const response = await api.post<any>("/DisableUserByEmailAsync", request, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const DisableUserAsync = async (request: any, token: string | null): Promise<any> => {
  const response = await api.post<any>("/DisableUserAsync", request, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
