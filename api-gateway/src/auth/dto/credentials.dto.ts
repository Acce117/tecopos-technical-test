import { PickType } from "@nestjs/mapped-types";
import { RegisterUserDto } from "./registerUser.dto";

export class CredentialsDto extends PickType(RegisterUserDto, [
	"email",
	"password",
] as const) {}
