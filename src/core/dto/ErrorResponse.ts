import { Injectable } from "@nestjs/common";

@Injectable()
export class ErrorResponse {
    code: number;
    message: string;
}
