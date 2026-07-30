'use client';
import api from './api';
import { GenericType } from '../types/GenericType';
import { InventoryEditRequest, InventoryRequest, InventoryResponse } from '@/types/Inventory';

export const getAllInventory = async (token?: string): Promise<GenericType<Array<InventoryResponse>>> => {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await api.get<GenericType<Array<InventoryResponse>>>('/Inventory', { headers });
  return response.data;
};

export const putInventory = async (request : InventoryEditRequest, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.put<GenericType<boolean>>('/Inventory', request, { headers });
    return response.data;
};

export const postInventory = async (request : any, token?: string): Promise<GenericType<InventoryResponse>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.post<GenericType<InventoryResponse>>('/Inventory', request, { headers });
    return response.data;
};

export const deleteInventory = async (id: number, token?: string): Promise<GenericType<boolean>> => {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await api.delete<GenericType<boolean>>(`/Inventory?id=${id}`, { headers });
    return response.data;
};