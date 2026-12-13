import displayHistory from "./history.js";
import { clearScreen } from "../utils/display.js";

// Bridge screen: calls the old history code, then returns to the router.
// Deleted once history is converted to the router contract.

export async function legacyHistoryScreen() {
  clearScreen();
  displayHistory();
  return { screen: "main", data: {}, message: "" };
}
