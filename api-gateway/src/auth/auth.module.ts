import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./guards/auth.guard";

@Module({
	controllers: [AuthController],
	providers: [AuthService, AuthGuard],
	imports: [
		ClientsModule.register([
			{
				name: "SSO",
				transport: Transport.TCP,
				options: {
					host: "localhost",
					port: 3001,
				},
			},
		]),
	],
	exports: [AuthService],
})
export class AuthModule {}
