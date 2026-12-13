import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatCategoryLabel } from "../utils/format.js";

export async function categoryScreen() {
  console.clear();
  console.log(" ┌──────────────────────┐  ");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");

  const choices = state.menu.map((menuData, index) => {
    const [category] = Object.keys(menuData);
    console.log(
      ` │ ${index + 1}. ${formatCategoryLabel(category).padEnd(18)}│ `,
    );
    return {
      name: formatCategoryLabel(category),
      value: index,
    };
  });

  console.log(" └──────────────────────┘ ");

  const categoryIndex = await select({
    message: "Choose your category menu:",
    choices: [...choices, new Separator(), { name: "Back", value: null }],
  });

  if (categoryIndex === null) {
    return { screen: "main", data: {}, message: "" };
  }

  return { screen: "item", data: { categoryIndex }, message: "" };
}
