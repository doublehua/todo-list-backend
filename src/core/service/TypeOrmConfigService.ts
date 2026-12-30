import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from "@nestjs/typeorm";
import { Inject, Injectable } from "@nestjs/common";
import type {  ConfigType } from "@nestjs/config";
import database from "../config/detabase.js";
// 数据库配置服务
@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
    
    // 1. 声明类字段
    private databaseConfig;

    // 2. 构造函数只负责接收注入进来的实例（@Inject 必须写在参数上，不能挪到字段）
    constructor(@Inject(database.KEY) databaseConfig: ConfigType<typeof database>) {
        // 3. 存到类字段，方法里用 this.databaseConfig 访问
        this.databaseConfig = databaseConfig;
    }
    createTypeOrmOptions(): TypeOrmModuleOptions {
        return {
            type: 'mysql',
            host: this.databaseConfig.host,
            port: this.databaseConfig.port,
            username: this.databaseConfig.username,
            password: this.databaseConfig.password,
            database: this.databaseConfig.database,
            // 自动加载实体类
            autoLoadEntities: true,
            // 同步数据库
            synchronize: true,
        }
    }
}