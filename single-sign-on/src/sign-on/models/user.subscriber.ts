import {
	DataSource,
	EntitySubscriberInterface,
	EventSubscriber,
	InsertEvent,
	UpdateEvent,
} from "typeorm";
import { User } from "./user.model";
import * as bcrypt from "bcrypt";
import { ConfigService } from "@nestjs/config";

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
	constructor(
		private readonly configService: ConfigService,
		dataSource: DataSource,
	) {
		dataSource.subscribers.push(this);
	}

	listenTo() {
		return User;
	}

	private hashPassword(password: string): string {
		password = bcrypt.hashSync(
			password,
			parseInt(this.configService.get("HASH_SALT") as string),
		);

		return password;
	}

	beforeInsert(event: InsertEvent<User>): Promise<User> | void {
		event.entity.password = this.hashPassword(event.entity.password);
	}

	beforeUpdate(event: UpdateEvent<User>): Promise<User> | void {
		const password_edited = event.updatedColumns.find(
			(c) => c.propertyName === "password",
		);

		if (password_edited)
			event.entity!.password = this.hashPassword(
				event.entity!.password as string,
			);
	}
}
