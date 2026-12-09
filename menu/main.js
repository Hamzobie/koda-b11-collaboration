import { createInterface } from "node:readline";
import { cartItems } from "../data/items.js";
import { rl } from "../index.js";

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

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (showMenu, data) => {
  let show = true;
  let open = true;
  let str = 0;
  let stp = 10;

  while (show) {
    showMenu(data);
    console.log(
      `[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`,
    );
    let answer = (await userAnswer("Pilih menu pilihan anda : "))
      .trim()
      .toLowerCase();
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

export { menuSelection, userAnswer };
