export interface ConditionResponse {
    id:          number;
    abreviation: string;
    description: string;
    usageQuantity: number;
}

export interface ConditionRequest {
    abreviation: string;
    description: string;
}

export interface ConditionEditRequest {
    id:          number;
    abreviation: string;
    description: string;
}
