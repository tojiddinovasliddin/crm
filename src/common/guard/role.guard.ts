import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import { Reflector } from '@nestjs/core'
import { Roles } from "../decorator/role.decorator.js";


@Injectable()
export class RoleGuard implements CanActivate {
    constructor(private reflecetor: Reflector) { }
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest()
        const roles = this.reflecetor.get('roles', context.getHandler())
        if (!roles) {
            return true
        }
        if (!roles.includes(req.user.role)) {
            throw new ForbiddenException("You do not have permission to access this resource")
        }
        return true
    }

}