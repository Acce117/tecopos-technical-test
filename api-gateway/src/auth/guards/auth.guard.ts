import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "../auth.service";
import { lastValueFrom } from "rxjs";
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private readonly authService: AuthService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const req: Request = context.switchToHttp().getRequest();
		const authorization = req.get("Authorization");

		if (!authorization)
			throw new UnauthorizedException("not provided token");

		const jwt = authorization.split(" ")[1];

		return await lastValueFrom(this.authService.tokenIsValid(jwt));
	}
}
