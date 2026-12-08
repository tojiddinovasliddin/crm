import { ApiProperty } from "@nestjs/swagger";
import { IsString, MaxLength, MinLength } from "class-validator";

export class CreateCenterDto {
    @ApiProperty({example:'najot talim'})
    @IsString()
    @MinLength(3)
    @MaxLength(40)
    name:string
}
