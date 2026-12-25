export interface User {
    id: number;
    name: string;
    email: string
}

export interface APIResponse<T> {
    data: T
}
