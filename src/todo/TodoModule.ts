import { Module } from '@nestjs/common';
import { TaskController } from './controller/TaskController.js';

@Module({
  imports: [],
  controllers: [TaskController],
  providers: [],
})
// 任务模块
export class TodoModule {}