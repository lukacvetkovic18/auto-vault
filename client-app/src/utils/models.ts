export interface User {
    id: number;
    fullName: string;
    email: string;
}

export interface VehicleMake {
    id: number;
    name: string;
    abrv: string;
    country: string;
}

export interface VehicleModel {
    id: number;
    makeId: number;
    name: string;
    abrv: string;
    productionStartYear: number;
    make?: VehicleMake;
}