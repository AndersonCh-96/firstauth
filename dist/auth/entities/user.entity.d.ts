import { Role } from "src/roles/entities/role.entity";
export declare class User {
    id: string;
    email: string;
    password: string;
    phone: string;
    fullName: string;
    isActive: boolean;
    createdAt: Date;
    roles: Role[];
    checkEmail(): void;
    checkEmailUpdate(): void;
}
