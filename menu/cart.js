export default async function cart(myCart, input, rl){
    console.log("=========== CART ==========")
    const cartNew = myCart
    if(cartNew.length === 0){
        console.log("  ==== CART IS EMPTY === ")
        console.log(" ")
        console.log("  ====================== ")
        console.log(" |         MENU         │")
        console.log(" |======================|")
        console.log(" │  1. Keluar           │")
        console.log(" │  2. Dashboard        │")
        console.log("  ====================== ")
        let selection = Number(await input("Choose option: "))
        if(selection == 1){
              console.log("Thank You")
              rl.close()
            } else if(selection == 2){
                return
            } else{
              console.log("No option. Enter a valid choice!")
                await cart(myCart, input, rl)
              return
            }
        return
    }
    cartNew.forEach(({menu, jumlah, subtotal}) => {
        console.log("Nama :" + menu.name)
        console.log(" ")
        console.log("Price :" + menu.price)
        console.log(" ")
        console.log("Quantity :" + jumlah)
        console.log(" ")
        console.log("Subtotal :" + subtotal)
        console.log("----------------------")
    })
}
