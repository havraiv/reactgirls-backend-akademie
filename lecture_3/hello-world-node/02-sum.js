import prompt from "prompt-sync";

const promptSync = prompt();

const number1 = Number(promptSync("Enter number 1: "));
const number2 = Number(promptSync("Enter number 2: "));
console.log(number1 - number2);
