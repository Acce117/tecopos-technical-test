import { Body, Controller, Inject, Post } from "@nestjs/common";
import { CredentialsDto } from "./dto/credentials.dto";
import { RegisterUserDto } from "./dto/registerUser.dto";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
	@Inject(AuthService) authService: AuthService;

	@Post("sign-in")
	public signIn(@Body() credentials: CredentialsDto) {
		return this.authService.signIn(credentials);
	}

	@Post("register")
	public register(@Body() newUser: RegisterUserDto) {
		return this.authService.register(newUser);
	}
}
