import { ExceptionFilter, HttpException, ArgumentsHost, Catch } from "@nestjs/common";
import { ErrorResponse } from "../dto/ErrorResponse.js";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    // 捕获 HttpException 异常 exception: 异常对象 host: 异常上下文
    catch(exception: HttpException, host: ArgumentsHost) {
        // 处理 HttpException 异常，返回统一的错误响应
        const response = host.switchToHttp().getResponse();// 获取响应对象
        const status = exception.getStatus();// 获取异常状态码
        const errorResponse = new ErrorResponse();// 创建错误响应对象
        errorResponse.code = status;
        errorResponse.message = exception.message;
        response.status(status).json(errorResponse);// 返回错误响应
    }
}
