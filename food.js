var pnr=document.getElementById("pnr").value;
var btn=document.getElementById("btn");

let trainsFromStorage = JSON.parse(localStorage.getItem("trains")) || [];
console.log("Trains:", trainsFromStorage);



btn.addEventListener("click",()=>{
    var regex=/^\d{5}$/
    var pnr=document.getElementById("pnr").value.trim();
      var num=trainsFromStorage.filter((p)=>p.id===Number(pnr))
      console.log(num)
    if(!regex.test(pnr)){
        alert("Enter exactly 5 digits")
    }
    else if(!pnr){
        alert("enter the train PNR number or Train name")
    }
    else if(num.length===0){
     alert("enter the valid pnr number")
    }
    else{
        
localStorage.setItem("number",JSON.stringify(pnr))

        window.location.href="new.html"
    }
})

// localStorage.setItem("number",JSON.stringify(pnr))
// console.log(localStorage.getItem("number"))