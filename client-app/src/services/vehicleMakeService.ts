import { axiosInstance } from "../utils/axiosInstance";
import type { VehicleMake } from "../utils/models";

export const getAllMakes = (
    pageNumber?: number,
    pageSize?: number,
    sortBy = "name",
    sortOrder = "asc",
    filterByName = "",
    filterByCountry = ""
) => {
    const params = new URLSearchParams();

    if (pageNumber !== undefined) params.append("PageNumber", pageNumber.toString());
    if (pageSize !== undefined) params.append("PageSize", pageSize.toString());
    if (sortBy) params.append("SortBy", sortBy);
    if (sortOrder) params.append("SortOrder", sortOrder);
    if (filterByName) params.append("FilterByName", filterByName);
    if (filterByCountry) params.append("FilterByCountry", filterByCountry);

    return axiosInstance.get<{
        items: VehicleMake[],
        pageNumber: number,
        pageSize: number,
        totalPages: number
    }>(`/makes?${params.toString()}`);
};

export const getMakeById = (
    id: number
) => axiosInstance.get<VehicleMake>(`/makes/${id}`);

export const createMake = (
    data: {
        name: string,
        abrv: string,
        country: string
    }
) => axiosInstance.post<VehicleMake>("/makes", data);

export const updateMake = (
    id: number,
    data: {
        name: string,
        abrv: string,
        country: string
    }
) => axiosInstance.put<void>(`/makes/${id}`, data);

export const deleteMake = (
    id: number
) => axiosInstance.delete<void>(`/makes/${id}`);