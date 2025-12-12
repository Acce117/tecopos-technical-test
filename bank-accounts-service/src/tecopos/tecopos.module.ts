import { Module } from "@nestjs/common";
import { TecoposService } from "./tecopos.service";
import { TecoposController } from "./tecopos.controller";
import { HttpModule } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";

@Module({
	controllers: [TecoposController],
	providers: [TecoposService],
	imports: [
		HttpModule.registerAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				baseURL: configService.get("TECOPOS_BASE_PATH"),
			}),
		}),
	],
})
export class TecoposModule {}
