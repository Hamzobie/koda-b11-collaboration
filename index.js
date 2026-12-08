import readline from "node:readline"
import { stdin as input, stdout as output } from "node:process"

const rl = readline.createInterface({ input, output })

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve)
    })
}

function home() {
    console.log("\n=== McD ===")
    console.log("1. Menu List")
    console.log("2. Shopping Cart")
    console.log("3. Order History")
    console.log("4. Exit")
}

let start = true

do {
    home()
    
    let selection = Number(await ask("Choose option: "))

    switch (selection) {
        case 1:
            
            break
        case 2:

            break
        case 3:

            break
        case 4:
            console.log("Thank You")
            start = false
            break
        default:
            console.log("Option is not available!")
            break
    }
} while(start)

rl.close()