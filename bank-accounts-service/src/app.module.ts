import { Module } from "@nestjs/common";
import { TecoposModule } from "./tecopos/tecopos.module";
import { ConfigModule } from "@nestjs/config";

@Module({
	controllers: [],
	providers: [],
	imports: [
		TecoposModule,
		ConfigModule.forRoot({
			isGlobal: true,
		}),
	],
})
export class AppModule {}
