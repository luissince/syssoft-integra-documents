import {
  Controller,
  HttpException,
  HttpStatus,
  Res,
  Req,
  Post,
} from '@nestjs/common';
import { PersonService } from './person.service';
import { ApiTags } from '@nestjs/swagger';
import { generatePDF } from 'src/helper/pdf.helper';
import { Request, Response } from 'express';
import { SizePrint } from 'src/common/enums/size.enum';
import {
  sendPdfResponse,
} from 'src/handlers/pdf-response.handler';

@ApiTags('Person')
@Controller('person')
export class PersonController {
  constructor(private readonly personService: PersonService) { }

  @Post('pdf/customer/reports')
  async pdfCustomerReport(@Req() req: Request, @Res() res: Response) {
    try {
      const width = SizePrint.A4;

      const data = this.personService.pdfCustomerReport();

      const buffer: Buffer = await generatePDF(
        'person/customer/reports/a4.ejs',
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

  @Post('pdf/supplier/reports')
  async pdfSupplierReport(@Req() req: Request, @Res() res: Response) {
    try {
      const width = SizePrint.A4;

      const data = this.personService.pdfSupplierReport();

      const buffer: Buffer = await generatePDF(
        'person/supplier/reports/a4.ejs',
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
}
