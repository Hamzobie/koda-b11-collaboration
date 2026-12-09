import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    let newObj = {};
    newObj.menu = obj;
    newObj.jumlah = quantity;
    newObj.subtotal = obj.price * quantity;
    cartItems.push(newObj);
  }
};

const showMenu = (items, categoryName) => {
  let startIdx = 0
  let stopIdx = items.length
  const visibleItems = items.slice(startIdx, stopIdx);
  console.log(`\n=============== ${categoryName} ===============\n`);
  visibleItems.forEach((item, idx) => {
    console.log(
      `${startIdx + idx + 1}. ${item.name} : Rp${item.price.toLocaleString("id-ID")}`,
    );
  });
  console.log("\n=============================================");
  console.log("Ketik 'next' / '>' untuk lanjut, 'prev' / '<' untuk sebelumnya");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
  console.log(
      `[Info: Menampilkan ${startIdx + 1}-${Math.min(stopIdx, data.length)} dari ${data.length} item]`,
    );
};

const menuSelection = async (data, userAnswer) => {
  let category = Object.keys(data)
  let item = Object.values(data)
  let show = true;

  while (show) {
    showMenu(item,category);
    
    let answer = await userAnswer("Masukan Pilihan anda : ")

    if (answer.toLowerCase() == "keluar") {
      show = false;
    } else {
      const idx = verifyUserInput.menuItem(answer, item.length);
      if (idx) {
        const quan = await userAnswer("Masukan jumlah item : ");
        let itemSelect = item[idx]
        if (verifyUserInput.quantiy(quan)) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
          if (cont.toLowerCase() === "tidak" || cont.toLowerCase() === "t") {
            show = false;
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

export { menuSelection };