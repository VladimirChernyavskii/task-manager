import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { TasksRepository } from './repositories/tasks.repository.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
  ) {}

  create(createTaskDto: CreateTaskDto) {
    return this.tasksRepository.create(createTaskDto);
  }

  findAll(page = 1, limit = 10) {
    return this.tasksRepository.findAll(page, limit);
  }

  findOne(id: number) {
    return this.tasksRepository.findOne(id);
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return this.tasksRepository.update(id, updateTaskDto);
  }

  remove(id: number) {
    return this.tasksRepository.remove(id);
  }

  async markAsDone(id: number) {
    const task = await this.tasksRepository.findOne(id);

    if (task.isDone) {
      throw new BadRequestException('Task is already done');
    }

    return this.tasksRepository.update(id, {
      isDone: true,
    });
  }
}