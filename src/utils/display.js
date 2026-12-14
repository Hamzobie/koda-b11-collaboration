import ora from "ora";

export const clearScreen = () => {
  console.clear();
  process.stdout.write("\x1b[3J\x1b[2J\x1b[H");
};

export const displayBanner = () => {
  console.log("");
  console.log(" ┌──────────────────────────────────────────────────────────┐");
  console.log(" │                    McDonald's CLI App                    │");
  console.log(" └──────────────────────────────────────────────────────────┘");
};

export const displaySpinner = () => {
  const spinner = ora("Fetching menu...").start();
  return new Promise((resolve, rejects) => {
    setTimeout(() => {
      spinner.color = "yellow";
      spinner.text = "Loading Menu...";
      resolve(spinner);
      rejects(false);
    }, 1000);
  });
};
