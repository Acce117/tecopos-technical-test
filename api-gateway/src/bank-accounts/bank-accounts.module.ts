import { Module } from "@nestjs/common";
import { BankAccountsController } from "./bank-accounts.controller";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { AuthModule } from "src/auth/auth.module";

@Module({
	controllers: [BankAccountsController],
	providers: [],
	imports: [
		ClientsModule.register({
			clients: [
				{
					name: "BANK-ACCOUNTS",
					transport: Transport.TCP,
					options: { host: "localhost", port: 3002 },
				},
			],
		}),
		AuthModule,
	],
})
export class BankAccountsModule {}
