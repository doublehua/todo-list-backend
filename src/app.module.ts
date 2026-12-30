import { Module } from '@nestjs/common';
import { CoreModule } from './core/CoreModule.js';
import { TodoModule } from './todo/TodoModule.js';

@Module({
  imports: [CoreModule, TodoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
