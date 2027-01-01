import { Column, CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn, Entity, ManyToMany } from "typeorm";
import { User } from "./User.js";

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    id: number;

    @Column(
        {unique: true
    })
    code: string;

    @Column({
        // 这是字段的类型
        type: 'varchar',
        // 这是字段的长度
        length: 255,
        // 这是字段的默认值
        default: 'role_user',
    })
    label: string;

    @CreateDateColumn()
    // 创建时间
    createdAt: Date;

    @UpdateDateColumn()
    // 修改时间
    updatedAt: Date;

    // 反向端：不产生任何数据库字段，只是告诉 TypeORM 多对多的另一半是 User.roles
    @ManyToMany(() => User, (user) => user.roles)
    users: User[];

}