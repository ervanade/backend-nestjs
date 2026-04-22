import { Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
             ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('filter')
  filterProducts(@Query('prodId') prodId:string, @Query('prodName') prodName:string) :string {
    return this.appService.filterOrder(prodId, prodName);
  }
}
