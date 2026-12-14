import { select } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";

export async function deleteCartItems() {
  const answer = await select({
    message: "Choose an option:",
    choices: state.cart.map((entry) => {
      return {
        name: `${entry.menu.name}. x ${entry.jumlah} = ${formatRupiah(entry.subtotal)}`,
        value: entry,
      };
    }),
  });
  const index = state.cart.indexOf(answer);
  state.cart.splice(index, 1);
}
