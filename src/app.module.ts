import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CollectionModule } from './modules/collection/collection.module';
import { ExpenseModule } from './modules/expense/expense.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { ProductModule } from './modules/product/product.module';
import { PersonModule } from './modules/person/person.module';
import { PdfBrowserProvider } from './handlers/pdf-browser.provider';
import { PdfWorkerModule } from './modules/pdf-worker/pdf-worker.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    CollectionModule,
    ExpenseModule,
    TransactionModule,
    ProductModule,
    PersonModule,
    PdfWorkerModule,
  ],
  controllers: [AppController],
  providers: [AppService, PdfBrowserProvider],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes({
      path: '*',
      method: RequestMethod.ALL,
    });
  }
}
