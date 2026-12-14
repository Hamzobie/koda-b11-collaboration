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

export { cartBanner };