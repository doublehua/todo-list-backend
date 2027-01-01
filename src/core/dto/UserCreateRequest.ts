import { IsNotEmpty, IsString, MinLength, MaxLength } from "class-validator";
import { Injectable } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";



@Injectable()
export class UserCreateRequest {
    @IsNotEmpty({ message: '用户名不能为空' })
    @IsString({ message: '用户名必须是字符串' })
    @ApiProperty({ description: '用户名' })
    name: string;
    @IsNotEmpty({ message: '密码不能为空' })
    @IsString({ message: '密码必须是字符串' })
    @MinLength(6, { message: '密码长度不能小于6位' })
    @MaxLength(20, { message: '密码长度不能大于20位' })
    @ApiProperty({ description: '密码' })
    password: string;
}