import { state } from "./index.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";

export function printCheckout(subTotalOrder, tax, grandTotal, promo = null, discount = 0) {
  const hasPromo = Boolean(promo) && discount > 0;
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
  if (hasPromo) {
    console.log(
      `${` │ Promo         : ${promo.code.padStart(15)} (${promo.description})`.padEnd(65)} │`,
    );
    console.log(
      ` │ Discount      : ${`-${formatRupiah(discount)}`.padStart(47)} │`,
    );
  }
  console.log(` │ PB1 (10%)     : ${formatRupiah(tax).padStart(47)} │`);
  console.log(` │ Total Payment : ${formatRupiah(grandTotal).padStart(47)} │`);
  console.log(
    " └─────────────────────────────────────────────────────────────────┘",
  );
}
