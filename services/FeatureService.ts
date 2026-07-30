import api from './api';
import { GenericType } from '../types/GenericType';
import { FeatureEditRequest, FeatureRequest, FeatureResponse } from '@/types/Feature';

export const getAllFeature = async (token?: string): Promise<GenericType<Array<FeatureResponse>>> => {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await api.get<GenericType<Array<FeatureResponse>>>('/Feature', { headers });
  return response.data;
};
export const putFeature = async (request : any, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.put<GenericType<boolean>>('/Feature', request, { headers });
    return response.data;
};

export const postFeature = async (request : any, token?: string): Promise<GenericType<FeatureResponse>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.post<GenericType<FeatureResponse>>('/Feature', request, { headers });
    return response.data;
};

export const deleteFeature = async (id: number, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.delete<GenericType<boolean>>(`/Feature?Id=${id}`, { headers });
    return response.data;
};