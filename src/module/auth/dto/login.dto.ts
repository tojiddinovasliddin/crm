import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsStrongPassword, MaxLength } from "class-validator"

export class LoginDto {
    @ApiProperty({example: "+998946321434",})
    @IsPhoneNumber('UZ')
    phone:string
    
    @ApiProperty({example:"Asliddin2005"})
    @IsStrongPassword({minLength:8,minNumbers:1,minUppercase:1,minSymbols:0})
    @MaxLength(20)
    password:string
}
