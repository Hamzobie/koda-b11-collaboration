import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

function separateCamelCase(str) {
    let upperChar = str.slice(0,1).toUpperCase() + str.slice(1)
    return upperChar.replace(/([a-z])([A-Z])/, "$1 $2");
}

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    let subTotal = obj.price * quantity;
    let createObj = {}
    createObj.menu = obj
    createObj.jumlah = quantity
    createObj.subtotal = subTotal
    cartItems.push(createObj);
  }
};

const showMenu = (data) => {
  const [categoryName] = Object.keys(data);
  const [items] = Object.values(data);
  console.log("=============== " + categoryName + " ===============\n");
  items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " : " + item.price);
  });
  console.log("\n=============================================");
  console.log("pilih '0' untuk keluar menu\n");
};

const menuSelection = async (data, userAnswer) => {
  let show = true;
  let [item]=Object.values(data)

  while (show) {
    showMenu(data);
    let answer = await userAnswer("Pilih menu pilihan anda : ");
    if (answer == 0) {
      show = false;
    } else {
      const itemSelect = item[answer-1];
      if (itemSelect) {
        let quan = await userAnswer("Masukan jumlah item : ");
        if (verifyUserInput.quantiy(quan)) {
          addToCart(itemSelect, Number(quan));
          console.log("Berhasil menambahkan "+itemSelect.name+" ke Keranjang"+quan);
          const cont = await userAnswer("Apakah ingin lanjut berbelanja ? (ya=1/tidak=0) : ")
          if (cont === 0) {
            show = false;
          }
        } else{
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
    console.clear();
  }
};

const orderMenu = async (data,userAnswer)=>{
  let show = true;

  while(show){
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
    console.log("  ====================== \n");

    let answer = await userAnswer("Pilih kategori: ");
    switch (answer) {
      case 1:
        await menuSelection(data[0], userAnswer);
        break;
      case 2:
        await menuSelection(data[1], userAnswer);
        break;
      case 3:
        await menuSelection(data[2], userAnswer);
        break;
      case 4:
        await menuSelection(data[3], userAnswer);
        break;
      case 5:
        await menuSelection(data[4], userAnswer);
        break;
      case 6:
        await menuSelection(data[5], userAnswer);
        break;
      case 7:
        await menuSelection(data[6], userAnswer);
        break;
      case 8:
        await menuSelection(data[7], userAnswer);
        break;
      case 0:
        show = false
        break;
      default :
        console.log("input tidak diterima")
        break;
    };
  }
}


export { menuSelection, orderMenu };
