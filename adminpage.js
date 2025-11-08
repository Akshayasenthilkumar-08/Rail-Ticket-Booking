  const gets=JSON.parse(localStorage.getItem("trains"));
        console.log(gets)

var container = document.getElementById("container");
        container.style.width="80%"
        container.style.marginLeft="10%"
        container.style.boxShadow="0px 0px 15px black"
        container.style.backgroundColor="white"
        container.style.padding="10px"

       
        var form = document.createElement("div")
        form.innerHTML = `
        <div class="overall">
    <h1>Railway Admin Page</h1>
    <div class="inputs">
    <input type="number" placeholder="Enter the Train Id">
    <input type="text" placeholder="Enter the Train name">
    <input type="text" placeholder="Enter the Destination">
    <input type="text" placeholder="Enter the Departure">
    <input type="number" placeholder="Enter the Fare">
    </div>
    <div class="btn">
     <button>Add</button>
     </div>
    </div>
    `

  


       
        let trainsFromStorage = JSON.parse(localStorage.getItem("trains")) || [];
console.log("Trains:", trainsFromStorage);

const show=document.createElement("div")

show.innerHTML=`
<table border="2px">
<tr>
<th>ID</th>
<th>Name</th>
<th>Departure</th>
<th>Arrival</th>
<th>Fare</th>
<th>Delete</th>
</tr>
</table>`

gets.forEach((p)=>{
    show.querySelector("table").innerHTML+=
    `
    <td>${p.id}</td>
    <td>${p.name}</td>
    <td>${p.from}</td>
    <td>${p.to}</td>
    <td>${p.classes.sleeper.fare}</td>
    <td>
      <button>Delete</button>
    </td>
  
    
    `
})


 container.append(form,show)

      