import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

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

