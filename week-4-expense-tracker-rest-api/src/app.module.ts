import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { PrismaModule } from './prisma/prisma.module';
import { TransactionsModule } from './transactions/transactions.module';
import { StatisticsModule } from './statistics/statistics.module';

@Module({
  imports: [CategoriesModule, PrismaModule, TransactionsModule, StatisticsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
