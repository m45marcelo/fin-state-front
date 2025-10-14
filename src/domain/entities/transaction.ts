export interface Transaction {
    id: string;
    description: string;
    value: number;
    category: string;
}

export interface CreateTransactionData {
    description: string;
    value: number;
    category: string;
}

export interface UpdateTransactionData {
    description?: string;
    value?: number;
    category?: string;
}