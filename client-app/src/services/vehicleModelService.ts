import { axiosInstance } from "../utils/axiosInstance";
import type { VehicleModel } from "../utils/models";

export const getAllModels = (
    pageNumber = 1,
    pageSize = 10,
    sortBy = "name",
    sortOrder = "asc",
    filterByName = "",
    makeIds: number[],
    filterByFirstYear?: number,
    filterByLastYear?: number,
) => {
    const params = new URLSearchParams();

    if (pageNumber !== undefined) params.append("PageNumber", pageNumber.toString());
    if (pageSize !== undefined) params.append("PageSize", pageSize.toString());
    if (sortBy) params.append("SortBy", sortBy);
    if (sortOrder) params.append("SortOrder", sortOrder);
    if (filterByName) params.append("FilterByName", filterByName);
    if (filterByFirstYear !== undefined) params.append("FilterByFirstYear", filterByFirstYear.toString());
    if (filterByLastYear !== undefined) params.append("FilterByLastYear", filterByLastYear.toString());
    if (makeIds && makeIds.length > 0) { makeIds.forEach(id => params.append("MakeIds", id.toString())); }
    
    console.log(params.toString());
    return axiosInstance.get<{
        items: VehicleModel[],
        pageNumber: number,
        pageSize: number,
        totalPages: number
    }>(`/models?${params.toString()}`);
}; 

export const getModelById = (
    id: number
) => axiosInstance.get<VehicleModel>(`/models/${id}`);

export const createModel = (
    data: {
        makeId: number,
        name: string,
        abrv: string,
        productionStartYear: number
    }
) => axiosInstance.post<VehicleModel>("/models", data);

export const updateModel = (
    id: number,
    data: {
        makeId: number,
        name: string,
        abrv: string,
        productionStartYear: number
    }
) => axiosInstance.put<void>(`/models/${id}`, data);

export const deleteModel = (
    id: number
) => axiosInstance.delete<void>(`/models/${id}`);