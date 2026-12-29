import { Controller, Get } from '@nestjs/common';

@Controller('task')
export class TaskController {
     constructor() {
        console.log('任务控制器构造函数');
    }
    @Get()
    getTasks(): string {
        return '这是任务控制器的获取任务接口'+new Date().toLocaleString();
    }

}
