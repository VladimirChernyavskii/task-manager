import { BadRequestException } from '@nestjs/common';

export class TaskAlreadyDoneException extends BadRequestException {
  constructor() {
    super('Task is already done');
  }
}