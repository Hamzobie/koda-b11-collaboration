import {createInterface} from "node:readline";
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

export const menuSelection= async(showMenu,data)=>{
    let show = true

    while(show){
        showMenu
        console.log(`[Info: Menampilkan ${str + 1}-${Math.min(stp, data.item.length)} dari ${data.item.length} item]`);
            let answer = (await userAnswer("Pilih menu pilihan anda : ")).trim().toLowerCase()
    
            if(answer == "keluar"){
                open = false
            }else if(answer=== "next" || answer === ">"){
                if(stp<data.item.length){
                    console.clear()
                    str += 10
                    stp += 10
                }
            }else if(answer === "prev" || answer === "<"){
                if(str>=10){
                    console.clear()
                    str-=10
                    stp-=10
                }
            }else{
                const itemSelect = data.item[Number(answer)-1]
                if(itemSelect){
                    const quan = parseInt(await userAnswer("Masukan jumlah item : "))
                    if(quan>0){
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
}