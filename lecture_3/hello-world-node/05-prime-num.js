// Vytvoř funkci rozhodující, zda dané číslo je, nebo není prvočíslo. Vytvoř aplikaci, která od uživatele načte číslo a vypíše, zda je, nebo není prvočíslo.
import prompt from 'prompt-sync';

const promptSync = prompt();

const number = Number(promptSync('Enter number: '));
