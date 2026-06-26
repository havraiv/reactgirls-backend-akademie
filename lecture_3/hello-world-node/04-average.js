// Vytvoř funkci pro aritmetický průměr dvou čísel. Vytvoř aplikaci, která od uživatele načte dvě čísla a s použitím této funkce vypíše jejich aritmetický průměr.
import prompt from 'prompt-sync';

const promptSync = prompt();

const number1 = Number(promptSync('Enter number 1: '));
const number2 = Number(promptSync('Enter number 2: '));

function average(num1, num2) {
  return (num1 + num2) / 2;
}

console.log(average(number1, number2));
