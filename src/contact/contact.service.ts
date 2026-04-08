import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact) private repo: Repository<Contact>,
  ) {}

  async create(data: CreateContactDto) {
    const contact = this.repo.create(data);
    return await this.repo.save(contact);
  }

  async findAll() {
    return await this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number) {
    const contact = await this.repo.findOne({ where: { id } });
    if (!contact) throw new NotFoundException('Message not found');
    return contact;
  }

  async remove(id: number) {
    const contact = await this.findOne(id);
    return await this.repo.remove(contact);
  }
}
