const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
function input(pertanyaan){
    return new Promise((resolve) => {
        rl.question(pertanyaan, (jawaban)=>{
            resolve(jawaban)
        })
    })
}

const myCart =[]

async function cart(){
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
    }
    const answer  = await input("Pilihan kamu: ")
    const ch = Number(answer)
        if(ch == "1"){
            console.log("Terima Kasih")
            rl.close()
        } else if(ch == "2"){
            dashboard()
        } else{
            console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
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
    console.log("1. Keluar")
    console.log("=======================")
    console.log("2. Dashboard")
    console.log("=======================")
    console.log("3. Pesan lagi")
    console.log("=======================")
    console.log("4. Checkout")
    console.log("=======================")
    const answer1 = await input("Pilihan kamu:")
    const ch1 = Number(answer1)
    if(ch1 == "1"){
        console.log("Terima Kasih")
        rl.close()
      } else if(ch1 == "2"){
        dashboard()
      } else if(ch1 == "3"){
        menu()
      } else if(ch1 == "4"){
        const cartNew = myCart
        const totalPembayaran = cartNew.reduce((total, item)=>{
          return total + item.subtotal
        }, 0)
        const transaksi = {
          tanggal : new Date(),
          order : [...cartNew],
          total : totalPembayaran,
        }
        myRiwayat.push(transaksi)
        myCart.length = 0
        console.log("=======================")
        console.log("Checkout Berhasil")
        dashboard()
      } else{
        console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
        return
      }

}
cart()