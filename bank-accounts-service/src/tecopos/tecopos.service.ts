import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { lastValueFrom } from "rxjs";
import { map } from "rxjs/operators";
import { Account } from "./entities/account";
import { Transaction } from "./entities/transaction";

@Injectable()
export class TecoposService {
	constructor(private readonly httpService: HttpService) {}

	getAccounts() {
		const observable = this.httpService
			.get<Account>("/accounts")
			.pipe(map((res) => res.data));

		return lastValueFrom(observable);
	}

	getAccountTransactions(id) {
		const observable = this.httpService
			.get<Transaction>(`/accounts/${id}/transactions`)
			.pipe(map((res) => res.data));

		return lastValueFrom(observable);
	}
}
