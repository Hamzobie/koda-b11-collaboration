import { number } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addItem } from "../state/cart.js";

export async function quantityScreen(data) {
  const category = state.menu[data.categoryIndex];
  const item = Object.values(category)[0][data.itemIndex];

  const quantity = await number({
    message: "How many do you want to order : ",
    min: 1,
    step: 1,
  });

  addItem(item, quantity);

  return {
    screen: "item",
    data: { categoryIndex: data.categoryIndex },
    message: `[+] ${quantity}x ${item.name} added to cart.`,
  };
}
