import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, MaxLength, MinLength } from "class-validator"

export class CreateBranchDto {
    @ApiProperty({ example: "chironzor" })
    @IsString()
    @MinLength(3)
    @MaxLength(20)
    name: string

    @ApiProperty({ example: "+998931234567" })
    @IsPhoneNumber('UZ')
    phone: string
}
