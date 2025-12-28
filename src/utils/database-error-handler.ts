import { ConflictException, NotFoundException } from "@nestjs/common";

export function handleError(errorCode: string) {
  switch (errorCode) {
    case "P2025": {
      throw new NotFoundException(
        "An operation failed because it depends on one or more records that were required but not found.",
      );
    }
    case "P2002": {
      throw new ConflictException("Unique constraint failed");
    }
    case "P2003": {
      throw new ConflictException("Foreign key constraint failed");
    }
  }
}
