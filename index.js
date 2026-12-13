import readline from "node:readline/promises";
import verifyUserInput from "./src/utils/verification.js";
import displayHistory from "./src/screens/history.js";
import cart from "./src/screens/cart.js";
import { menuCategories } from "./data/items.js";
import exitMenu from "./src/utils/exit.js";
import { categories, clearScreen } from "./src/screens/main.js";

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.on("SIGINT", () => {
  exitMenu();
});

async function prompt(question) {
  try {
    const res = await rl.question(question);
    return res.trim();
  } catch (err) {
    if (err.name === "AbortError") {
      exitMenu();
    }
    throw err;
  }
}

export function separateWords(str) {
  const upperChar = str.slice(0, 1).toUpperCase() + str.slice(1);
  return upperChar.replace(/([a-z])([A-Z])/g, "$1 $2");
}

let start = true;

do {
  console.log("");
  console.log(" ┌──────────────────────┐");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");
  console.log(" │  1. Menu List        │");
  console.log(" │  2. Shopping Cart    │");
  console.log(" │  3. Order History    │");
  console.log(" │  4. Exit             │");
  console.log(" └──────────────────────┘");

  const answer = await prompt("Choose option: ");
  const selection = verifyUserInput.menuOption(answer, 1, 4);

  switch (selection) {
    case 1:
      await categories(menuCategories, prompt);
      break;
    case 2:
      clearScreen();
      await cart(prompt);
      break;
    case 3:
      clearScreen();
      displayHistory();
      break;
    case 4:
      start = false;
      exitMenu();
      break;
    default:
      console.log("Option is not available!");
      break;
  }
} while (start);
