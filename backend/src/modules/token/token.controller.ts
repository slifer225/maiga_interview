import {
  Controller,
  Get,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { TokenService } from './token.service';
import { TokenAnalysisResultDto } from './token.dto';
import { HttpResponseDto } from '../shared/response.dto';

@Controller('token')
export class TokenController {
  constructor(private readonly tokenService: TokenService) {}

  @Get(':address/analyze')
  async analyze(
    @Param('address') address: string,
  ): Promise<HttpResponseDto<TokenAnalysisResultDto>> {
    try {
      const result = await this.tokenService.analyzeToken(address);
      return { success: true, data: result };
    } catch (err) {
      throw new HttpException(
        {
          success: false,
          error: (err as any)?.message ?? 'Failed to analyze token',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
