import { StatusSubscription, SubscriptionsCategories } from "@/types";

export interface Subscription {
    id: string;
    description: string;
    value: number;
    category: SubscriptionsCategories;
    status: StatusSubscription;
    startDate: Date;
    frequency: string;
    nextPayment: Date;
}

export interface CreateSubscriptionData {
    description: string;
    value: number;
    category: SubscriptionsCategories;
    startDate: Date;
    frequency: string;
    nextPayment: Date;
}

export interface UpdateSubscriptionData {
    description?: string;
    value?: number;
    category?: SubscriptionsCategories;
    startDate?: Date;
    frequency?: string;
    nextPayment?: Date;
}