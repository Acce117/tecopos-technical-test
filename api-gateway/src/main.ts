import { HttpAdapterHost, NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { ErrorFilter } from "./core/filters/error.filter";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
		}),
	);

	const httpAdapter = app.get(HttpAdapterHost);
	app.useGlobalFilters(new ErrorFilter(httpAdapter));

	await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
