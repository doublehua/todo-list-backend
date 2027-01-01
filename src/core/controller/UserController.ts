import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from '../service/UserService.js';
import { User } from '../entity/User.js';
import { UserCreateRequest } from '../dto/UserCreateRequest.js';

@Controller('user')
export class UserController {

    // constructor(private readonly userService: UserService) {}
    
    // 1. 先声明类字段（private：私有，readonly：只读不可重新赋值）
    private readonly userService: UserService;

    
    // 2. 构造函数接收 UserService 实例（NestJS 会自动注入进来）
    constructor(userService: UserService) {
        // 3. 把传入的实例赋值给类字段，这样方法里就能用 this.userService 访问了
        this.userService = userService;
    }
    @Get()
    async getUsers(): Promise<User[]> {
        return await this.userService.getUsers();
    }

    
    // 创建用户
    @Post()
    async createUser(@Body() userCreateRequest: UserCreateRequest): Promise<User> {
        // console.log('创建用户:',userCreateRequest);
        return await this.userService.createUser(userCreateRequest);
    }

    
}
