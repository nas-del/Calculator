//calculator program

const display = document.getElementById('display');

function appendToDisplay(value){
     display.value += value;
}

function clearDisplay(){
     display.value= '';
}

function calculate(){
   /*  display.value= eval(display.value);
   but not recommended to be used.
   */
  try{
    display.value = eval(display.value)
  }
  catch(Error){
    display.value= 'Error';
  }
   }