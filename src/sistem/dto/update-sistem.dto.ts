import { PartialType } from '@nestjs/mapped-types';
import { CreateSistemDto } from './create-sistem.dto';

export class UpdateSistemDto extends PartialType(CreateSistemDto) {}
