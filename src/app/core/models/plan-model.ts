
export interface Plan {
    id: string;
    qtdMonth: number;
    insights: number;
    description: string;
    active?: boolean;
    planValue: number;
    typeCompany?: string;
}
