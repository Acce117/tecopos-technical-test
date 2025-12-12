import { Controller, Get, Inject } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";

@Controller("bank-accounts")
export class BankAccountsController {
	@Inject("BANK-ACCOUNTS") bankAccountsClient: ClientProxy;

	@Get()
	public getBankAccounts() {
		return this.bankAccountsClient.send({ cmd: "get-accounts" }, {});
	}
}
