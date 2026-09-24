import { Injectable } from '@nestjs/common';
import { ConfigService }from '@nestjs/config'



@Injectable()
export class AppService {
  constructor(private readonly ConfigService: ConfigService){}
  getInfo() {
    return {
      restaurant: this.ConfigService.getOrThrow<string>('RESTAURANT_NAME'),
      environment: this.ConfigService.getOrThrow<string>('NODE_ENV'),
      status: 'ok',
    };
  }
}
