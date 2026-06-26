-- pro vkládání nového záznamu se používá příkaz INSERT
INSERT INTO enclosures (biome, name, area) VALUES ('Arktida', 'Ledové království', 2500);

SELECT * FROM enclosures;
INSERT INTO enclosures (biome, name, area) VALUES ('Savanna', 'Savannová pláň', 2500);
INSERT INTO enclosures (biome, name, area) VALUES ('Tropické vody', 'Křišťálová laguna', 1100);
INSERT INTO enclosures (biome, name, area) VALUES ('Mírný les', 'Zelený divoký les', 1800);
INSERT INTO enclosures (biome, name, area) VALUES ('Džungle', 'Noční dobrodrůžo', 1800);

--přidáme výběhům 100m2
 UPDATE enclosures SET area = area + 100;
 
 -- zoo chce přidat výběhům s areou menší než 1500 přidat dalších 50, napíšu si podmínku
 UPDATE enclosures SET area = area + 50 WHERE area < 1500;

 -- změníme biom laguny na ocean a přidáme 25 do area
 UPDATE enclosures SET biome = 'Oceán', area = area + 25 WHERE id = 6;

 SELECT * FROM enclosures;

 -- zoo chce lagunu uzavřít
 DELETE FROM enclosures WHERE id = 3;

 -- vložím zvíře do animals, datum zadávat např ve formátu YYYY-MM-DD, boolean se píše bez závore TRUE a FALSE
 INSERT INTO animals (name, adoption_date, note) VALUES ('Užovka', '2026-04-28', 'Říkají jí Žofka');

 SELECT * FROM animals;

  INSERT INTO animals (name, adoption_date, note) VALUES ('Bety', '2017-05-24', 'Žere, na co přijde');

  UPDATE animals SET enclosure_id = 5 WHERE id = 1;
  UPDATE animals SET enclosure_id = 4 WHERE id = 2;

  INSERT INTO animals (enclosure_id, name, adoption_date, note) VALUES (4, 'Micka', '2006-12-24', 'Šéfuje všem');
  INSERT INTO animals (enclosure_id, name, adoption_date, note) VALUES (5, 'Máša', '2015-10-08', 'Krade věci');
