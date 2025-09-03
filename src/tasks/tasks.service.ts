import {
  Injectable,
  Inject,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

import { Task } from './schemas/task.schema';
import { User } from '../auth/schemas/user.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  private getCacheKey(userId: string): string {
    return `tasks_user_${userId}`;
  }

  async findAll(user: User): Promise<Task[]> {
    const cacheKey = this.getCacheKey(user._id.toString());
    const cachedTasks = await this.cacheManager.get<Task[]>(cacheKey);

    if (cachedTasks) {
      return cachedTasks;
    }

    const tasks = await this.taskModel.find({ user: user._id }).exec();
    await this.cacheManager.set(cacheKey, tasks);
    return tasks;
  }

  async findOne(id: string, user: User): Promise<Task> {
    const task = await this.taskModel.findById(id).exec();

    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }

    if (task.user.toString() !== user._id.toString()) {
      throw new ForbiddenException('You do not have permission to access this task');
    }

    return task;
  }

  async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
    const newTask = new this.taskModel({
      ...createTaskDto,
      user: user._id,
    });
    const result = await newTask.save();
    await this.cacheManager.del(this.getCacheKey(user._id.toString()));
    return result;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    user: User,
  ): Promise<Task> {
    const task = await this.findOne(id, user); // findOne includes ownership check

    Object.assign(task, updateTaskDto);
    const result = await task.save();

    await this.cacheManager.del(this.getCacheKey(user._id.toString()));
    return result;
  }

  async delete(id: string, user: User): Promise<{ deleted: boolean }> {
    const task = await this.findOne(id, user); // findOne includes ownership check
    await this.taskModel.deleteOne({ _id: id }).exec();
    await this.cacheManager.del(this.getCacheKey(user._id.toString()));
    return { deleted: true };
  }
}
