import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller()
export class AppController {
  @Inject('SIGN-ON') signOnClient: ClientProxy;

  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): Observable<string> {
    // return this.appService.getHello();
    return this.signOnClient.send({ cmd: 'getHello' }, {});
  }
}
