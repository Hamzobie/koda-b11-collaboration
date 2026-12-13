import { input, number, select } from "@inquirer/prompts";
import { cartItems } from "../../data/items.js";
import { formatRupiah, separateCamelCase } from "../utils/format.js";
import { clearScreen } from "../utils/display.js";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.menu.name === obj.name);
  if (exist) {
    const idxCart = cartItems.findIndex((item) => item.menu.name === obj.name);
    cartItems[idxCart].jumlah += quantity;
    cartItems[idxCart].subtotal = cartItems[idxCart].jumlah * obj.price;
  } else {
    const newObj = {};
    newObj.menu = obj;
    newObj.jumlah = quantity;
    newObj.subtotal = obj.price * quantity;
    cartItems.push(newObj);
  }
};

const showMenu = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data)[0];
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(
    ` │${separateCamelCase(category.toString()).padStart(34).padEnd(56)}│`,
  );
  console.log(" ├────────────────────────────────────────────────────────┤");

  items.forEach((item, index) => {
    console.log(
      ` │ ${(index + 1).toString().padEnd(2)}. ${item.name.padEnd(30)} : ${formatRupiah(item.price).padEnd(17)} │`,
    );
  });
  console.log(`${" │ b . Back".padEnd(58)}│`);
  console.log(`${" │ m . Main Menu".padEnd(58)}│`);
  console.log(" └────────────────────────────────────────────────────────┘");
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data) => {
  console.clear();
  let show = true;

  while (show) {
    showMenu(data);
    const [item] = Object.values(data);
    const answer = (
      await input({ message: "Pilih menu pilihan anda : " })
    ).toLowerCase();

    if (answer === "b") {
      show = false;
      clearScreen();
    } else if (answer === "m") {
      clearScreen();
      return "main";
    } else {
      const itemIndex = Number(answer) - 1;
      const invalidItem =
        !Number.isInteger(itemIndex) ||
        itemIndex < 0 ||
        itemIndex >= item.length;

      if (!invalidItem) {
        const quan = await number({
          message: "How many do you want to order : ",
          min: 1,
          step: 1,
        });
        addToCart(item[itemIndex], quan);
        console.log("Menu successfully added to cart!");
        const cont = await select({
          message: "Do you want add another menu ?",
          choices: [
            { name: "Yes", value: "y" },
            { name: "No", value: "n" },
          ],
        });
        if (cont === "n") {
          show = false;
        }
        clearScreen();
      } else {
        console.log("Invalid option");
        await delay(1000);
        clearScreen();
        continue;
      }
    }
  }
};

const formatCategoryLabel = (str) => {
  const spaced = str.replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  if (!spaced) {
    return "";
  }
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
};

const categories = async (data) => {
  console.clear();
  let show = true;

  while (show) {
    clearScreen();
    console.log(" ┌──────────────────────┐  ");
    console.log(" │         MENU         │");
    console.log(" ├──────────────────────┤");
    data.forEach((menuData, index) => {
      const [category] = Object.keys(menuData);
      console.log(
        ` │ ${index + 1}. ${formatCategoryLabel(category).padEnd(18)}│ `,
      );
    });

    console.log(" │ b. Back              │");
    console.log(" └──────────────────────┘ ");

    const answer = (
      await input({ message: "Choose your category menu: " })
    ).toLowerCase();
    let result;
    switch (answer) {
      case "1":
        result = await menuSelection(data[0]);
        break;
      case "2":
        result = await menuSelection(data[1]);
        break;
      case "3":
        result = await menuSelection(data[2]);
        break;
      case "4":
        result = await menuSelection(data[3]);
        break;
      case "5":
        result = await menuSelection(data[4]);
        break;
      case "6":
        result = await menuSelection(data[5]);
        break;
      case "7":
        result = await menuSelection(data[6]);
        break;
      case "8":
        result = await menuSelection(data[7]);
        break;
      case "b":
        show = false;
        clearScreen();
        break;
      default:
        console.log("input tidak diterima");
        await delay(1000);
        clearScreen();
        break;
    }

    if (result === "main") {
      return;
    }
  }
};

export { menuSelection, categories };
