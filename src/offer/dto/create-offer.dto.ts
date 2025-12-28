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

import { IsAllowedDomain } from "../../validators/domain-validator.decorator";

export class CreateOfferDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUrl()
  @IsNotEmpty()
  @IsAllowedDomain()
  link: string;

  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  priceThreshold: number;

  @IsNotEmpty()
  @IsNumber()
  userId: number;

  @IsOptional()
  @Min(300)
  @IsInt()
  checkInterval?: number;
}
