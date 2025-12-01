import { Prisma } from "@prisma/client";
import { DatabaseService } from "src/database/database.service";
import { handleError } from "src/utils/database-error-handler";

import { Injectable } from "@nestjs/common";

import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UserService {
  constructor(private database: DatabaseService) {}
  async create(createUserDto: CreateUserDto) {
    return this.database.user.create({ data: createUserDto });
  }

  async findAll() {
    return this.database.user.findMany();
  }

  async findOne(id: number) {
    try {
      const user = this.database.user.findUniqueOrThrow({ where: { id } });
      return await user;
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const user = this.database.user.update({
        where: { id },
        data: {
          email: updateUserDto.email,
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
      return await this.database.user.delete({ where: { id } });
    } catch (error: unknown) {
      const databaseError = error as Prisma.PrismaClientKnownRequestError;
      handleError(databaseError.code);
    }
  }
}
