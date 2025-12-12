import { Controller } from "@nestjs/common";
import { TecoposService } from "./tecopos.service";
import { MessagePattern, Payload, RpcException } from "@nestjs/microservices";

@Controller()
export class TecoposController {
	constructor(private readonly tecoposService: TecoposService) {}

	@MessagePattern({ cmd: "get-accounts" })
	public async getAccounts() {
		try {
			return await this.tecoposService.getAccounts();
		} catch {
			throw new RpcException("Something went wrong");
		}
	}

	@MessagePattern({ cmd: "transactions" })
	public getAccountTransactions(@Payload("id") id: number) {
		try {
			return this.tecoposService.getAccountTransactions(id);
		} catch {
			throw new RpcException("Something went wrong");
		}
	}
}
