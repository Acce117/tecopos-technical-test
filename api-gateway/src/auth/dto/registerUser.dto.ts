import { IsDefined, IsEmail, IsString } from "class-validator";

export class RegisterUserDto {
	@IsEmail()
	@IsDefined()
	email: string;

	@IsString()
	@IsDefined()
	password: string;

	@IsString()
	@IsDefined()
	username: string;
}
