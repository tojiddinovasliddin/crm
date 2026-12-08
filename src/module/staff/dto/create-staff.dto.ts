import { IsArray, IsDateString, IsEmail, IsEnum, IsInt, IsNumber, IsOptional, IsPhoneNumber, IsPositive, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator"
import { Role } from "../../../generated/prisma/enums.js"
import { ApiProperty } from "@nestjs/swagger"

export class CreateStaffDto {
    @ApiProperty({ example: "Ayub" })
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    fullname: string

    @ApiProperty({ example: Role.ADMIN })
    @IsEnum(Role)
    role: Role

    @ApiProperty({ example: [1, 2] })
    @IsArray()
    @IsInt({ each: true })
    @IsPositive({ each: true })
    branch_id: number[]


    @ApiProperty({ example: "+998941231212" })
    @IsPhoneNumber('UZ')
    phone: string

    @ApiProperty({ example: "ayub1232@gmail.com" })
    @IsEmail()
    email: string

    @ApiProperty({ example: "1999-12-12" })
    @IsDateString()
    date_birth: string

    @ApiProperty({ example: 'Ayub1234' })
    @IsStrongPassword({ minSymbols: 0 })
    password: string

}
