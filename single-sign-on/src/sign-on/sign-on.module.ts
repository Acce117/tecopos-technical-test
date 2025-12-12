import { Module } from "@nestjs/common";
import { SignOnController } from "./sign-on.controller";
import { SignOnService } from "./sign-on.service";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./models/user.model";
import { UserSubscriber } from "./models/user.subscriber";
import { ConfigService } from "@nestjs/config";

@Module({
	controllers: [SignOnController],
	providers: [SignOnService, UserSubscriber],
	imports: [
		JwtModule.registerAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				secret: configService.get("JWT_SECRET"),
				signOptions: { expiresIn: configService.get("JWT_EXPIRATION") },
			}),
		}),
		TypeOrmModule.forFeature([User]),
	],
	exports: [],
})
export class SignOnModule {}
