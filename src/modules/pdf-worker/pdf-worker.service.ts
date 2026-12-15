import { Injectable, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { generatePDFFromHTML } from 'src/helper/pdf.helper';
import { uploadPdfToS3 } from 'src/helper/s3.helper';
import { CATALOG_NAME_QUEUE, CATALOG_PDF_COMPLETED_PATTERN } from 'src/constants/queues';
import PdfOptions from 'src/common/dto/pdf-options.dto';
import axios from 'axios';

@Injectable()
export class PdfWorkerService {

  private readonly logger = new Logger(PdfWorkerService.name);

  constructor(
    @Inject(CATALOG_NAME_QUEUE) private readonly rabbitClient: ClientProxy,
  ) { }

  async create(pdfOptions: PdfOptions) {
    this.logger.log('Iniciando generación PDF');

    const { data } = pdfOptions;

    if (!data?.webhook || !data?.idCatalogo || !data?.tenant) {
      throw new Error('Faltan datos para procesar el PDF en segundo plano');
    }


    this.logger.log('Generando PDF');

    try {
      // 1. Generar PDF
      const buffer: Buffer = await generatePDFFromHTML(pdfOptions);

      // 2. Subir PDF a S3
      const fileKey = `catalogs/${pdfOptions.data.documento}_catalog_${Date.now()}.pdf`;
      const key = await uploadPdfToS3(buffer, fileKey);

      // this.rabbitClient.emit(CATALOG_PDF_COMPLETED_PATTERN, {
      //   idCatalogo: pdfOptions.data.idCatalogo,
      //   tenant: pdfOptions.data.tenant,
      //   status: 'LISTO', 
      //   key
      // });

      this.logger.log(
        `PDF generado y subido a S3 con key: ${key}`,
      );

      // 3. Notificar que el PDF está listo
      await this.notifyWebhook({
        idCatalogo: data.idCatalogo,
        tenant: data.tenant,
        status: 'LISTO',
        webhook: data.webhook,
        key,
      });

      this.logger.log('Webhook notificado correctamente');

      return { success: true, key };
    } catch (error) {
      this.logger.error('Error generando PDF', error);

      // 4. Notificar error de generación
      await this.notifyWebhook({
        idCatalogo: data.idCatalogo,
        tenant: data.tenant,
        status: 'ERROR',
        webhook: data.webhook,
        error: (error as Error).message,
      });

      throw error;
    }
  }

  private async notifyWebhook(payload: Record<string, any>) {
    await axios.post(payload.webhook, {
      idCatalogo: payload.idCatalogo,
      status: payload.status,
      key: payload.key,
    });
  }
}
