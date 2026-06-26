import "dotenv/config";
import client from "./db-client.js";
import prompt from "prompt-sync";

const promptSync = prompt();
// Založení nového oddělení
try {
	await client.connect();
	const departmentName = promptSync("Zadejte název oddělení: ");

	const result = await client.query("INSERT INTO department (name) VALUES ($1) RETURNING id, name", [departmentName]);

	const newDepartment = result.rows[0];
	console.log(`Vytvořeno oddělení s id ${newDepartment.id} a názvem ${newDepartment.name}`);
} finally {
	await client.end();
}
