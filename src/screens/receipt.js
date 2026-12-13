import { input } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";

function printReceipt(trx) {
  console.log("");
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

export async function receiptScreen(data) {
  const trx = state.history.find((order) => order.orderNo === data.orderNo);

  printReceipt(trx);

  await input({
    message: "Press Enter to continue...",
  });

  return {
    screen: "main",
    data: {},
    message: "Payment successful.",
  };
}
