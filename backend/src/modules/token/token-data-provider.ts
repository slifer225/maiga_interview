import { Injectable, Logger } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { ConfigService } from '@nestjs/config';
import { GraphTokenResponseDto } from './token.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class TokenDataProvider {
  private readonly logger = new Logger(TokenDataProvider.name);
  private readonly http: AxiosInstance;
  private readonly endpoint: string;
  private readonly apiKey?: string;
  private readonly authScheme?: string;
  private readonly timeoutMs: number;

  constructor(private readonly config: ConfigService) {
    this.endpoint = this.config.get<string>('GRAPHQL_PROVIDER_URL')!;
    this.apiKey = this.config.get<string>('GRAPHQL_PROVIDER_APIKEY');
    this.authScheme =
      this.config.get<string>('GRAPHQL_PROVIDER_AUTH_SCHEME') || '';
    this.timeoutMs = Number(
      this.config.get<number>('GRAPHQL_TIMEOUT_MS') ?? 10000,
    );

    this.http = axios.create({
      baseURL: this.endpoint,
      timeout: this.timeoutMs,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async fetchTokenGraphData(
    tokenAddress: string,
    pairsLimit = 10,
  ): Promise<GraphTokenResponseDto> {
    if (!tokenAddress) throw new Error('tokenAddress required');

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (this.apiKey) {
      const auth = this.authScheme
        ? `${this.authScheme} ${this.apiKey}`
        : this.apiKey;
      headers['Authorization'] = auth;
    }

    const query = `{
      token(id: "${tokenAddress.toLowerCase()}") {
        id
        symbol
        name
        decimals
        derivedETH
        derivedUSD
        volume
        volumeUSD
        untrackedVolumeUSD
        totalValueLocked
        totalValueLockedUSD
        txCount
        tokenHourData(first: 24, orderBy: periodStartUnix, orderDirection: desc) {
          periodStartUnix
          open
          high
          low
          close
          priceUSD
          volumeUSD
          totalValueLockedUSD
        }
      }
      bundle(id: "1") { ethPriceUSD }
    }`;
    try {
      const resp = await this.http.post('', { query }, { headers });

      if (resp.data?.errors) {
        this.logger.warn(
          `Graphql returned errors: ${JSON.stringify(resp.data.errors)}`,
        );
        throw new Error(resp.data.errors[0]?.message || 'Graphql error');
      }

      const tokenGraphData = plainToInstance(GraphTokenResponseDto, resp.data, {
        enableImplicitConversion: true,
      });

      return tokenGraphData;
    } catch (err) {
      this.logger.error('Failed to fetch token graph data', err as any);
      throw err;
    }
  }
}
