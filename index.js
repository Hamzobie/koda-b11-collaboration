import { select } from "@inquirer/prompts";
import displayHistory from "./src/screens/history.js";
import cart from "./src/screens/cart.js";
import { menuCategories } from "./data/items.js";
import exitMenu from "./src/utils/exit.js";
import { categories } from "./src/screens/main.js";
import { clearScreen } from "./src/utils/display.js";

try {
  let start = true;

  do {
    const selection = await select({
      message: "Choose option:",
      choices: [
        { name: "Menu List", value: 1 },
        { name: "Shopping Cart", value: 2 },
        { name: "Order History", value: 3 },
        { name: "Exit", value: 4 },
      ],
    });

    switch (selection) {
      case 1:
        await categories(menuCategories);
        break;
      case 2:
        clearScreen();
        await cart();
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
} catch (err) {
  // Ctrl+C during any prompt rejects with ExitPromptError
  if (err.name === "ExitPromptError") {
    exitMenu();
  }
  throw err;
}
