import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./models/user.model";
import { Repository } from "typeorm";
import { RpcException } from "@nestjs/microservices";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { CredentialsDto } from "./dto/credentials.dto";
import { plainToInstance } from "class-transformer";
@Injectable()
export class SignOnService {
	constructor(
		private readonly jwtService: JwtService,
		@InjectRepository(User) private userRepository: Repository<User>,
	) {}

	private generateToken(payload: { sub: number }) {
		const jwt = this.jwtService.sign(payload);
		const refreshJwt = this.jwtService.sign(payload, { expiresIn: "7d" });

		return {
			jwt,
			refreshJwt,
		};
	}

	public async signIn(credentials: CredentialsDto) {
		const user = await this.userRepository.findOne({
			where: {
				email: credentials.email,
			},
		});

		if (!user) throw new RpcException("Wrong credentials");

		if (bcrypt.compareSync(credentials.password, user.password) === false)
			throw new RpcException("Wrong credentials");

		return this.generateToken({ sub: user.id });
	}

	public async register(newUser) {
		const user = plainToInstance(User, newUser);

		await user.save();

		return this.generateToken({ sub: user.id });
	}

	public validateToken(token: string): Record<string, any> {
		return this.jwtService.verify(token);
	}
}
