import {  Injectable, UnauthorizedException } from "@nestjs/common";
import { TokenCreateRequest } from "../dto/TokenCreateRequest.js";
import { UserService } from "./UserService.js";
import * as bcrypt from 'bcryptjs';
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) {}
    async createToken(tokenCreateRequest: TokenCreateRequest):Promise<string> {
        // 1.查看用户是否存在于数据库
        const user = await this.userService.findByName(tokenCreateRequest.name);
        if(!user){
            throw new UnauthorizedException('用户名不存在');
        }
        
        // 2.对比密码,判断是否有效
        const isMatch = await bcrypt.compare(tokenCreateRequest.password, user.encryptedPassword);
        if(!isMatch){
            throw new UnauthorizedException('密码错误');
        }
        // 3.生成令牌(token)并返回
        const payload = {// 令牌载荷
            sub: user.id,
            name: user.name,
        }

        const token = await this.jwtService.signAsync(payload);// 生成令牌(token)并返回
        return token;
    }
}