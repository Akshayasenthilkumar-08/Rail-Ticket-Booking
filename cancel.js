let trainsFromStorage = JSON.parse(localStorage.getItem("trains")) || [];
console.log("Trains:", trainsFromStorage);


var btn=document.getElementById("btn")


btn.addEventListener("click",(e)=>{
       var input=document.getElementById("input").value;
       var i=Number(input)
       console.log(i)
       var last=document.getElementById("last")
       last.innerHTML=""
   var found=trainsFromStorage.find((p)=>p.id===i);
   console.log(found)
   if(found){
      last.innerHTML=`
      <div class="overall">
      <div class="details">
        <h3>${found.id}</h3>
        <h3>${found.name}</h3>
        <h3>${found.from} ➡️ ${found.to}</h3>
        <h3>Cancellation:Free</h3>
        <button id="cancel-btn">Cancel the journey</button>
      </div>
      <div class="image">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShRzymM-2u9LRTtUO0SE_Y0u8qt1OojBkXSA&s"

      </div>
      </div>
      `
   }
   else{
      alert("no")
   }

   var cancel=last.querySelector("#cancel-btn");
cancel.style.color="red";

cancel.addEventListener("click",()=>{
   let confirmcancel=confirm("are you sure!!");
     
   if(confirmcancel){
      var update=trainsFromStorage.filter((p)=>p.id!==i)
      console.log(update)
      // localStorage.setItem("trains", JSON.stringify(update));

      last.innerHTML=`<div class="box">
             <h2>Ticket Cancelled Successfully!!</h2>
             <p>Refund will be updated within 24 hrs</p>

      </div>
      `
   }

})
})
console.log(trainsFromStorage);
