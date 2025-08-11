import { axiosInstance } from "../utils/axiosInstance";
import type { User } from "../utils/models";

export const login = (user: {
    email: string,
    password: string
}) => axiosInstance.post<{
    token: string
}>("/users/login", user);

export const register = (user: {
    fullName: string,
    email: string,
    password: string
}) => axiosInstance.post<{
    token: string
}>("/users/register", user);

export const getCurrentUser =
() => axiosInstance.get<User>("/users/me");