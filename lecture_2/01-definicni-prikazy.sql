-- PŘÍKAZ NA ZJIŠTĚNÍ, V JAKÉ DATABÁZI JSEM
SELECT CURRENT_DATABASE();

-- začneme od tabulek s nejmenším (ideálně žádným) počkem FK (foreign key)
-- příkaz pro vytvoření tabulky
CREATE TABLE enclosures (
  -- VYGENERUJE NÁM AUTOMATICKY IDČKO PŘI ZADÁNÍ NOVÉHO ZÁPISU, ZAKÁŽE MI VYGENEROVAT NĚJAKÉ SVOJE ID
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  -- když přidám not null, tak zabráním nevyplnění tohohle atributu
  name VARCHAR(255) NOT NULL,
  -- INT nebo INTEGER je jedno co použiju
  area INTEGER,
  -- u posledního sloupce nesmí být čárka
  biome VARCHAR(20)
);

-- smazání tabulky
DROP TABLE enclosures;
-- vytvoříme tabulku keepers
CREATE TABLE keepers (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  salary NUMERIC(10, 3)
);
-- vytvoříme první tabulku s cizím klíčem
CREATE TABLE animals (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  -- nějaké zvíře nemusí mít výběh, proto nedám NOT NULL
  enclosure_id INT,
  -- varchar můžu nechat i bez závorky
  name VARCHAR NOT NULL,
  is_healthy BOOLEAN DEFAULT TRUE,
  adoption_date DATE,
  note TEXT,
  FOREIGN KEY (enclosure_id) REFERENCES enclosures(id)
);
-- když spojujeme tabulku, tak podle abecedy
CREATE TABLE animals_keepers (
  animal_id INT NOT NULL,
  keeper_id INT NOT NULL,
  PRIMARY KEY (animal_id, keeper_id),
  FOREIGN KEY (animal_id) REFERENCES animals(id),
  FOREIGN KEY (keeper_id) REFERENCES keepers(id)
);

-- příkaz pro změnu struktury tabulky se jmenuje ALTER TABLE
-- přidáme sloupec
-- přejmenujeme
-- přetypujeme
-- smažeme

-- ke keeperovi přidáme sloupec role
ALTER TABLE keepers ADD COLUMN role VARCHAR(255) DEFAULT 'caretaker';
SELECT * FROM keepers;

-- přejmenujeme sloupec z role na position
ALTER TABLE keepers RENAME COLUMN role TO position;

-- přetypujeme sloupec position
ALTER TABLE keepers ALTER COLUMN position TYPE TEXT;

--smažeme sloupec
ALTER TABLE keepers DROP COLUMN position;
