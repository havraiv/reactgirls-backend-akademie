import { z } from "zod";

export const errorHandler = () => {
	return (error, request, response, next) => {
		if (error && error instanceof z.ZodError) {
			const prettyError = {
				message: "Validation error",
				details: z.prettifyError(error),
			};
			response.status(400).json(prettyError);
			return;
		}
		next(error);
	};
};
