import { confirm } from "@inquirer/prompts";
import { state } from "./index.js";

const cartBanner = () => {
  const items = state.cart ?? [];
  const totalItems = items.reduce(
    (total, item) => total + (item.jumlah ?? item.qty ?? 1),
    0
  );

  if (totalItems > 0) {
    const itemText = totalItems === 1 ? "item" : "items";

    console.log("==============================================");
    console.log(` 🛒 Cart: ${totalItems} ${itemText} in your cart`);
    console.log("==============================================\n");
  }
};

const confirmExit = async () => {
  const items = state.cart ?? [];
  const totalItems = items.reduce(
    (total, item) => total + (item.jumlah ?? item.qty ?? 1),
    0
  );

  if (totalItems > 0) {
    const itemText = totalItems === 1 ? "item" : "items";

    console.log("\n==============================================");
    console.log(` ⚠️  Warning: You still have ${totalItems} ${itemText} in your cart!`);
    console.log("     Your current order will be lost if you exit.");
    console.log("==============================================\n");

    const isConfirmed = await confirm({
      message: "Are you sure you want to exit?",
      default: false,
    });

    return isConfirmed;
  }

  return true;
};

export { cartBanner, confirmExit };
