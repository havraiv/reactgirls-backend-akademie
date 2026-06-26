-- Zde se budeme učit příkazy pro čtení záznamů

-- nejprve je potřeba záznamy do DB naimportovat

-- tento příkaz vypíše všechny (*) záznamy z tabulky
SELECT * FROM accounts;

-- tento příkaz vypíše account_number, bank_id z accounts
SELECT account_number, bank_id FROM accounts;

-- vypíše jen určité záznamy, tady CZK měnu
SELECT * FROM accounts WHERE currency = 'CZK';

SELECT * FROM accounts WHERE balance > 1000;

SELECT * FROM accounts WHERE balance > 1000 AND currency = 'CZK';

SELECT * FROM accounts WHERE currency = 'EUR' OR currency = 'USD';

-- AND má vyšší prio než OR, mlžu vyřešit závorkama

-- abychom nemuseli opakovaně psát sloupeček currency, použijeme IN a potom do závorek co chci
SELECT * FROM accounts WHERE currency IN ('CZK', 'USD');

-- může to být i negace 
SELECT * FROM accounts WHERE currency NOT IN ('CZK', 'USD');

-- vypíše uživatele bez vyplněného e-mailu 
SELECT * FROM clients WHERE email IS NULL;
-- Opakem IS NULL je IS NOT NULL

--vyhledávání záznamu podle části hodnoty, je to case sensitive
SELECT * FROM clients WHERE name LIKE 'Ja%';

-- ILIKE není case sensitive
SELECT * FROM clients WHERE name ILIKE 'ja%';

SELECT * FROM accounts LIMIT 5;

SELECT * FROM accounts LIMIT 5 OFFSET 2;
-- sekundární řazení, oddělit čárkou
SELECT * FROM accounts ORDER BY currency DESC, balance ASC;
-- pokud nenapíšu asc nebo desc, je tam default asc
SELECT * FROM accounts ORDER BY currency ASC;

SELECT * FROM accounts LIMIT 5;
-- přeskočí offest řádků a vypíše limit počet
SELECT * FROM accounts LIMIT 5 OFFSET 2;
-- vypíše hodnoty sloupečků bez duplicit
SELECT DISTINCT(currency) FROM accounts;

SELECT * FROM cards;

SELECT * FROM cards JOIN clients ON cards.client_id = clients.id;
-- vypíše idčka, ale nerozeznám jaký, když se pak jmenujou stejně, takže použijeme alias (další příkaz)
SELECT cards.id, clients.id FROM cards JOIN clients ON cards.client_id = clients.id;

SELECT cards.id AS id_karty, clients.id AS id_klienta FROM cards JOIN clients ON cards.client_id = clients.id;
-- rozdíl mezi left join a join
SELECT * FROM accounts LEFT JOIN cards ON accounts.id = cards.account_id;

SELECT * FROM accounts JOIN cards ON accounts.id = cards.account_id;
