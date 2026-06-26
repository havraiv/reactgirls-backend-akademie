// Vytvoř aplikaci, která od uživatele načte dvě čísla a vypíše všechna sudá čísla mezi nimi obsažená.
import prompt from 'prompt-sync';

const promptSync = prompt();

const number1 = Number(promptSync('Enter number 1: '));
const number2 = Number(promptSync('Enter number 2: '));
