import { IsBoolean, IsNotEmpty, IsNumber } from "class-validator";

export class CreatePriceHistoryDto {
  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNotEmpty()
  @IsBoolean()
  thresholdMet: boolean;

  @IsNotEmpty()
  @IsNumber()
  offerId: number;
}
