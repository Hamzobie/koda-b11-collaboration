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
              return
            } else if(selection == 2){
                return
            } else{
              console.log("No option. Enter a valid choice!")
                await cart(myCart, input, rl)
              return
            }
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
    await afterCart(myCart, input, rl)
    
}

async function afterCart(myCart, input, rl){
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Keluar           │");
    console.log(" │  2. Dashboard        │");
    console.log(" │  3. Pesan lagi       │");
    console.log(" │  4. Checkout         │");
    console.log("  ====================== ");

    const answer = await input("Pilihan kamu: ")
    const choice = Number(answer)

    if(choice == 1){
        console.log("Thank You")
        rl.close()
    }else if(choice == 2){
        return
    }else if(choice == 3){
        await cart() 
    }else if(choice == 4){
        await checkOut()
    }else{
        console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
        await afterCart()
        return
    }
    return
}
