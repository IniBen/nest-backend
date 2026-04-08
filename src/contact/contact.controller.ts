import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Delete,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ContactService } from './contact.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { createUnSuccessfulResponse } from 'src/shared/utilities/apiResponse';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly service: ContactService) {}

  // ================================
  // CREATE CONTACT MESSAGE
  // ================================
  @Post('create')
  async create(@Body() dto: CreateContactDto) {
    const { name, email, message } = dto;

    if (!name || !email || !message) {
      const apiResponse = createUnSuccessfulResponse(
        'Name, email, and message cannot be empty',
      );
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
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
  // GET ALL CONTACT MESSAGES (ADMIN ONLY)
  // ================================
  @UseGuards(JwtAuthGuard)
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
  // GET ONE CONTACT MESSAGE (ADMIN ONLY)
  // ================================
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.service.findOne(Number(id));
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse('Message not found');
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }

  // ================================
  // DELETE CONTACT MESSAGE (ADMIN ONLY)
  // ================================
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    try {
      return await this.service.remove(Number(id));
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse(
        'Message not found or delete failed',
      );
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }
}
