import {rl} from "../index.js"

const myCart =[]

function cart(){
    console.log("============ CART ============")
    const cartNew = myCart
    if(cartNew.length === 0){
        console.log("")
        console.log("==== Cart is empty ====")
        console.log(" ")
        console.log("1. Keluar")
        console.log("=======================")
        console.log("2. Dashboard")
        console.log("=======================")
        rl.question("Pilih Menu: ", (answerDash)=>{
        const ch = Number(answerDash)
        if(ch == "1"){
          console.log("Terima Kasih")
          rl.close()
        } else if(ch == "2"){
          dashboard()
        } else{
          console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
          cart()
          return
        }
      })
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
cart()