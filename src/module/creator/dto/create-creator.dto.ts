import { ApiProperty } from "@nestjs/swagger"
import { IsInt, IsNumber, IsOptional, IsPhoneNumber, IsPositive, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator"

export class CreateCreatorDto {

    @ApiProperty({example:"Umed"})
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    fullname: string

    @ApiProperty({example:"+998933382505"})
    @IsPhoneNumber('UZ')
    phone: string

    @IsOptional()
    @IsString()
    photo: string

    @ApiProperty({example:"Umed1234"})
    @IsStrongPassword({minSymbols:0})
    password: string

    @ApiProperty({example:1})
    @IsNumber()
    @IsInt()
    @IsPositive()
    center_id: number
}
