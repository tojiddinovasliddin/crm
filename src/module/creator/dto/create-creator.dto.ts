import { ApiProperty } from "@nestjs/swagger"
import { IsIn, IsInt, IsNumber, IsOptional, IsPassportNumber, IsPhoneNumber, IsPositive, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator"

export class CreateCreatorDto {
    
    @ApiProperty({example:"Umed"})
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name: string

     @ApiProperty({example:"+998933382505"})
    @IsPhoneNumber('UZ')
    phone: string

    @IsOptional()
    photo?: string

     @ApiProperty({example:"Umed2005"})
    @IsStrongPassword({minSymbols:0})
    @MaxLength(20)
    password: string

     @ApiProperty({example:1})
    @IsNumber()
    @IsInt()
    @IsPositive()
    center_id:number
}
