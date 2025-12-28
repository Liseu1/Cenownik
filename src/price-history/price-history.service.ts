import { Prisma } from "@prisma/client";

import { Injectable } from "@nestjs/common";

import { DatabaseService } from "../database/database.service";
import { handleError } from "../utils/database-error-handler";
import { CreatePriceHistoryDto } from "./dto/create-price-history.dto";

@Injectable()
export class PriceHistoryService {
  constructor(private readonly database: DatabaseService) {}

  async create(createPriceHistoryDto: CreatePriceHistoryDto) {
    try {
      return await this.database.priceHistory.create({
        data: createPriceHistoryDto,
      });
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async findAll() {
    return this.database.priceHistory.findMany();
  }

  async findByOfferId(offerId: number) {
    return this.database.priceHistory.findMany({
      where: { offerId },
      orderBy: { createdAt: "desc" },
    });
  }
}
