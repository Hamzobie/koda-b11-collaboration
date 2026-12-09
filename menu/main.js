import { createInterface } from "node:readline";
import verifyUserInput from "../utils/verification";
import { cartItems, menuCategories } from "../data/items";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const userAnswer = (question) => {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
};

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    cartItems.push({ ...obj, quantity });
  }
};

const showItem = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data);

  console.log("======== " + category + " ========\n");
  items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + "  :  " + item.price);
  });
  console.log("==============================\n");
  console.log("\nKetik 'Keluar' apabila ingin keluar dari menu ini\n");
};

//data is an array
const menuSelection = async (data) => {
  let show = true;

  const items = Object.values(data);
  while (show) {
    showItem(data);
    let answer = (await userAnswer("Pilih menu pilihan anda : "))
      .trim()
      .toLowerCase();

    if (answer === "keluar") {
      open = false;
    } else {
      const itemSelect = items[verifyUserInput.menuItem(answer, items.length)];
      if (itemSelect) {
        const quan = parseInt(await userAnswer("Masukan jumlah item : "));
        if (verifyUserInput.quantiy(quan)) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
          if (cont === "tidak" || cont === "t") {
            open = false;
          }
        } else {
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
    console.clear();
  }
  return cartItems;
};

export async function orderMenu() {
  console.log("  ====================== ");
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
  console.log(" │   0. Keluar          │");
  console.log("  ====================== ");
  console.log();

  const question1 = await userAnswer("Pilih kategory: ");

  switch (question1) {
    case "1":
      menuSelection(menuCategories[0]);
    case "2":
      menuSelection(menuCategories[1]);
    case "3":
      menuSelection(menuCategories[2]);
    case "4":
      menuSelection(menuCategories[3]);
    case "5":
      menuSelection(menuCategories[4]);
    case "6":
      menuSelection(menuCategories[5]);
    case "7":
      menuSelection(menuCategories[6]);
    case "8":
      menuSelection(menuCategories[7]);
    case "0":
      console.log("Inputan anda salah!");
  }
}

console.log("test", showItem(8));

export { menuSelection };
export { menuSelection, userAnswer };
