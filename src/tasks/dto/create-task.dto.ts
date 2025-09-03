import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  MaxLength,
} from 'class-validator';
import { TaskStatus, TaskPriority } from '../schemas/task.schema';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Title must be less than 100 characters' })
  readonly title: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Description must be less than 500 characters' })
  readonly description: string;

  @IsEnum(TaskStatus, { message: 'Invalid status' })
  @IsOptional()
  readonly status: TaskStatus;

  @IsEnum(TaskPriority, { message: 'Invalid priority' })
  @IsOptional()
  readonly priority: TaskPriority;
}
