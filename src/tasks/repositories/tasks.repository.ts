import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateTaskDto } from '../dto/create-task.dto.js';

@Injectable()
export class TasksRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  create(createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        description: createTaskDto.description ?? null,
      },
    });
  }

  async findAll(page = 1, limit = 10) {
    const [data, total] = await Promise.all([
      this.prisma.task.findMany({
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.task.count(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  update(id: number, updates: Prisma.TaskUncheckedUpdateInput) {
    return this.prisma.task.update({
      where: { id },
      data: updates,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.task.delete({
      where: { id },
    });
  }

  async findOneWithProject(id: number) {
  const task = await this.prisma.task.findUnique({
    where: { id },
    include: {
      project: true,
    },
  });

  if (!task) {
    throw new NotFoundException(`Task with ID ${id} not found`);
  }

  return task;
  }
}