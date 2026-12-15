import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Task } from './interfaces/task.interface.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  create(createTaskDto: CreateTaskDto): Task {
    const task: Task = {
      id: randomUUID(),
      title: createTaskDto.title,
      description: createTaskDto.description ?? '',
      isDone: false,
      priority: createTaskDto.priority,
    };

    this.tasks.push(task);

    return task;
  }

  findAll(page = 1, limit = 10) {
    const startIndex = (page - 1) * limit;
    const data = this.tasks.slice(startIndex, startIndex + limit);

    return {
      data,
      total: this.tasks.length,
      page,
      limit,
      totalPages: Math.ceil(this.tasks.length / limit),
    };
  }

  findOne(id: string): Task {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  update(id: string, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);

    Object.assign(task, updateTaskDto);

    return task;
  }

  remove(id: string): void {
    const task = this.findOne(id);

    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
}