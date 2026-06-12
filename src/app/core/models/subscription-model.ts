import { Establishment } from "./establishment-model";
import { Plan } from "./plan-model";

export class Subscription {
    id: string | undefined;
    userId: string | undefined;
    establishmentId: string | undefined;
    planId: string | undefined;
    planValue: number | undefined;
    subscriptionDate: Date | undefined;
    tolerance: number | undefined;
    value: number | undefined;

    establishment: Establishment | undefined;
    plan: Plan | undefined;

}
