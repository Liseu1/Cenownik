import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";

import { CreateOfferDto } from "./dto/create-offer.dto";
import { OfferResponseDto } from "./dto/offer-response.dto";
import { UpdateOfferDto } from "./dto/update-offer.dto";
import { OfferService } from "./offer.service";

@ApiTags("Offers")
@Controller("offer")
export class OfferController {
  constructor(private readonly offerService: OfferService) {}

  @Post()
  @ApiOperation({ summary: "Create a new price tracking offer" })
  @ApiResponse({
    status: 201,
    description: "The offer has been successfully created.",
    type: OfferResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Bad Request. Invalid data or domain not allowed.",
  })
  @ApiResponse({
    status: 409,
    description: "Invalid userId.",
  })
  async create(@Body() createOfferDto: CreateOfferDto) {
    return this.offerService.create(createOfferDto);
  }

  @Get()
  @ApiOperation({ summary: "Retrieve all tracked offers" })
  @ApiResponse({
    status: 200,
    description: "List of all offers.",
    type: [OfferResponseDto],
  })
  async findAll() {
    return this.offerService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Retrieve a specific offer by ID" })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the offer",
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: "Offer details.",
    type: OfferResponseDto,
  })
  @ApiResponse({ status: 404, description: "Offer not found." })
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return this.offerService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update an existing offer" })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the offer",
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: "The offer has been successfully updated.",
    type: OfferResponseDto,
  })
  @ApiResponse({ status: 404, description: "Offer not found." })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateOfferDto: UpdateOfferDto,
  ) {
    return this.offerService.update(id, updateOfferDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete an offer" })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the offer",
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: "The offer has been successfully deleted.",
  })
  @ApiResponse({ status: 404, description: "Offer not found." })
  async remove(@Param("id", ParseIntPipe) id: number) {
    return this.offerService.remove(id);
  }
}
