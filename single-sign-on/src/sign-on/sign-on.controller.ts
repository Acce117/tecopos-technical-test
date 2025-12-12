import { Controller, Inject } from "@nestjs/common";
import { MessagePattern, Payload, RpcException } from "@nestjs/microservices";
import { SignOnService } from "./sign-on.service";
import { CredentialsDto } from "./dto/credentials.dto";
@Controller()
export class SignOnController {
	@Inject(SignOnService) service: SignOnService;

	@MessagePattern({ cmd: "sign-in" })
	public signIn(credentials: CredentialsDto) {
		return this.service.signIn(credentials);
	}

	@MessagePattern({ cmd: "register" })
	public async register(newUser) {
		try {
			const result = await this.service.register(newUser);

			return result;
		} catch {
			throw new RpcException("Something went wrong");
		}
	}

	@MessagePattern({ cmd: "validate-token" })
	public validateToken(@Payload("token") token: string) {
		try {
			return this.service.validateToken(token);
		} catch {
			return false;
		}
	}
}
