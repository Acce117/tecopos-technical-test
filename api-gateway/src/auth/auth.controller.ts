import { Body, Controller, Inject, Post } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { CredentialsDto } from "./dto/credentials.dto";
import { RegisterUserDto } from "./dto/registerUser.dto";

@Controller("auth")
export class AuthController {
	@Inject("SSO") ssoService: ClientProxy;

	@Post("sign-in")
	public signIn(@Body() credentials: CredentialsDto) {
		return this.ssoService.send({ cmd: "sign-in" }, credentials);
	}

	@Post("register")
	public register(@Body() newUser: RegisterUserDto) {
		return this.ssoService.send({ cmd: "register" }, newUser);
	}
}
