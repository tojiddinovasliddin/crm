import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService, TokenExpiredError } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) { }
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {

        let req = context.switchToHttp().getRequest()
        if (!req.headers.authorization) {
            throw new UnauthorizedException("you can not token")
        }
        let token = req.headers.authorization.split(" ")[1]
        try {
            let user = this.jwtService.verify(token, { secret: process.env.SECRET_KEY })
            req.user = user
            return true
        } catch (error: any) {
            if (error.name == "TokenExpiredError") {
                throw new UnauthorizedException("Token expired")
            }
            throw new BadRequestException(error.message)
        }
    }
} 