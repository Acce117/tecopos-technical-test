import { Inject, Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { Observable } from "rxjs";
import { RegisterUserDto } from "./dto/registerUser.dto";
import { CredentialsDto } from "./dto/credentials.dto";

@Injectable()
export class AuthService {
	@Inject("SSO") ssoService: ClientProxy;

	public signIn(credentials: CredentialsDto) {
		return this.ssoService.send({ cmd: "sign-in" }, credentials);
	}

	public register(newUser: RegisterUserDto) {
		return this.ssoService.send({ cmd: "register" }, newUser);
	}

	public tokenIsValid(token: string): Observable<boolean> {
		return this.ssoService.send({ cmd: "validate-token" }, { token });
	}
}
