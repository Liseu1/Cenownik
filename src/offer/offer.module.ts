import { DatabaseModule } from "src/database/database.module";

import { Module } from "@nestjs/common";

import { OfferController } from "./offer.controller";
import { OfferService } from "./offer.service";

@Module({
  imports: [DatabaseModule],
  controllers: [OfferController],
  providers: [OfferService],
})
export class OfferModule {}
