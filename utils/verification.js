const verifyUserInput = {
  menuItem : (input, menuLimit)=>{
    const inputCode = Number(input)
    if (input === "") {
      return false
    } else if (typeof inputCode !== "number") {
      return false
    } else if(inputCode <= 0 || inputCode > menuLimit) {
      return false
    } else {
      return true
    }
  },
  quantiy : (input)=>{
    const inputCode = Number(input)
    if (input === "") {
      return false
    } else if (typeof inputCode !== "number") {
      return false
    } else if(inputCode <= 0) {
      return false
    } else {
      return input
    }
  },
};

export default verifyUserInput;
