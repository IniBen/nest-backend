import {
  Body,
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  HttpException,
  HttpStatus,
  UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { createUnSuccessfulResponse } from 'src/shared/utilities/apiResponse';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  // ================================
  // CREATE ARTICLE
  // ================================
  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(@Body() dto: CreateArticleDto) {
    const { title, content } = dto;

    if (!title || !content) {
      const apiResponse = createUnSuccessfulResponse(
        "Title or content cannot be empty"
      );
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    if (title.trim() === "" || content.trim() === "") {
      const apiResponse = createUnSuccessfulResponse("Empty field");
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    try {
      return await this.articlesService.create(dto);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      const apiResponse = createUnSuccessfulResponse("Internal server error");
      throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ================================
  // GET ALL ARTICLES
  // ================================
  @Get()
  async findAll() {
    try {
      return await this.articlesService.findAll();
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse("Internal server error");
      throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ================================
  // GET ONE ARTICLE
  // ================================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.articlesService.findOne(id);
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse("Article not found");
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }

  // ================================
  // UPDATE ARTICLE
  // ================================
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateArticleDto) {
    const { title, content } = dto;

    if (title?.trim() === "" || content?.trim() === "") {
      const apiResponse = createUnSuccessfulResponse("Empty field");
      throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
    }

    try {
      return await this.articlesService.update(id, dto);
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse("Article not found or update failed");
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }

  // ================================
  // DELETE ARTICLE
  // ================================
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    try {
      return await this.articlesService.remove(id);
    } catch (error) {
      const apiResponse = createUnSuccessfulResponse("Article not found or delete failed");
      throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
    }
  }
}
