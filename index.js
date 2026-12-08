import readline from "node:readline/promises"
import verifyUserInput from "./utils/verification.js"
import exit from "./utils/exit.js"
import history from "./menu/history.js"
import cart from "./menu/cart.js"
import main from "./menu/main.js"
import {menuCategories, cardItems, historyOrder} from "./data/items.js"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function prompt(question) {
    return rl.question(question)
}

let start = true

do {
    console.log("\n=== McD ===")
    console.log("1. Menu List")
    console.log("2. Shopping Cart")
    console.log("3. Order History")
    console.log("4. Exit")

    let selection = Number(await prompt("Choose option: "))

    switch (selection) {
        case 1:
            main(menuCategories)
            break
        case 2:
            cart(cardItems, prompt, rl)
            break
        case 3:
            history(historyOrder)
            break
        case 4:
            exit(rl)
            start = false
            break
        default:
            console.log("Option is not available!")
            break
    }
} while (start)

rl.close()