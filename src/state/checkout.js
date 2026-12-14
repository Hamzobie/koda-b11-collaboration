import { state } from "./index.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";

export function printCheckout(subTotalOrder, tax, grandTotal) {
  displayBanner();
  console.log("");
  console.log(
    " ┌─────────────────────────────────────────────────────────────────┐",
  );
  console.log(
    " │                            CHECKOUT                             │",
  );
  console.log(
    " ├─────────────────────────────────────────────────────────────────┤",
  );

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
}

export function printPromoDiscount(promo, discount, tax, grandTotal) {
  console.log("");
  console.log(
    ` [+] Promo ${promo.code} applied: ${promo.description} (-${formatRupiah(discount)})`
  );
  console.log(`     PB1 (10%)     : ${formatRupiah(tax)}`);
  console.log(`     Total Payment : ${formatRupiah(grandTotal)}`);
}
