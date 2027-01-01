import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entity/User.js';
import { UserCreateRequest } from '../dto/UserCreateRequest.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
    // 1. 声明仓库字段：Repository<User> 是 TypeORM 提供的、专门操作 user 表的对象
    private readonly userRepository: Repository<User>;

    // 2. 构造函数注入仓库。@InjectRepository(User) 告诉 NestJS：给我 User 实体对应的仓库
    constructor(@InjectRepository(User) userRepository: Repository<User>) {
        
        // 3. 保存到类字段
        this.userRepository = userRepository;
    }
    // 获取用户列表
    async getUsers(): Promise<User[]> {
        // 查询 user 表的全部记录，返回 User 实体数组
        return await this.userRepository.find();
    }

    // 根据用户名查询用户
    async findByName(name: string): Promise<User> {
        const user = await this.userRepository.findOne({ where: { name } });
        if(!user){
            throw new NotFoundException('用户名不存在');
        }
        return user;
    }

    // 创建用户
    async createUser(userCreateRequest: UserCreateRequest): Promise<User> {
        // const existingUser = await this.findByName(userCreateRequest.name);
        // if(existingUser){
        //     throw new BadRequestException('用户名已存在');
        // }

        // 创建用户实体 为了保存到数据库
        const user = new User();
        user.name = userCreateRequest.name;
        // 加密密码 使用异步是为了不阻塞主线程 要是只有一次请求也可以使用同步方法
        const salt = await bcrypt.genSalt(10);// 生成10位随机盐
        const hashPassword = await bcrypt.hash(userCreateRequest.password, salt);// 加密密码
        user.encryptedPassword = hashPassword;

        // 保存用户
        return await this.userRepository.save(user);
    }
    

    

}