import express from "express";
import { dinosaurRepository } from "../repositories/dinosaurRepository.js";
import { dinosaurIdParamSchema, dinosaurBodySchema } from "../validation/dinosaurSchemas.js";

export const dinosaurRouter = express.Router();

// Obtains all dinosaurs.
dinosaurRouter.get("/dinosaurs", async (request, response) => {
	const dinosaurs = await dinosaurRepository.listDinosaurs();
	response.json(dinosaurs);
});

// Get 1 dino by ID.
dinosaurRouter.get("/dinosaurs/:id", async (request, response) => {
	// const id = Number(request.params.id);
	const { id } = dinosaurIdParamSchema.parse(request.params);
	const dinosaurus = await dinosaurRepository.getDinosaurById(id);

	if (dinosaurus === null) {
		response.sendStatus(404);
		return;
	}

	response.json(dinosaurus);
});

// Insert dino into database.
dinosaurRouter.post("/dinosaurs", async (request, response) => {
	// const dinosaur = request.body;
	const dinosaur = dinosaurBodySchema.parse(request.body);

	// console.log(dinosaur);

	const id = await dinosaurRepository.createDinosaur(dinosaur);

	response.json(id);
});

// Update dino by id.
dinosaurRouter.put("/dinosaurs/:id", async (request, response) => {
	// const id = Number(request.params.id);
	const { id } = dinosaurIdParamSchema.parse(request.params);
	// const dinosaur = request.body;
	const dinosaur = dinosaurBodySchema.parse(request.body);

	const result = await dinosaurRepository.updateDinosaurById(id, dinosaur);

	if (!result) {
		response.sendStatus(404);
		return;
	}

	response.sendStatus(204);
});

// Delete dino by id.
dinosaurRouter.delete("/dinosaurs/:id", async (request, response) => {
	// const id = Number(request.params.id);
	const { id } = dinosaurIdParamSchema.parse(request.params);
	// const dinosaur = request.body;
	const dinosaur = dinosaurBodySchema.parse(request.body);

	const result = await dinosaurRepository.deleteDinosaurById(id, dinosaur);

	if (!result) {
		response.sendStatus(404);
		return;
	}

	response.sendStatus(204);
});
