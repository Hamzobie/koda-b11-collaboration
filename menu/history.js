// Display History
export default async function(historyOrder, input, rl) {
    console.log("")
    console.log("=========== HISTORY ==========")

    if (historyOrder.length === 0) {
        console.log("  ==== HISTORY IS EMPTY === ")
        console.log(" ")
        console.log("  ====================== ")
        console.log(" |         MENU         │")
        console.log(" |======================|")
        console.log(" │  1. Dashboard        │")
        console.log(" │  2. Exit             │")
        console.log("  ====================== ")
        let selection = Number(await input("Choose option: "))
        if (selection == 1) {
            return
        } else if (selection == 2) {
            return "exit"
            rl.close()
        } else {
            console.log("No option. Enter a valid choice!")
            await cart(myCart, input, rl)
            return
        }
        return
    }

    historyOrder.forEach((order, i) => {
        console.log("\nPesanan " + (i + 1))

        let total = 0

        order.forEach(element => {
            let subtotal = element.price * element.quantity

            console.log("- " + element.name)
            console.log("  Kuantitas : " + element.quantity)
            console.log("  Subtotal  : Rp" + subtotal)

            total = total + subtotal
        })

        console.log("Total Pesanan: Rp" + total)
    })
}