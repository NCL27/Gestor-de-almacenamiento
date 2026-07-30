import { BrandResponse } from "./Brand";
import { CarModelResponse } from "./CarModel";
import { ConditionResponse } from "./condition";
import { FeatureResponse } from "./Feature";

export interface InventoryResponse {
    id:          number;
    releaseYear: Date;
    stock:       number;
    price:       number;
    condition:   ConditionResponse;
    carModel:    CarModelResponse;
    brand:       BrandResponse;
    feature:     FeatureResponse[];
}
export interface InventoryEditRequest {
    id:          number;
    releaseYear: Date;
    stock:       number;
    price:       number;
    conditionId: number;
    carModelId:  number;
    brandId:     number;
}

export interface InventoryRequest {
    releaseYear: Date;
    stock:       number;
    price:       number;
    conditionId: number;
    carModelId:  number;
    brandId:     number;
}