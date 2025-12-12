import { Module } from "@nestjs/common";
import { SignOnController } from "./sign-on.controller";
import { SignOnService } from "./sign-on.service";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./models/user.model";
import { UserSubscriber } from "./models/user.subscriber";

@Module({
	controllers: [SignOnController],
	providers: [SignOnService, UserSubscriber],
	imports: [
		JwtModule.register({
			secret: "secretKey",
			signOptions: { expiresIn: "60s" },
		}),
		TypeOrmModule.forFeature([User]),
	],
	exports: [],
})
export class SignOnModule {}
