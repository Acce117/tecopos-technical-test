import { Module } from "@nestjs/common";
import { SignOnController } from "./sign-on.controller";
import { SignOnService } from "./sign-on.service";

@Module({
  controllers: [SignOnController],
  providers: [SignOnService],
  imports: [],
  exports: [],
})
export class SignOnModule {}
