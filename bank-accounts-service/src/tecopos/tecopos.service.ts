import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { lastValueFrom } from "rxjs";
import { map } from "rxjs/operators";
import { Account } from "./entities/account";

@Injectable()
export class TecoposService {
	constructor(private readonly httpService: HttpService) {}

	async getAccounts() {
		const observable = this.httpService
			.get<Account>("/accounts")
			.pipe(map((res) => res.data));

		return await lastValueFrom(observable);
	}
}
