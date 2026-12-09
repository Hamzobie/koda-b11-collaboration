import { displayMenu, rl } from "../index.js";

const exitMenu = async () => {
  try {
    await displayMenu();
  } catch (error) {
    console.log("Terjadi Kesalahan:", err);
    rl.close();
  }
};

export default exitMenu;
