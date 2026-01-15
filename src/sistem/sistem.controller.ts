import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UploadedFile,
  ParseFilePipe,
  FileTypeValidator,
  MaxFileSizeValidator,
  UseInterceptors,
  Param,
} from '@nestjs/common';
import { SistemService } from './sistem.service';
import { CreateSistemDto } from './dto/create-sistem.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller()
export class SistemController {
  constructor(private sistemService: SistemService) {}

  @HttpCode(HttpStatus.CREATED)
  @Post('/transactions/purchase')
  create(@Body() signUpDto: CreateSistemDto) {
    return this.sistemService.create(signUpDto);
  }

  @Post('/images/check/:itemId')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @Param('itemId') itemId: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: 'image/png' }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return {
      itemId,
      isValid: true,
      reason: null,
    };
  }
}
