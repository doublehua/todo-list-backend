import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entity/User.js';
import console from 'console';

@Injectable()
export class UserService {
    // 1. 声明仓库字段：Repository<User> 是 TypeORM 提供的、专门操作 user 表的对象
    private readonly userRepository: Repository<User>;

    // 2. 构造函数注入仓库。@InjectRepository(User) 告诉 NestJS：给我 User 实体对应的仓库
    constructor(@InjectRepository(User) userRepository: Repository<User>) {
        // console.log('=====',userRepository);
        
        // 3. 保存到类字段
        this.userRepository = userRepository;
    }
    // 获取用户列表
    async getUsers(): Promise<User[]> {
        // 查询 user 表的全部记录，返回 User 实体数组
        return await this.userRepository.find();
    }
    // 创建用户
    async createUser(user: User): Promise<User> {
        // 保存用户到数据库
        return await this.userRepository.save(user);
    }

    

}