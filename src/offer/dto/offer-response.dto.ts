import { ApiProperty } from "@nestjs/swagger";

export class OfferResponseDto {
  @ApiProperty({ example: 1, description: "Unique identifier of the offer" })
  id: number;

  @ApiProperty({
    example: "Kingston FURY Beast RAM",
    description: "Product name",
  })
  name: string;

  @ApiProperty({
    example: "https://www.euro.com.pl/...",
    description: "Link to the product page",
  })
  link: string;

  @ApiProperty({
    example: 350,
    description: "Price threshold for notifications",
  })
  priceThreshold: number;

  @ApiProperty({
    example: 1,
    description: "ID of the user who owns this offer",
  })
  userId: number;

  @ApiProperty({ example: 3600, description: "Check interval in seconds" })
  checkInterval: number;

  @ApiProperty({
    example: "2025-12-28T18:53:03.447Z",
    description: "Date of the next scheduled check",
  })
  nextCheckAt: Date;

  @ApiProperty({
    example: "2025-12-28T16:29:05.254Z",
    description: "Record creation date",
  })
  createdAt: Date;

  @ApiProperty({
    example: "2025-12-28T17:53:03.449Z",
    description: "Record last update date",
  })
  updatedAt: Date;
}
