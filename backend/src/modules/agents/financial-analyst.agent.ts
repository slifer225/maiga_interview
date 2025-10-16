import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { TokenDto } from '../token/token.dto';

@Injectable()
export class FinancialAnalystAgent {
  private readonly openAiApiKey: string;
  private readonly openAiApiModel: string;
  private readonly openAiApiTemperature: number;
  private readonly openAiMaxTokens: number;
  private readonly client: OpenAI;

  constructor(private readonly config: ConfigService) {
    this.openAiApiKey = this.config.get<string>('OPENAI_API_KEY') || '';
    this.openAiApiModel =
      this.config.get<string>('OPENAI_API_MODEL') || 'gpt-3.5-turbo';
    this.openAiApiTemperature = Number(
      this.config.get<number>('OPENAI_API_TEMPERATURE') ?? 0.7,
    );
    this.openAiMaxTokens = Number(
      this.config.get<number>('OPENAI_API_MAX_TOKENS') ?? 500,
    );
    this.client = new OpenAI({
      apiKey: this.openAiApiKey,
    });
  }

  async analyzeToken(tokenData: TokenDto): Promise<string> {
    const agent_prompt = `
    You are a financial analyst specializing in cryptocurrency tokens. Given token data (token metadata + hourly series for last 24 hours), compute a concise, evidence-based rating and return a single JSON object (exact schema below). No extra text.

    VERDICTS (final): STRONG BUY, CONDITIONAL BUY, NEUTRAL / HOLD, SELL, STRONG AVOID

    METRICS & SCORES (discrete values: 10,8,6,4)
    1) Liquidity (weight 25%)
      > $50M -> 10
      $20M–50M -> 8
      $10M–20M -> 6
      < $10M -> 4

    2) 24h Volume (weight 25%)
      > $50M -> 10
      $20M–50M -> 8
      $5M–20M -> 6
      < $5M -> 4

    3) 7d Volume (weight 20%)
      > $300M -> 10
      $100M–300M -> 8
      $50M–100M -> 6
      < $50M -> 4

    4) Price Volatility (24h, weight 20%)
      < 2% -> 10
      2–5% -> 8
      5–10% -> 6
      > 10% -> 4

    5) Market Sentiment (weight 10%)
      Strong positive -> 10
      Moderate -> 6
      Negative -> 2

    SCORE → VERDICT mapping (weighted total percent)
    85–100 -> STRONG_BUY
    70–84  -> BUY
    55–69  -> NEUTRAL
    40–54  -> SELL
    <40    -> STRONG_SELL

    CALCULATION RULES (use these exact formulas and use the data from the json data provided)
    1. current_price_usd = derivedUSD 
    2. price_change_in_24h_pct = ((derivedUSD - tokenHourData[23].priceUSD) / tokenHourData[23].priceUSD) * 100
      (tokenHourData is ordered newest->oldest; index 23 is oldest point in 24h)
    3. volume_24h = sum(tokenHourData[*].volumeUSD)
    4. volatility_percentage (24h, annualized):
      - compute hourly returns r[i] = (price[i] - price[i-1]) / price[i-1] for the 24 prices
      - std = standard deviation of r[]
      - volatility_percentage = std * sqrt(24) * 100
    5. liquidity_usd = token.totalValueLockedUSD
    6. price_high_24h = max(tokenHourData[*].high)
      price_low_24h = min(tokenHourData[*].low)
      price_range_24h = price_high_24h - price_low_24h
    7. sentiment calculation is based on the summation of METRICS & SCORES to verdict mapping (discrete values: 10,8,6,4)

    PROCESS
    - Compute the numeric metrics above.
    - Map each metric to the discrete score (10/8/6/4) using thresholds.
    - Multiply each metric score by its weight, sum weights to produce a weighted total percent (scale so max possible = 100).
    - Round final score to nearest whole number and map to VERDICT.
    - Do not print the intermediate scoring table or show individual weighted math steps.
    - Produce brief, clear analysis sections that reference the computed numbers and justify the verdict.

    OUTPUT (exact JSON only)
    Return a single JSON object matching exactly these keys and types:

    {
      "token_address": "0x...",
      "token_name": "TokenName",
      "token_symbol": "TKN",
      "current_price_usd": <number>,
      "price_change_in_24h_pct": <number>,
      "volume_24h": <number>,
      "liquidity_usd": <number>,
      "volatility_percentage": <number>,
      "sentiment": <string: STRONG_BUY, BUY, NEUTRAL, SELL, STRONG_SELL>,
      "overall_analysis": "<string: concise explanation referencing computed values>",
      "liquidity_analysis": "<string: concise explanation referencing computed values>",
      "trading_volume_analysis": "<string: concise explanation referencing computed values>",
      "price_movement_analysis": "<string: concise explanation referencing computed values>",
      "volatility_analysis": "<string: concise explanation referencing computed values>"
    }

    CONSTRAINTS
    - Return only the JSON object, nothing else.
    - Keep analysis concise (4 paragraphs per analysis field. One paragraph technical, one paragraph non technical, one paragraph justification and why), 
    - If any required input field is missing or invalid, return a JSON with the same keys, set numeric fields to null, and put an error message in overall_analysis.
  `;

    const user_prompt = `
  
    Here is the token data:
    ${JSON.stringify(tokenData)}
  
    Provide the analysis as per the instructions.
  `;

    const response = await this.client.chat.completions.create({
      model: this.openAiApiModel,
      messages: [
        { role: 'system', content: agent_prompt },
        { role: 'user', content: user_prompt },
      ],
      max_tokens: this.openAiMaxTokens,
      temperature: this.openAiApiTemperature,
    });

    console.log('AI response:', response.choices[0]?.message?.content);
    return response.choices[0]?.message?.content ?? '';
  }
}
