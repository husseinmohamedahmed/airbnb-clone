import {BaseCustomException} from "./base-custom.exception";


export class UnauthorizedException extends BaseCustomException{
    status:number=401
    constructor(message:string) {
        super(message);

    }
}