import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { Injectable } from "@nestjs/common";
import { TOKEN_PREFIX } from "../constant/user.js";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        // 从请求头中获取 token
        const request = context.switchToHttp().getRequest();

        // 如果请求路径是 /token，直接放行 实现简单的白名单机制
        if('/tokens' === request.url){
            return true;
        }

        const token = this.extractTokenFromHeader(request);
        if(!token){
            throw new UnauthorizedException('未登录(token 为空)');
        }

        
        try{
            // 从 token 中提取 payload payload 就是「token 里携带的用户信息」，解密验签后返回的普通 JS 对象
            const payload = await this.jwtService.verifyAsync(token);
            // 把 payload 放到请求对象中
            request.user = payload;
        }catch{
            throw new UnauthorizedException('token 验证失败');
        }

        return true;
    }
    // 从请求头中提取 token
    private extractTokenFromHeader(request: any): string {
        const [type, token] = request.headers.authorization?.split(' ')??[];
        return type === TOKEN_PREFIX ? token : '';
    }
}
