import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Portfolio } from './portfolio.entity';

@Injectable()
export class PortfolioService {
  constructor(
    @InjectRepository(Portfolio) private repo: Repository<Portfolio>,
  ) {}

  async create(data) {
    const portfolio = this.repo.create(data);
    return await this.repo.save(portfolio);
  }

  async findAll() {
    return await this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number) {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Portfolio item not found');
    return p;
  }

  async update(id: number, data) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async delete(id: number) {
    const p = await this.findOne(id);
    return await this.repo.remove(p);
  }
}
