import {
  Injectable,
  ForbiddenException,
} from '@nestjs/common';

import { TasksRepository } from './repositories/tasks.repository.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { TaskAlreadyDoneException } from '../common/exceptions/task-already-done.exception.js';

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

  async update(
    id: number,
    updateTaskDto: UpdateTaskDto,
    userId: number,
    role: string,
  ) {
    await this.checkOwnership(id, userId, role);

    return this.tasksRepository.update(id, updateTaskDto);
  }

  async remove(id: number, userId: number, role: string) {
    await this.checkOwnership(id, userId, role);

    return this.tasksRepository.remove(id);
  }

  async markAsDone(
    id: number,
    userId: number,
    role: string,
  ) {
    await this.checkOwnership(id, userId, role);

    const task = await this.tasksRepository.findOne(id);

    if (task.isDone) {
      throw new TaskAlreadyDoneException();
    }

    return this.tasksRepository.update(id, {
      isDone: true,
    });
  }

  async checkOwnership(
    id: number,
    userId: number,
    role: string,
  ) {
    const task = await this.tasksRepository.findOneWithProject(id);

    if (role === 'admin') {
      return;
    }

    if (task.project.ownerId !== userId) {
      throw new ForbiddenException(
        'You do not have permission to modify this task',
      );
    }
  }
}