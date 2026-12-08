import { ApiProperty } from "@nestjs/swagger"
import { Decimal } from "@prisma/client/runtime/client"
import { IsArray, IsInt, IsNumber, IsPositive, IsString, MaxLength, Min, MinLength } from "class-validator"

export class CreateCourseDto {

    @ApiProperty({ example: "Frontend" })
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name: string

    @ApiProperty({ example: [1,3] })
    @IsArray()
    @IsInt({each:true})
    @IsPositive({each:true})
    branch_id: number[]

    @ApiProperty({ example: 90  })
    @IsNumber()
    @IsInt()
    @IsPositive()
    duraction_lesson: number

    @ApiProperty({ example: 8 })
    @IsNumber()
    @IsInt()
    @IsPositive()
    duraction_month: number

    @ApiProperty({ example: 1232 })
    @IsNumber()
    @IsPositive()
    @Min(4)
    price: Decimal

    @ApiProperty({ example: "Frontend is nice" })
    @IsString()
    @MinLength(5)
    @MaxLength(100)
    decription: number
}
