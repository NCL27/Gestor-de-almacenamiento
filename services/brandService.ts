import api from './api';
import { BrandResponse } from '../types/Brand';
import { GenericType } from '../types/GenericType';

export const getAllBrand = async (token?: string): Promise<GenericType<Array<BrandResponse>>> => {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await api.get<GenericType<Array<BrandResponse>>>('/Brand', { headers });
  return response.data;
};

export const putBrand = async (id: number, name: string, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.put<GenericType<boolean>>('/Brand', { id, name }, { headers });
    return response.data;
};

export const postBrand = async (name: string, token?: string): Promise<GenericType<BrandResponse>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.post<GenericType<BrandResponse>>('/Brand', { name }, { headers });
    return response.data;
};

export const deleteBrand = async (id: number, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.delete<GenericType<boolean>>(`/Brand?Id=${id}`, { headers });
    return response.data;
};