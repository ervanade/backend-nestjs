import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  filterOrder(prodId:string, prodName:string) : string {
    return `${prodId} ${prodName}`
  }
}
