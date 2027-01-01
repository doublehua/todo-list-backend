import { TokenCreateRequest } from "../dto/TokenCreateRequest.js";
import { AuthService } from "../service/AuthService.js";
import { Body, Controller, Post } from "@nestjs/common";

@Controller('tokens')
export class TokenController {
    constructor(private readonly authService: AuthService) {}
    @Post()
    async createToken(@Body() tokenCreateRequest: TokenCreateRequest):Promise<string> {
        return await this.authService.createToken(tokenCreateRequest);
    }
}