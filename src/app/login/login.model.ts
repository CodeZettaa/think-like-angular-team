export interface Address {
    city: string,
    street: string
}

export interface Phone {
    id: number,
    number: string
}
export interface LoginModel {
    email: string;
    password: string,
    confirmPassword: string,
    accountType: 'personal' | 'buisness',
    companyName: string,
    address: Address,
    phones: Phone[]
}