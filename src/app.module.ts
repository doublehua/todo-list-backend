import { Module } from '@nestjs/common';
import { TodoModule } from './todo/TodoModule.js';

@Module({
  imports: [ TodoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
