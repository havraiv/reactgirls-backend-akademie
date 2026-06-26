import express from "express";

const DINOSAURS = [
	{
		id: 1,
		name: "Tyrannosaurus",
		description:
			"Tyrannosaurus („tyranský ještěr“ – odvozeno ze starořeckého τύραννος – tyrannos = vládce, resp. krutovládce; v případě druhu T. rex pak latinského rex = král) byl jeden z největších masožravých dinosaurů (teropodů) a zároveň jedním z největších suchozemských predátorů všech dob.",
		period: "křída",
		wikipediaAddress: "https://cs.wikipedia.org/wiki/Tyrannosaurus",
	},
	{
		id: 2,
		name: "Stegosaurus",
		description:
			"Stegosaurus („zastřešený ještěr“) byl rod ptakopánvého dinosaura, který žil v období pozdní jury (asi před 150 miliony let) na území Severní Ameriky. Jeho pojmenování znamená „střechovitý či zastřešený ještěr“, toto označení dostal podle plochých desek, menší měl na krku a větší na hřbetě a přední části ocasu.",
		period: "jura",
		wikipediaAddress: "https://cs.wikipedia.org/wiki/Stegosaurus",
	},
	{
		id: 3,
		name: "Iguanodon",
		description:
			"Iguanodon (z latiny: „leguání zub“, český název je také iguanodon) je rod ornitopodního dinosaura, který se vývojově nacházel někde mezi prvními hbitými dvounohými hypsilofodonty a kachnozobými dinosaury, jimiž věk ornitopodů vrcholil.",
		period: "křída",
		wikipediaAddress: "https://cs.wikipedia.org/wiki/Iguanodon",
	},
	{
		id: 4,
		name: "Velociraptor",
		description:
			"Velociraptor byl rod poměrně malého teropodního dinosaura, patřícího mezi dravé dromeosauridy. Byl zástupcem skupiny velociraptorinů, menších „srpodrápých“ teropodů, obývajících severní kontinenty v období pozdní křídy.",
		period: "křída",
		wikipediaAddress: "https://cs.wikipedia.org/wiki/Velociraptor",
	},
	{
		id: 5,
		name: "Brontosaurus",
		description:
			"Brontosaurus (z řec. βροντή, brontē = hrom + σαυρος, sauros = ještěr: „hřmotný ještěr“ či „hromový ještěr“) byl rod velkého sauropodního dinosaura z čeledi Diplodocidae. Žil v období svrchní jury, asi před 155 až 152 miliony let na území západu Severní Ameriky.",
		period: "jura",
		wikipediaAddress: "https://cs.wikipedia.org/wiki/Brontosaurus_(dinosaurus)",
	},
];

const app = express();
app.use(express.json());

app.get("/dinosaurs", (request, response) => {
	response.json(DINOSAURS);
});

app.get("/dinosaurs/:id", (request, response) => {
	const id = Number(request.params.id);
	// console.log("Můžeme si cokoli vypsat do konzole");
	const dinosaur = DINOSAURS.find((d) => d.id === id);
	response.json(dinosaur);
});

// HTTP metoda: POST
// Obsluhovat budeme cestu "/dinosaurs"
// tělo požadavku je k dispozici v objektu request: request.body
// Musíme Expressu říct, že tělo požadavku má sám převést z JSONu na javascriptový objekt:
// const app = express();
// app.use(express.json());
// V obslužné funkci potřebujeme:
// najít příští volný identifikátor - najdeme v poli nejvyšší číslo id a přičteme 1
// vložit do pole dinosaurů nového

app.post("/dinosaurs", (request, response) => {
	const newDinosaur = request.body;
	const maxId = Math.max(...DINOSAURS.map((d) => d.id));
	newDinosaur.id = maxId + 1;
	DINOSAURS.push(newDinosaur);
	response.status(201).json(newDinosaur);
});

// MODIFIKACE EXISTUJÍCÍHO DINOSAURA
// HTTP metoda: PUT
// Obsluhovat budeme cestu "/dinosaurs/:id"
// V obslužné funkci potřebujeme:
// najít index dinosaura s odpovídajícím identifikátorem
// aktualizovat data objektu na tomto indexu

app.put("/dinosaurs/:id", (request, response) => {
	const id = Number(request.params.id);
	const body = request.body;
	const index = DINOSAURS.findIndex((d) => d.id === id);
	DINOSAURS[index] = {
		...body,
		id,
	};
	response.status(204).send();
});

// SMAZÁNÍ OBJEKTU
// HTTP metoda: DELETE
// Obsluhovat budeme cestu "/dinosaurs/:id"
// V obslužné funkci potřebujeme:
// najít index dinosaura s odpovídajícím identifikátorem
// odstranit z pole objekt na tomto indexu

app.delete("/dinosaurs/:id", (request, response) => {
	const id = Number(request.params.id);
	const index = DINOSAURS.findIndex((d) => d.id === id);
	DINOSAURS.splice(index, 1);
	response.status(204).send();
});

app.listen(3000);
