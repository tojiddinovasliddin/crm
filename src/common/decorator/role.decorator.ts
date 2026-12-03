import { SetMetadata } from "@nestjs/common";
import { Role } from "../../generated/prisma/enums.js";
export const Roles =(...role:Role[]) => SetMetadata('roles',role)