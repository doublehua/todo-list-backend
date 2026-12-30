import { registerAs } from "@nestjs/config";

// 数据库配置：注册为 'database' 命名空间，取值用 configService.get('database.host')
// 需在 ConfigModule.forRoot({ load: [databaseConfig] }) 中加载后才会生效
export default registerAs('database', () => ({
    host: process.env.DATABASE_HOST || '127.0.0.1',
    // 环境变量都是字符串，转成 number 才能给 TypeORM 的 port 用
    port: Number(process.env.DATABASE_PORT || 3306),// mysql默认端口 3306
    username: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASSWORD || 'root',
    database: process.env.DATABASE_NAME || 'todo_list',// 数据库名称
    // dllEnabled: process.env.DATABASE_DLL_ENABLED === 'true',// 是否启用数据库 DLL 功能
    // synchronize: true,// 是否同步数据库
}));


