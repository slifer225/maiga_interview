import { Injectable, Logger } from '@nestjs/common';
import { TokenDataProvider } from './token-data-provider';
import { FinancialAnalystAgent } from '../agents/financial-analyst.agent';
import { TokenAnalysisResultDto } from './token.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class TokenService {
  private readonly logger = new Logger(TokenService.name);

  constructor(
    private readonly provider: TokenDataProvider,
    private readonly financialAnalyst: FinancialAnalystAgent,
  ) {}

  async analyzeToken(tokenAddress: string): Promise<TokenAnalysisResultDto> {
    if (!tokenAddress) throw new Error('tokenAddress is required');

    const addr = tokenAddress.toLowerCase();
    const tokenData = (await this.provider.fetchTokenGraphData(addr)).data
      .token;

    if (tokenData === null) {
      throw new Error('Token not found in subgraph response');
    }

    const res = await this.financialAnalyst.analyzeToken(tokenData);

    const tokenAnalysisResult = plainToInstance(
      TokenAnalysisResultDto,
      JSON.parse(res),
      {
        enableImplicitConversion: true,
      },
    );

    return tokenAnalysisResult;
  }
}
