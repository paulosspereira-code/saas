import { Insight } from "./insight-model";

export interface Dashboard {
    insights: Insight[];
    totalPets: number;
    examinationValueSum: number;
}