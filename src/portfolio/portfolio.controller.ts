import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Delete,
  Put,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { createUnSuccessfulResponse } from 'src/shared/utilities/apiResponse';

@Controller('portfolio')
export class PortfolioController {
  constructor(private readonly service: PortfolioService) {}

  // ================================
  // CREATE PORTFOLIO ITEM
  // ================================
  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(@Body() dto) {
    const { title, description, image } = dto;

    if (!title || !description || !image) {
      const apiResponse = createUnSuccessfulResponse(
        'Title, description, and image cannot be empty',
      );
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    if (
      title.trim() === '' ||
      description.trim() === '' ||
      image.trim() === ''
    ) {
      const apiResponse = createUnSuccessfulResponse('Empty field detected');
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    try {
      return await this.service.create(dto);
    } catch (error) {
      if (error instanceof HttpException) throw error;

      const apiResponse = createUnSuccessfulResponse('Internal server error');
      throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ================================
  // GET ALL PORTFOLIO ITEMS
  // ================================
  @Get()
  async findAll() {
    try {
      return await this.service.findAll();
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse('Internal server error');
      throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ================================
  // GET ONE PORTFOLIO ITEM
  // ================================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.service.findOne(Number(id));
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse(
        'Portfolio item not found',
      );
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }

  // ================================
  // UPDATE PORTFOLIO ITEM
  // ================================
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto) {
    const { title, description, image } = dto;

    if (
      (title && title.trim() === '') ||
      (description && description.trim() === '') ||
      (image && image.trim() === '')
    ) {
      const apiResponse = createUnSuccessfulResponse('Empty field detected');
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    try {
      return await this.service.update(Number(id), dto);
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse(
        'Portfolio item not found or update failed',
      );
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }

  // ================================
  // DELETE PORTFOLIO ITEM
  // ================================
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    try {
      return await this.service.delete(Number(id));
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse(
        'Portfolio item not found or delete failed',
      );
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }
}
