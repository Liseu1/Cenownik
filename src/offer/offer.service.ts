import { Prisma } from "@prisma/client";

import { Injectable } from "@nestjs/common";

import { DatabaseService } from "../database/database.service";
import { handleError } from "../utils/database-error-handler";
import { CreateOfferDto } from "./dto/create-offer.dto";
import { UpdateOfferDto } from "./dto/update-offer.dto";

@Injectable()
export class OfferService {
  constructor(private database: DatabaseService) {}
  async create(createOfferDto: CreateOfferDto) {
    try {
      return await this.database.offer.create({ data: createOfferDto });
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async findAll() {
    return this.database.offer.findMany();
  }

  async findOne(id: number) {
    try {
      const offer = this.database.offer.findUniqueOrThrow({ where: { id } });
      return await offer;
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async update(id: number, updateOfferDto: UpdateOfferDto) {
    try {
      const offer = this.database.offer.update({
        where: { id },
        data: {
          name: updateOfferDto.name,
          link: updateOfferDto.link,
          priceThreshold: updateOfferDto.priceThreshold,
          userId: updateOfferDto.userId,
          checkInterval: updateOfferDto.checkInterval,
        },
      });
      return await offer;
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
