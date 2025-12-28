import { IsEmail, IsNotEmpty } from "class-validator";

import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({
    description: "The email address of the new user",
    example: "jan.kowalski@example.com",
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
