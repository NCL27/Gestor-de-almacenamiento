import api from './api';
import { GenericType } from '../types/GenericType';
import { ConditionRequest, ConditionResponse } from '../types/Condition';

export const getAllCondition = async (token?: string): Promise<GenericType<Array<ConditionResponse>>> => {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await api.get<GenericType<Array<ConditionResponse>>>('/Condition', { headers });
  return response.data;
};

export const putCondition = async (request : any, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.put<GenericType<boolean>>('/Condition', request, { headers });
    return response.data;
};

export const postCondition = async (request : ConditionRequest, token?: string): Promise<GenericType<ConditionResponse>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.post<GenericType<ConditionResponse>>('/Condition', request, { headers });
    return response.data;
};

export const deleteCondition = async (id: number, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.delete<GenericType<boolean>>(`/Condition?Id=${id}`, { headers });
    return response.data;
};