import {
  Controller,
  HttpException,
  HttpStatus,
  Res,
  Req,
  Post,
  Body,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { ApiTags } from '@nestjs/swagger';
import { generatePDF } from 'src/helper/pdf.helper';
import { Request, Response } from 'express';
import { formatDecimal } from 'src/helper/utils.helper';
import { CodBarDto } from './dto/codbar.dto';
import { SizePrint } from 'src/common/enums/size.enum';
import {
  sendPdfResponse,
} from 'src/handlers/pdf-response.handler';
import { getSignedUrlFromS3 } from 'src/helper/s3.helper';

@ApiTags('Product')
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post('pdf/reports')
  async pdfReport(@Req() req: Request, @Res() res: Response) {
    try {
      const width = SizePrint.A4;

      const data = this.productService.pdfReport();

      const buffer: Buffer = await generatePDF(
        'product/reports/a4.ejs',
        width,
        data,
      );

      sendPdfResponse({ res, buffer, fileName: data.title });
    } catch (error) {
      throw new HttpException(
        (error as Error).message || 'Error al generar el PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('pdf/catalog/get')
  async pdfGetCatalog(@Res() res: Response, @Body() body: { key: string }) {
    try {
      const url: string = await getSignedUrlFromS3(body.key);

      res.json({ url });
    } catch (error) {
      throw new HttpException(
        (error as Error).message || 'Error al generar el PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('pdf/codbar')
  async pdf(@Res() res: Response, @Body() body: CodBarDto) {
    try {
      const width = SizePrint.A4;
      const template = 'product/codbar/a4.ejs';

      const data = await this.productService.pdfCodBar(body);

      const buffer: Buffer = await generatePDF(
        template,
        width,
        { ...data, formatDecimal },
        false,
      );

      sendPdfResponse({ res, buffer, fileName: data.title });
    } catch (error) {
      throw new HttpException(
        (error as Error).message || 'Error al generar el PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
