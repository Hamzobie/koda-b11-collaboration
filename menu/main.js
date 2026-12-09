import {createInterface} from "node:readline";
import verifyUserInput from "../utils/verification";
import { cartItems } from "../data/items";

const rl = createInterface({
    input : process.stdin,
    output : process.stdout
})



const userAnswer = (question) =>{
    return new Promise(resolve => {
        rl.question(question,(answer) => {
            resolve(answer);
        });
    })

}

const addToCart = (obj,quantity)=>{
    const exist = cartItems.find((item => item.name === obj.name))
    if(exist){
        exist.quantity += quantity
    }else {
        cartItems.push({...obj,quantity})
    }
    
}

const showItem = (data)=>{
    const category = Object.keys(data)
    const items = Object.values(data)

    console.log('======== '+category+" ========\n")
        items.forEach((item,index) =>{
            console.log(index+1+". "+item.name+"  :  "+item.price)
        })
        console.log("==============================\n")
        console.log("\nKetik 'Keluar' apabila ingin keluar dari menu ini\n")
}



//data is an array 
const menuSelection= async(data)=>{
    let show = true

    const items = Object.values(data)
    while(show){
        showItem(data)
        let answer = (await userAnswer("Pilih menu pilihan anda : ")).trim().toLowerCase()
        
        if(answer === "keluar"){
            open = false
        }else{
            const itemSelect = items[verifyUserInput.menuItem(answer,items.length)]
            if(itemSelect){
                const quan = parseInt(await userAnswer("Masukan jumlah item : "))
                if(verifyUserInput.quantiy(quan)){
                    addToCart(itemSelect, quan)
                    console.log("Berhasil ditambahkan ke Keranjang")
                    const cont = (await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")).trim().toLowerCase()
                    if(cont === "tidak"|| cont === 't'){
                        open = false
                    }
                }else{
                    console.log("Jumlah tidak valid")
                }
            }else{
                console.log("Pilihan tidak ada!!")
            }
        }
        console.clear()
    }
    return cartItems;
}

export {menuSelection,userAnswer}