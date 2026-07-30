export interface CarModelResponse {
    id:          number;
    name:        string;
    marca:        string;
    idMarca:        string;
    releaseYear: Date;
    usageQuantity: number;
    brand:       {
        id:          number;
        name:        string;
    }
}

export interface CarModelEditRequest {
    id:          number;
    name:        string;
    releaseYear: Date;
}

export interface CarModelRequest {
    id:          number;
    name:        string;
    releaseYear: Date;
}