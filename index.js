import readline from "node:readline/promises"
import verifyUserInput from "./utils/verification.js"
import exit from "./utils/exit.js"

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
            break
        case 2:
            break
        case 3:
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