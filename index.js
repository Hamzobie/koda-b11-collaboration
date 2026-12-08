import readline from "node:readline/promises"
import verifyUserInput from "./utils/verification"

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})
