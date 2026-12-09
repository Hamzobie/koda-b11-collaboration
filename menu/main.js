import {createInterface} from "node:readline";
import cardItem from "../data/items.js";
import verifyUserInput from "../utils/verification.js";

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
    const exist = cardItem.find((item => item.name === obj.name))
    if(exist){
        exist.quantity += quantity
    }else {
        cardItem.push({...obj,quantity})
    }
    
}



//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection= async(data)=>{
    let show = true
    // let str = 0
    // let stp = 10
    
    const category = Object.keys(data)
    const items = Object.values(data)
    while(show){
        console.log('====== '+category+" ======\n")
        items.forEach((item,index) =>{
            console.log(index+1+". "+item.name+"  :  "+item.price)
        })
        // console.log(`[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`);
        console.log("\nKetik 'Keluar' apabila ingin keluar dari menu ini\n")
        let answer = (await userAnswer("Pilih menu pilihan anda : ")).trim().toLowerCase()
        
        if(answer == "keluar"){
            open = false
        // }else if(answer=== "next" || answer === ">"){
        //     if(stp<value.length){
        //         console.clear()
        //         str += 10
        //         stp += 10
        //     }
        // }else if(answer === "prev" || answer === "<"){
        //     if(str>=10){
        //         console.clear()
        //         str-=10
        //         stp-=10
        //     }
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
    return cardItem;
}

export {menuSelection,userAnswer}