import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  Min,
} from "class-validator";

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

import { IsAllowedDomain } from "../../validators/domain-validator.decorator";

export class CreateOfferDto {
  @ApiProperty({
    description: "The name of the product",
    example: "Kingston FURY Beast RGB DDR4 8GB 3600 CL17",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: "URL to the product offer (must be a valid RTV EURO AGD link)",
    example:
      "https://www.euro.com.pl/pamieci-ram/kingston-pamiec-ram-kingston-ddr4-8gb-1kit-3600.bhtml",
  })
  @IsUrl()
  @IsNotEmpty()
  @IsAllowedDomain()
  link: string;

  @ApiProperty({
    description:
      "Price threshold in PLN. If the price drops below this value, an email will be sent.",
    example: 67.7,
  })
  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  priceThreshold: number;

  @ApiProperty({
    description: "ID of the user assigning this offer",
    example: 1,
  })
  @IsNotEmpty()
  @IsNumber()
  userId: number;

  @ApiPropertyOptional({
    description: "Interval in seconds between price checks (minimum 300s)",
    example: 2137,
    required: false,
    default: 3600,
  })
  @IsOptional()
  @Min(300)
  @IsInt()
  checkInterval?: number;
}
