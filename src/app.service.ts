import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVars } from './config/env.validation.js';

@Injectable()
export class AppService {
  constructor(
    private readonly configService: ConfigService<EnvVars, true>,
  ) {}

  getInfo() {
    return {
      restaurant: this.configService.get('RESTAURANT_NAME', {
        infer: true,
      }),
      environment: this.configService.get('NODE_ENV', {
        infer: true,
      }),
      status: 'ok',
    };
  }
}