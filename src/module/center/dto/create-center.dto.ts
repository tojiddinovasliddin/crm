import { ApiProperty } from "@nestjs/swagger"
import { IsOptional, IsPhoneNumber, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator"

export class CreateCenterDto {
    @ApiProperty({example:"Asliddin"})
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name:string   
}
