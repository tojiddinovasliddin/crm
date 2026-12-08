import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, IsStrongPassword, MaxLength } from "class-validator"

export class LoginDto {
    @ApiProperty({example: "SUPAD-3",})
    @IsString()
    login:string
    
    @ApiProperty({example:"Asliddin2005"})
    @IsStrongPassword({minLength:8,minNumbers:1,minUppercase:1,minSymbols:0})
    @MaxLength(20)
    password:string
}
