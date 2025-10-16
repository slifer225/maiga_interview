import { Module } from '@nestjs/common';
import { TokenController } from './token.controller';
import { TokenService } from './token.service';
import { TokenDataProvider } from './token-data-provider';
import { ConfigModule } from '@nestjs/config';
import { FinancialAnalystAgent } from '../agents/financial-analyst.agent';

@Module({
  imports: [ConfigModule],
  controllers: [TokenController],
  providers: [TokenService, TokenDataProvider, FinancialAnalystAgent],
  exports: [TokenService],
})
export class TokenModule {}
