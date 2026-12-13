import { select, confirm, input, number } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { clearCart } from "../state/cart.js";
import { addHistory } from "../state/history.js";
import { categories } from "./legacy.js";
import { formatRupiah } from "../utils/format.js";
import { clearScreen } from "../utils/display.js";

export default async function cart() {
  if (state.cart.length === 0) {
    console.log(" ┌──────────────────────┐");
    console.log(" │   CART IS EMPTY      │");
    console.log(" └──────────────────────┘");

    console.log("\n");
    console.log(" ┌──────────────────────┐");
    console.log(" │         MENU         │");
    console.log(" ├──────────────────────┤");
    console.log(" │  1. Order            │");
    console.log(" │  b. Back             │");
    console.log(" └──────────────────────┘");

    const answer = await select({
      message: "Choose an option:",
      choices: [
        { name: "Order", value: "order" },
        { name: "Back", value: "back" },
      ],
    });

    if (answer === "back") {
      clearScreen();
      return;
    }

    await categories(state.menu);
    return;
  }

  clearScreen();
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                          CART                          │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  let totalItem = 0;
  let totalHarga = 0;
  for (let i = 0; i < state.cart.length; i++) {
    const item = state.cart[i];
    const subTotal = item.menu.price * item.jumlah;
    totalItem = totalItem + item.jumlah;
    totalHarga = totalHarga + subTotal;

    console.log(
      ` │ ${(i + 1).toString().padEnd(2)}. ${item.menu.name.padEnd(32)} ${item.jumlah.toString().padStart(2)} x ${formatRupiah(item.menu.price).padStart(12)} │`,
    );
  }
  const totalItemPcs = `${totalItem} Pcs`;
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ Total Item : ${totalItemPcs.padStart(42)} │`);
  console.log(` │ Price      : ${formatRupiah(totalHarga).padStart(41)} │`);
  console.log(" └────────────────────────────────────────────────────────┘");

  await afterCart();
}

async function afterCart() {
  console.log(" ┌──────────────────────┐");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");
  console.log(" │  1. Checkout         │");
  console.log(" │  2. Order again      │");
  console.log(" │  b. Back             │");
  console.log(" └──────────────────────┘");

  const choice = await select({
    message: "Choose an option:",
    choices: [
      { name: "Checkout", value: "checkout" },
      { name: "Order again", value: "order" },
      { name: "Back", value: "back" },
    ],
  });

  if (choice === "back") {
    clearScreen();
    return;
  }

  if (choice === "order") {
    await categories(state.menu);
    return;
  }

  await checkOut();
  await cart();
}

async function checkOut() {
  clearScreen();
  console.log(
    " ┌─────────────────────────────────────────────────────────────────┐",
  );
  console.log(
    " │                            CHECKOUT                             │",
  );
  console.log(
    " ├─────────────────────────────────────────────────────────────────┤",
  );

  const rateTax = 0.1;
  const subTotalOrder = state.cart.reduce(
    (total, item) => total + item.subtotal,
    0,
  );
  const tax = Math.round(subTotalOrder * rateTax);
  const grandTotal = subTotalOrder + tax;

  state.cart.forEach(({ menu, jumlah, subtotal }, index) => {
    console.log(
      ` │ ${(index + 1).toString().padEnd(1)}. ${menu.name.padEnd(30)} (${jumlah.toString().padStart(2)} x ${formatRupiah(menu.price).padStart(9)}) = ${formatRupiah(subtotal).padStart(10)} │`,
    );
  });
  console.log(
    " ├─────────────────────────────────────────────────────────────────┤",
  );
  console.log(
    ` │ Total Order   : ${formatRupiah(subTotalOrder).padStart(47)} │`,
  );
  console.log(` │ PB1 (10%)     : ${formatRupiah(tax).padStart(47)} │`);
  console.log(` │ Total Payment : ${formatRupiah(grandTotal).padStart(47)} │`);
  console.log(
    " └─────────────────────────────────────────────────────────────────┘",
  );

  const ok = await confirm({ message: "Confirm Payment?" });
  if (!ok) {
    console.log("\nCheckout cancelled.\n");
    return;
  }

  const nameCst = await input({
    message: "Please enter customer name: ",
    validate: (value) => {
      if (!value.trim()) {
        return "Customer name cannot be empty!";
      }
      return true;
    },
  });

  const pay = await number({
    message: "Please enter payment amount: ",
    min: grandTotal,
    step: 0.01,
  });

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    time: new Date().toLocaleString("id-ID"),
    customer: nameCst.trim(),
    items: state.cart.map(({ menu, jumlah }) => ({
      name: menu.name,
      price: menu.price,
      amount: jumlah,
    })),
    subtotal: subTotalOrder,
    tax,
    total: grandTotal,
    pay,
    change,
  };

  showReceipt(trx);
  addHistory(trx);
  clearCart();
}

function showReceipt(trx) {
  clearScreen();
  const orderNo = `#${trx.orderNo}`;
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                    McDonald's Cibubur                  │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ No. Pesanan : ${orderNo.padEnd(40)} │`);
  console.log(` │ Kode Struk  : ${String(trx.code).padEnd(40)} │`);
  console.log(` │ Waktu       : ${String(trx.time).padEnd(40)} │`);
  console.log(` │ Pemesan     : ${String(trx.customer).padEnd(40)} │`);
  console.log(" ├────────────────────────────────────────────────────────┤");

  trx.items.forEach((item, index) => {
    const totalItem = item.price * item.amount;
    const formattedStr = `${item.amount}x @ ${formatRupiah(item.price)}`;
    console.log(
      ` │ ${(index + 1).toString().padStart(2)}. ${item.name.padEnd(50)} │`,
    );
    console.log(
      ` │     ${formattedStr.padEnd(36)}${formatRupiah(totalItem).padStart(14)} │`,
    );
  });

  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(
    ` │ Order Total     :${formatRupiah(trx.subtotal).padStart(37)} │`,
  );
  console.log(` │ PB1 10%         :${formatRupiah(trx.tax).padStart(37)} │`);
  console.log(` │ TOTAL Payment   :${formatRupiah(trx.total).padStart(37)} │`);
  console.log(` │ Cash            :${formatRupiah(trx.pay).padStart(37)} │`);
  console.log(` │ Change          :${formatRupiah(trx.change).padStart(37)} │`);
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(" │        Thank you for visiting and ordering our         │");
  console.log(" │              menu at McDonald's Cibubur                │");
  console.log(" └────────────────────────────────────────────────────────┘");
}
