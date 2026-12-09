const verifyUserInput = {
  menuItem: (input, menuLimit) => {
    const inputCode = Number(input);
    if (inputCode === "") {
      return false;
    } else if (inputCode === "") {
      return false;
    } else if (inputCode <= 0 || inputCode > menuLimit) {
      return false;
    } else {
      return inputCode;
    }
  },
  quantiy: (input) => {
    const inputCode = Number(input);
    if (input=== "") {
      return false;
    } else if (typeof inputCode !== "number") {
      return false;
    } else if (inputCode <= 0) {
      return false;
    } else {
      return true;
    }
  },

  out : (input)=>{
    if(input.trim().toLowerCase() === "keluar"){
      return false;
    }else{
      return true;
    }
  }
  
};

export default verifyUserInput;
