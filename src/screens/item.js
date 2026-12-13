import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { separateCamelCase, formatRupiah } from "../utils/format.js";

export async function itemScreen(data) {
  const category = state.menu[data.categoryIndex];
  const [categoryName] = Object.keys(category);
  const items = Object.values(category)[0];

  console.clear();
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(` │${separateCamelCase(categoryName).padStart(34).padEnd(56)}│`);
  console.log(" ├────────────────────────────────────────────────────────┤");

  items.forEach((item, index) => {
    console.log(
      ` │ ${(index + 1).toString().padEnd(2)}. ${item.name.padEnd(30)} : ${formatRupiah(item.price).padEnd(17)} │`,
    );
  });
  console.log(" └────────────────────────────────────────────────────────┘");

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const itemIndex = await select({
    message: "Choose a menu:",
    choices: [
      ...items.map((item, index) => ({
        name: `${item.name} - ${formatRupiah(item.price)}`,
        value: index,
      })),
      new Separator(),
      { name: "Back", value: null },
    ],
  });

  if (itemIndex === null) {
    return { screen: "category", data: {}, message: "" };
  }

  return {
    screen: "quantity",
    data: { categoryIndex: data.categoryIndex, itemIndex },
    message: "",
  };
}
