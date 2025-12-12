import { Module } from "@nestjs/common";
import { SignOnModule } from "./sign-on/sign-on.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule, ConfigService } from "@nestjs/config";

@Module({
	controllers: [],
	providers: [],
	imports: [
		TypeOrmModule.forRootAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				type: "postgres",
				host: configService.get("DB_HOST"),
				port: configService.get<number>("DB_PORT"),
				username: configService.get("DB_USERNAME"),
				password: configService.get("DB_PASSWORD"),
				database: configService.get("DB_NAME"),
				autoLoadEntities: true,
				synchronize: configService.get("NODE_ENV") === "development",
			}),
		}),
		ConfigModule.forRoot({
			isGlobal: true,
		}),

		SignOnModule,
	],
})
export class AppModule {}
