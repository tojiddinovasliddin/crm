import { PartialType } from '@nestjs/mapped-types';
import { CreateCenterDto } from './create-center.dto.js';

export class UpdateCenterDto extends PartialType(CreateCenterDto) {}
