import { Controller } from "@nestjs/common";
import { TecoposService } from "./tecopos.service";
import { MessagePattern, RpcException } from "@nestjs/microservices";

@Controller()
export class TecoposController {
	constructor(private readonly tecoposService: TecoposService) {}

	@MessagePattern({ cmd: "get-accounts" })
	public getAccounts() {
		try {
			return this.tecoposService.getAccounts();
		} catch {
			throw new RpcException("Something went wrong");
		}
	}
}
