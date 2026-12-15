import { select, number, input, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addItem } from "../state/cart.js";
import { formatRupiah } from "../utils/format.js";
import { separateCamelCase } from "../state/item.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

export async function itemScreen(data) {
  const category = state.menu[data.categoryIndex];
  const [categoryName] = Object.keys(category);
  const items = Object.values(category)[0];

  displayBanner();
  cartBanner();

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const itemIndex = await select({
    message: `Choose a menu from ${separateCamelCase(categoryName)}:`,
    choices: [
      ...items.map((item, index) => ({
        name: `${item.name} - ${formatRupiah(item.price)}`,
        value: index
      })),
      new Separator(),
      { name: "Main Menu", value: "main" },
      { name: "Back", value: "back" }
    ],
    pageSize: items.length + 3,
    loop: false
  });

  if (itemIndex === "main") {
    return { screen: "main", data: {}, message: "" };
  }

  if (itemIndex === "back") {
    return { screen: "category", data: {}, message: "" };
  }

  const item = items[itemIndex];
  const quantity = await number({
    message: `How many ${item.name} do you want to order : `,
    min: 1,
    step: 1,
    required: true
  });
  const note = await input({
    message: "Add a note (optional):",
    default: ""
  });

  addItem(item, quantity, note);

  return {
    screen: "item",
    data: { categoryIndex: data.categoryIndex },
    message: `[+] ${quantity}x ${item.name} added to cart.`
  };
}
