function liveScreen(e) {
  document.getElementById("result").value += e.target.value;
}

function clearScreen(){

    result.value="";
}


// function findresult(){
//     exp=result.value
//     res=eval(exp)
//     result.value=res
// }

function findresult() {
  const result = document.getElementById("result");
  result.value = eval(result.value);
}