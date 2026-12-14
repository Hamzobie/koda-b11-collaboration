import { confirm, input, number } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { clearCart } from "../state/cart.js";
import { addHistory } from "../state/history.js";
import { findPromo } from "../state/promo.js";
import { dateTimeFormat } from "../utils/format.js";
import { printCheckout, printPromoDiscount } from "../state/checkout.js";

export async function checkoutScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const rateTax = 0.1;
  const subTotalOrder = state.cart.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  printCheckout(subTotalOrder, Math.round(subTotalOrder * rateTax), subTotalOrder + Math.round(subTotalOrder * rateTax));

  const ok = await confirm({ message: "Confirm Payment?" });
  if (!ok) {
    return {
      screen: "cart",
      data: {},
      message: "Checkout cancelled."
    };
  }

  const customerName = await input({
    message: `Please enter customer name (type "cancel" to cancel): `,
    validate: (value) => {
      if (!value.trim()) {
        return "Customer name cannot be empty!";
      }
      return true;
    }
  });

  if (customerName === "cancel") {
    return { screen: "checkout", data: {}, message: "" };
  }

  const promoCode = await input({
    message: "Enter promo code (press Enter to skip): ",
    validate: (value) => {
      if (!value.trim() || findPromo(value)) {
        return true;
      }
      return "Promo code is not valid.";
    }
  });
  const promo = findPromo(promoCode);

  const discount = promo
    ? Math.round((subTotalOrder * promo.percent) / 100)
    : 0;
  const taxBase = subTotalOrder - discount;
  const tax = Math.round(taxBase * rateTax);
  const grandTotal = taxBase + tax;

  if (promo) {
    printPromoDiscount(promo, discount, tax, grandTotal);
  }

  const pay = await number({
    message: "Please enter payment amount: ",
    min: grandTotal,
    step: 0.01
  });

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    // time: new Date().toLocaleString("id-ID"),
    time: dateTimeFormat(new Date()),
    customer: customerName.trim(),
    items: state.cart.map(({ menu, jumlah }) => ({
      name: menu.name,
      price: menu.price,
      amount: jumlah
    })),
    subtotal: subTotalOrder,
    discount,
    promo: promo ? promo.code : null,
    tax,
    total: grandTotal,
    pay,
    change
  };

  addHistory(trx);
  clearCart();

  return {
    screen: "receipt",
    data: { orderNo: trx.orderNo },
    message: ""
  };
}
