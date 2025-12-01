import { Prisma } from "generated/prisma/browser";
import { DatabaseService } from "src/database/database.service";
import { handleError } from "src/utils/database-error-handler";

import { Injectable } from "@nestjs/common";

import { CreateOfferDto } from "./dto/create-offer.dto";
import { UpdateOfferDto } from "./dto/update-offer.dto";

@Injectable()
export class OfferService {
  constructor(private database: DatabaseService) {}
  async create(createOfferDto: CreateOfferDto) {
    return this.database.offer.create({ data: createOfferDto });
  }

  async findAll() {
    return this.database.offer.findMany();
  }

  async findOne(id: number) {
    try {
      const user = this.database.offer.findFirst({ where: { id } });
      return await user;
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async update(id: number, updateOfferDto: UpdateOfferDto) {
    try {
      const user = this.database.offer.update({
        where: { id },
        data: {
          name: updateOfferDto.name,
          link: updateOfferDto.link,
          priceThreshold: updateOfferDto.priceThreshold,
          userId: updateOfferDto.userId,
        },
      });
      return await user;
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async remove(id: number) {
    try {
      return await this.database.offer.delete({ where: { id } });
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }
}
