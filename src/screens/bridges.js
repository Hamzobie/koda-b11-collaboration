import cart from "./cart.js";
import displayHistory from "./history.js";
import { clearScreen } from "../utils/display.js";

// Bridge screens: call the old navigation code, then return to the router.
// Deleted once every screen is converted to the router contract.

export async function legacyCartScreen() {
  clearScreen();
  await cart();
  return { screen: "main", data: {}, message: "" };
}

export async function legacyHistoryScreen() {
  clearScreen();
  displayHistory();
  return { screen: "main", data: {}, message: "" };
}
