// Změna názvu oddělení

// Vyzveme uživatele k zadání ID oddělení
// Ověříme, že oddělení s takovým ID existuje
// Vyzveme uživatele k zadání nového názvu
// Provedeme úpravu odpovídajícího řádku
import "dotenv/config";
import client from "./db-client.js";
import prompt from "prompt-sync";

const promptSync = prompt();

try {
	await client.connect();

	const id = Number(promptSync("Zadejte ID oddělení, které chcete upravit: "));
	// Ověření existence oddělení s daným ID
	const result = await client.query("SELECT * FROM department WHERE id = $1", [id]);
	if (result.rows.length === 0) {
		console.error(`Neexistuje oddělení s ID ${id}`);
		// process.exit(0) je pozitivní ukončení programu, process.exit(1) a vyšší čísla jsou negativní ukončení programu
		process.exit(1);
	}
	// Vyzveme uživatele k zadání nového názvu
	const newName = promptSync("Zadejte název oddělení: ");
	// Provedeme úpravu odpovídajícího řádku
	await client.query("UPDATE department SET name = $1 WHERE id = $2", [newName, id]);
} finally {
	await client.end();
}
