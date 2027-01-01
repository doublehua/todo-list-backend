import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { Constructor } from "@nestjs/common/utils/merge-with-values.util.js";
import { plainToInstance } from "class-transformer";
import {  validate } from "class-validator";

@Injectable()
// 校验管道
export class ValidationPipe implements PipeTransform {
    async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
        const { metatype } = metadata;
        if (!metatype || !this.toValidate(metatype)) {
            return value;
        }
        const obj = plainToInstance(metatype, value);
        const errors = await validate(obj);

        if(errors.length > 0){
            for(let key in errors[0].constraints){
                throw new BadRequestException(errors[0].constraints[key]);
            }
        }
        
       
        return obj;
    }

    // 校验是否需要校验
    private toValidate(metatype: Constructor<any>): boolean {
        const type:Constructor<any>[] = [String, Number, Boolean, Object, Array];
        // 校验是否是基本类型
        return !type.includes(metatype);
    }
}
