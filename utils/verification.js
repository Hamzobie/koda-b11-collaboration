

const verifyUserInput = {
  menu :(input, category, cart, history)=>{
    switch (input) {
      case "1":
        console.clear()
        category
        break;
      case "2":
        console.clear()
        cart
        break;
      case "3":
        console.clear()
        history
        break;
      case "4":
        console.clear()
        return false
        break;
      default:
        break;
    }
  },
  menuItem : (input, menuLimit)=>{
    const inputCode = Number(input.trim())
    if (input.trim() === "") {
      return false
    } else if (typeof inputCode !== "number" || inputCode.isNaN()) {
      return false
    } else if(inputCode <= 0 || inputCode > menuLimit) {
      return false
    } else {
      return inputCode
    }
  },
  quantiy : (input)=>{
    const inputCode = Number(input.trim())
    if (input.trim() === "") {
      return false
    } else if (typeof inputCode !== "number" || inputCode.isNaN()) {
      return false
    } else if(inputCode <= 0) {
      return false
    } else {
      return inputCode
    }
  }

}

export default verifyUserInput