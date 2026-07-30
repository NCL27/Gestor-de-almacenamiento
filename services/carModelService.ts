import api from './api';
import { GenericType } from '../types/GenericType';
import { CarModelEditRequest, CarModelRequest, CarModelResponse } from '@/types/CarModel';

export const getAllCarModel = async (token?: string): Promise<GenericType<Array<CarModelResponse>>> => {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await api.get<GenericType<Array<CarModelResponse>>>('/CarModel', { headers });
  return response.data;
};
export const putCarModel = async (request : any, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.put<GenericType<boolean>>('/CarModel', request, { headers });
    return response.data;
};

export const postCarModel = async (request : any, token?: string): Promise<GenericType<CarModelResponse>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.post<GenericType<CarModelResponse>>('/CarModel', request, { headers });
    return response.data;
};

export const deleteCarModel = async (id: number, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.delete<GenericType<boolean>>(`/CarModel?Id=${id}`, { headers });
    return response.data;
};