import { mainScreen } from "./src/screens/main.js";
import {
  legacyCategoryScreen,
  legacyCartScreen,
  legacyHistoryScreen,
} from "./src/screens/bridges.js";
import exitMenu from "./src/utils/exit.js";

const screens = {
  main: mainScreen,
  category: legacyCategoryScreen,
  cart: legacyCartScreen,
  history: legacyHistoryScreen,
};

try {
  let next = { screen: "main", data: {}, message: "" };

  while (next.screen !== "exit") {
    next = await screens[next.screen]({
      ...next.data,
      message: next.message,
    });
  }

  exitMenu();
} catch (err) {
  // Ctrl+C during any prompt rejects with ExitPromptError
  if (err.name === "ExitPromptError") {
    exitMenu();
  }
  throw err;
}
