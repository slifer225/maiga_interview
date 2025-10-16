import { IsArray, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class BundleDto {
  @IsString()
  ethPriceUSD!: string;
}

export class TokenHourDataDto {
  @IsString()
  open!: string;

  @IsString()
  high!: string;

  @IsString()
  low!: string;

  @IsString()
  close!: string;

  @IsNumber()
  periodStartUnix!: number;

  @IsString()
  priceUSD!: string;

  @IsString()
  totalValueLockedUSD!: string;

  @IsString()
  volumeUSD!: string;
}

export class TokenDto {
  @IsString()
  decimals!: string;

  @IsString()
  derivedETH!: string;

  @IsString()
  derivedUSD!: string;

  @IsString()
  id!: string; // token address

  @IsString()
  name!: string;

  @IsString()
  symbol!: string;

  @IsArray()
  @Type(() => TokenHourDataDto)
  tokenHourData!: TokenHourDataDto[];

  @IsString()
  totalValueLocked!: string;

  @IsString()
  totalValueLockedUSD!: string;

  @IsString()
  txCount!: string;

  @IsString()
  untrackedVolumeUSD!: string;

  @IsString()
  volume!: string;

  @IsString()
  volumeUSD!: string;
}

export class DataDto {
  @Type(() => BundleDto)
  bundle!: BundleDto;

  @Type(() => TokenDto)
  token!: TokenDto;
}

export class GraphTokenResponseDto {
  @Type(() => DataDto)
  data!: DataDto;
}

export class TokenAnalysisResultDto {
  @IsString()
  token_address!: string;

  @IsString()
  token_name!: string;

  @IsString()
  token_symbol!: string;

  @IsNumber()
  current_price_usd!: number;

  @IsNumber()
  price_change_in_24h_pct!: number;

  @IsNumber()
  volume_24h!: number;

  @IsNumber()
  liquidity_usd!: number;

  @IsNumber()
  volatility_percentage!: number;

  @IsString()
  sentiment!: string;

  @IsString()
  overall_analysis!: string;

  @IsString()
  liquidity_analysis!: string;

  @IsString()
  trading_volume_analysis!: string;

  @IsString()
  price_movement_analysis!: string;

  @IsString()
  volatility_analysis!: string;
}
