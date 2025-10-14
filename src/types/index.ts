import type { IconType } from "react-icons";

export interface Link {
    name: string,
    href: string,
    icon: IconType
}

const SUBSCRIPTIONS_CATEGORIES = ["Música", "Entretenimento", "Tecnologia", "Educação"] as const;
export type SubscriptionsCategories = (typeof SUBSCRIPTIONS_CATEGORIES)[number];

const STATUS_SUBSCRIPTION = ["Pago", "Pendente"];
export type StatusSubscription = (typeof STATUS_SUBSCRIPTION)[number];