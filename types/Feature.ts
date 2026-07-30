export interface FeatureResponse {
    id:          number;
    abreviation: string;
    description: string;
    usageQuantity: number;
}

export interface FeatureEditRequest {
    id:          number;
    abreviation: string;
    description: string;
}

export interface FeatureRequest {
    abreviation: string;
    description: string;
}