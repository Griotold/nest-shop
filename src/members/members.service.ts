import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMemberIn } from './dto/create-member.in';
import { UpdateMemberIn } from './dto/update-member.in';
import { Member } from './domain/member.domain';

@Injectable()
export class MembersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMemberIn) {
    const member = await Member.create(dto.name, dto.password, dto.address);

    return this.prisma.member.create({
      data: member.toCreateData(),
    });
  }

  findAll() {
    return `This action returns all members`;
  }

  findOne(id: number) {
    return `This action returns a #${id} member`;
  }

  update(id: number, updateMemberIn: UpdateMemberIn) {
    console.log(updateMemberIn);
    return `This action updates a #${id} member`;
  }

  remove(id: number) {
    return `This action removes a #${id} member`;
  }
}
