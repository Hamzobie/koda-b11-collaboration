import { displayMenu, rl } from "../index.js";

const exitMenu = async () => {
  try {
    console.log("\nThank You\n");
    rl.close();
  } catch (error) {
    console.log("Terjadi Kesalahan:", err);
    rl.close();
  }
};

export default exitMenu;
