import { addHistory } from "./history.js";
import { categories } from "./main.js";
import { cartItems } from "../../data/items.js";
import verifyUserInput from "../utils/verification.js";
import { menuCategories } from "../../data/items.js";
import { formatRupiah } from "../utils/format.js";
import { clearScreen } from "../utils/display.js";

export default async function cart(prompt) {
  if (cartItems.length === 0) {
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

    const answer = (await prompt("Choose an option: ")).trim().toLowerCase();

    if (answer === "b") {
      clearScreen();
      return;
    }

    const selection = verifyUserInput.menuOption(answer, 1, 1);

    if (selection === 1) {
      await categories(menuCategories, prompt);
      return;
    } else {
      console.log("No option. Enter a valid choice!");
      await cart(prompt);
      return;
    }
  } else {
    clearScreen();
    console.log(" ┌────────────────────────────────────────────────────────┐");
    console.log(" │                          CART                          │");
    console.log(" ├────────────────────────────────────────────────────────┤");
    let totalItem = 0;
    let totalHarga = 0;
    for (let i = 0; i < cartItems.length; i++) {
      const item = cartItems[i];
      const subTotal = item.menu.price * item.jumlah;
      totalItem = totalItem + item.jumlah;
      totalHarga = totalHarga + subTotal;

      console.log(
        ` │ ${(i + 1).toString().padEnd(2)}. ${item.menu.name.padEnd(32)} ${item.jumlah.toString().padStart(2)} x ${formatRupiah(item.menu.price).padStart(12)} │`,
      );
    }
    const totalItemPcs = `${totalItem} Pcs`;
    console.log(" ├────────────────────────────────────────────────────────┤");
    console.log(` │ Total Item : ${totalItemPcs.padStart(41)} │`);
    console.log(` │ Price      : ${formatRupiah(totalHarga).padStart(41)} │`);
    console.log(" └────────────────────────────────────────────────────────┘");
  }

  await afterCart(prompt);
}

async function afterCart(prompt) {
  console.log(" ┌──────────────────────┐");
  console.log(" │         MENU         │");
  console.log(" ├──────────────────────┤");
  console.log(" │  1. Checkout         │");
  console.log(" │  2. Order again      │");
  console.log(" │  b. Back             │");
  console.log(" └──────────────────────┘");

  const answer = (await prompt("Choose an option: ")).trim().toLowerCase();

  if (answer === "b") {
    clearScreen();
    return;
  }

  const choice = verifyUserInput.menuOption(answer, 1, 2);

  if (choice === 2) {
    await categories(menuCategories, prompt);
    return;
  } else if (choice === 1) {
    await checkOut(prompt);
    await cart(prompt);
    return;
  } else {
    console.log("Invalid option. Please enter a valid choice!");
    await afterCart(prompt);
    return;
  }
}

async function checkOut(prompt) {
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
  const subTotalOrder = cartItems.reduce(
    (total, item) => total + item.subtotal,
    0,
  );
  const tax = Math.round(subTotalOrder * rateTax);
  const grandTotal = subTotalOrder + tax;

  cartItems.forEach(({ menu, jumlah, subtotal }, index) => {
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

  const confirm = (await prompt("Confirm Payment? (y/n): "))
    .trim()
    .toLowerCase();
  if (!verifyUserInput.yesNo(confirm)) {
    console.log("\nError: option are not valid. Please enter 'y' or 'n'.\n");
    await checkOut(prompt);
    return;
  }

  if (confirm === "n") {
    console.log("\nCheckout cancelled.\n");
    return;
  }

  let nameCst = "";
  while (!verifyUserInput.nonEmptyText(nameCst)) {
    nameCst = (await prompt("Please enter customer name: ")).trim();
    if (!verifyUserInput.nonEmptyText(nameCst)) {
      console.log("\nCustomer name cannot be empty!");
    }
  }

  const payInput = await prompt("Please enter payment amount: ");
  const pay = verifyUserInput.payment(payInput, grandTotal);

  if (pay === false) {
    console.log("\nPayment amount is insufficient or invalid!\n");
    await checkOut(prompt);
    return;
  }

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    time: new Date().toLocaleString("id-ID"),
    customer: nameCst,
    items: cartItems.map(({ menu, jumlah }) => ({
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
  cartItems.length = 0;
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
