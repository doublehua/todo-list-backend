import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Role } from './Role.js';


@Entity()
export class User {
    //这是表的 主键 自增 （唯一标识一条记录）
    @PrimaryGeneratedColumn({
        // 这是主键的类型
        type: 'int',
    })
    id: number;
    //这是表的 字段 （列）
    @Column({
        // 这是字段的类型
        type: 'varchar',
        // 这是字段的长度
        length: 255,
        // 这是字段是否唯一
        unique: true,
    })
    name: string;

    // 角色：一个用户可以有多个角色，一个角色也可以分配给多个用户（多对多）
    // @JoinTable() 表示 User 是多对多的“拥有方”，TypeORM 会据此创建中间表 user_roles_role
    // 没有 @JoinTable 的那一端只是反向端，不会在数据库里产生任何列或表
    @ManyToMany(() => Role, (role) => role.users)
    // 这是中间表的配置
    @JoinTable({
        // 这是中间表的名称
        name: 'user_roles_role',
        // 这是中间表的列 指向“自己”的列
        joinColumns: [
            {
                name: 'userId',
            },
        ],
        // 这是中间表的列 指向“对方”的列
        inverseJoinColumns: [
            {
                name: 'roleId',
            },
        ],
    })
    roles: Role[];

    // 加密后的密码
    @Column({
        // 这是字段的类型
        type: 'varchar',
        // 这是字段的长度
        length: 255,
    })
    encryptedPassword: string;

    //这是表的 字段 （列）
    @Column({
        // 这是字段的类型
        type: 'boolean',
        // 这是字段的默认值
        default: false,
    })
    // 禁用状态
    disabled: boolean;

    //这是表的 字段 （列）
    @Column({
        // 这是字段的类型
        type: 'boolean',
        // 这是字段的默认值
        default: true,
    })
    // 启用状态
    enabled: boolean;

    
    @CreateDateColumn()
    // 创建时间
    createdAt: Date;

    @UpdateDateColumn()
    // 修改时间
    updatedAt: Date;
}

