import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { APP_GUARD } from "@nestjs/core";

@Module({
	imports: [
		ThrottlerModule.forRoot({
			throttlers: [
				{
					ttl: parseInt(process.env.THROTTLER_TTL as string),
					limit: parseInt(process.env.THROTTLER_LIMIT as string),
				},
			],
		}),
		AuthModule,
	],
	controllers: [],
	providers: [
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard,
		},
	],
})
export class AppModule {}
