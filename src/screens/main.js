import { select } from "@inquirer/prompts";

export async function mainScreen() {
  console.log("");
  console.log(" ┌──────────────────────┐");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");
  console.log(" │  1. Menu List        │");
  console.log(" │  2. Shopping Cart    │");
  console.log(" │  3. Order History    │");
  console.log(" │  4. Exit             │");
  console.log(" └──────────────────────┘");

  const selection = await select({
    message: "Choose option:",
    choices: [
      { name: "Menu List", value: "category" },
      { name: "Shopping Cart", value: "cart" },
      { name: "Order History", value: "history" },
      { name: "Exit", value: "exit" },
    ],
  });

  if (selection === "exit") {
    return { screen: "exit", data: {}, message: "" };
  }

  return { screen: selection, data: {}, message: "" };
}
