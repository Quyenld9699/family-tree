import { PartialType } from '@nestjs/mapped-types';
import { CreateParentChildDto } from './create-parent-child.dto.js';

export class UpdateParentChildDto extends PartialType(CreateParentChildDto) {}
