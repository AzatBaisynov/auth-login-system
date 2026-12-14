import { IsEnum, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { UserRole } from "../enums/user-role.enum.js";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(80)
    login: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    displayName: string;

    @IsString()
    @MinLength(6)
    @MaxLength(255)
    password: string;

    @IsEnum(UserRole)
    role?: UserRole
}