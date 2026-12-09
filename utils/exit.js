import { displayMenu, rl } from "../index.js";

const exitMenu = () => {
  console.clear();
  console.log("\nThank You\n");
  rl.close();
  process.exit(0);
};

export default exitMenu;
