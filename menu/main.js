import verifyUserInput from "../utils/verification.js";
import { menuCategories } from "../data/items.js";
import orderMenu from "../utils/orderMenu.js";

export default async function mainMenu(prompt) {
  let selecting = true;

  while (selecting) {
    console.log("\n  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │   1. Sarapan Pagi    │");
    console.log(" │   2. Daging Sapi     │");
    console.log(" │   3. Ayam            │");
    console.log(" │   4. Ikan            │");
    console.log(" │   5. Minuman         │");
    console.log(" │   6. Makanan Penutup │");
    console.log(" │   7. Happy Meal      │");
    console.log(" │   8. Camilan         │");
    console.log(" │   0. Kembali         │");
    console.log("  ====================== \n");

    const answer = await prompt("Pilih kategori: ");
    const choice = verifyUserInput.menuOption(answer, 0, menuCategories.length);

    if (choice === false) {
      console.log("\nKategori tidak valid! Masukkan angka 0 - 8.");
      continue;
    }

    if (choice === 0) {
      selecting = false;
      return;
    }

    await orderMenu(menuCategories[choice - 1], prompt);
    selecting = false;
  }
}
