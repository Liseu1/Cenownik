import { ApiProperty } from "@nestjs/swagger";

export class UserResponseDto {
  @ApiProperty({ example: 1, description: "Unique identifier of the user" })
  id: number;

  @ApiProperty({
    example: "jan.kowalski@example.com",
    description: "User email address",
  })
  email: string;

  @ApiProperty({
    example: "2025-12-28T16:29:05.254Z",
    description: "Account creation date",
  })
  createdAt: Date;

  @ApiProperty({
    example: "2025-12-28T17:53:03.449Z",
    description: "Account last update date",
  })
  updatedAt: Date;
}
