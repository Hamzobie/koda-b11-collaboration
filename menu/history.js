import { formatRupiah } from "../utils/currency.js";
import { historyOrder } from "../data/items.js";
import { clearScreen } from "./main.js";

export function addHistory(trx) {
  historyOrder.push(trx);
}

// Display History
export default function displayHistory() {
  console.log("┌───────────────────────────────────────────────────────┐");
  console.log("│                     ORDER HISTORY                     │");
  console.log("├───────────────────────────────────────────────────────┤");
  if (historyOrder.length === 0) {
    console.log("│      No order history yet, Please place your order    │");
    console.log("└───────────────────────────────────────────────────────┘");
    return;
  }

  historyOrder.forEach((order, i) => {
    const totalItems = order.items.reduce((acc, item) => {
      return item.amount + acc;
    }, 0);

    const items = order.items
      .map((item) => `${item.name} (${item.amount})`)
      .join(" │\n│                 ")
      .concat(
        ` │\n│                 Total Item${totalItems > 1 ? "s" : ""} (${totalItems})`,
      );

    const formattedItems = order.items
      .map((item) => `${item.name} (${item.amount})`.padEnd(37))
      .join(" │\n│                 ")
      .concat(
        ` │\n│                 ${`Total Item${totalItems > 1 ? "s" : ""} (${totalItems})`.padEnd(37)}`,
      );

    console.log(`│ Order         : ${String(i + 1).padEnd(37)} │`);
    console.log(`│ Order Number  : ${String(order.orderNo).padEnd(37)} │`);
    console.log(`│ Customer      : ${String(order.customer).padEnd(37)} │`);
    console.log(`│ Time          : ${String(order.time).padEnd(37)} │`);
    console.log(`│ Items         : ${formattedItems} │`);
    console.log(`│ Tax(10%)      : ${formatRupiah(order.tax).padEnd(37)} │`);
    console.log(`│ Total to Pay  : ${formatRupiah(order.total).padEnd(37)} │`);
    console.log(`│ Cash          : ${formatRupiah(order.pay).padEnd(37)} │`);
    console.log(`│ Change        : ${formatRupiah(order.change).padEnd(37)} │`);
    console.log("└───────────────────────────────────────────────────────┘");
  });
}
