import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/User.js';
import { UserController } from './controller/UserController.js';
import { UserService } from './service/UserService.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmConfigService } from './service/TypeOrmConfigService.js';
import database from './config/detabase.js';
import { Role } from './entity/Role.js';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from './pipe/ValidationPipe.js';
import { JwtModule } from '@nestjs/jwt';
import { TokenController } from './controller/TokenContoller.js';
import { AuthService } from './service/AuthService.js';
import { AuthGuard } from './guard/AuthGuard.js';
import { SESSION_KEY } from './constant/user.js';
import { HttpExceptionFilter } from './filter/HttpExceptionFilter.js';



// 全局模块 把模块设为全局模块，无需 `imports` 即可在任意地方使用其导出
// 全局模块可以被多个模块导入，但是只能被导入一次
// 全局模块的 providers 可以被多个模块使用
@Global()
// 定义一个模块
@Module({
  imports: [
    // 数据库模块
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmConfigService,
    }),

    // 注册 User 仓库：这样 UserService 里才能注入 Repository<User>
    //这行`TypeOrmModule.forFeature([User])` 是 把 User 实体的仓库注册到当前模块的容器里 ，让`UserService` 能拿到`Repository<User>`
    TypeOrmModule.forFeature([User, Role]),
    
    // 配置模块 用于加载环境变量
    ConfigModule.forRoot({
      isGlobal: true,// 全局模块，可以在任意地方使用其导出
      load: [database],// 加载数据库配置
    }),
    // JWT 模块
    JwtModule.register({
      // 密钥
      secret: SESSION_KEY,
      // 签名选项
      signOptions: { 
        // 过期时间 300 秒 5 分钟
        expiresIn: '300s' 
      },
    }),
  ],
  // 控制器：处理 HTTP 请求
  controllers: [UserController, TokenController],
  // 服务：处理业务逻辑
  providers: [
    // 用户服务
    UserService,
    // 认证服务
    AuthService,
    // 验证管道
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
    // 认证守卫
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    }
  ],
})
// 核心模块
export class CoreModule {}