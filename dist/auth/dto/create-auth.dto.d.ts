import { Role } from "src/roles/entities/role.entity";
export declare class CreateAuthDto {
    email: string;
    phone: string;
    password: string;
    fullName: string;
    roles: Role[];
}
