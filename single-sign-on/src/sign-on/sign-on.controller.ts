import { Controller } from "@nestjs/common";
import { MessagePattern } from "@nestjs/microservices";

@Controller()
export class SignOnController {
  @MessagePattern({ cmd: "sign-in" })
  public signIn() {
    return true;
  }
}
