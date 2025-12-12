import {
	Controller,
	Get,
	Inject,
	Param,
	ParseIntPipe,
	UseGuards,
} from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { AuthGuard } from "src/auth/guards/auth.guard";

@Controller("bank-accounts")
@UseGuards(AuthGuard)
export class BankAccountsController {
	@Inject("BANK-ACCOUNTS") bankAccountsClient: ClientProxy;

	@Get()
	public getBankAccounts() {
		return this.bankAccountsClient.send({ cmd: "get-accounts" }, {});
	}

	@Get(":id/transactions")
	public getAccountTransactions(@Param("id", ParseIntPipe) id: number) {
		return this.bankAccountsClient.send({ cmd: "transactions" }, { id });
	}
}
