const selected = JSON.parse(localStorage.getItem("data"));
console.log(selected);


const value = JSON.parse(localStorage.getItem("status"));
console.log(value);

if (value && value.toLowerCase().includes("not available")) {
  alert("❌ No seats Available");
}

var container = document.getElementById("container");
container.style.display = "flex";
container.style.alignItems = "center";
container.style.justifyContent = "space-evenly";

var newdiv = document.createElement("div");
var form = document.createElement("div");

form.innerHTML = `
  <h1>Ticket Booking</h1>
  <div class="overall">
    <label>Name:</label><input type="text">
    <label>Number:</label><input type="number">
    <label>Email:</label><input type="e-mail">
    <label>Gender:</label>
    <select>
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
    </select>
    <label>Enter the number of Passengers:</label><input type="number">

    <select id="fair">
      <option value="">Select Class</option>
      <option value="General">General Class</option>
      <option value="First Class">First Class</option>
      <option value="3A">3A</option>
      <option value="2A">2A</option>
      <option value="1A">1A</option>
    </select>

    <select id="methods">
      <option value="">Select Payment Method</option>
      <option value="Apple Pay">Apple Pay</option>
      <option value="GPay">GPay</option>
      <option value="PhonePe">PhonePe</option>
    </select>

    <button id="openSeat" type="button">🎟️ Select Seat</button>
    <button onclick="pay(event)" type="button">Pay Now</button>
        <button id="download">Download</button>
     <p id="chosenSeat"></p>
    <p id="status"></p>
  </div>
`;


form.style.border = "2px solid";
form.style.margin = "15px";
form.style.width = "43%";
form.style.borderRadius = "5px";
form.style.transition = "0.5s";
form.classList.add("forms")

form.addEventListener("mouseover", () => {
  form.style.boxShadow = "0px 0px 15px black";
});

newdiv.innerHTML = `
  <div class="row">
    <h1>Train Details</h1>
    <h3>Train name: ${selected.name}</h3>
    <h3>Train ID: ${selected.id}</h3>
    <h3>Departure Station: ${selected.from}</h3>
    <h3>Arrival Station: ${selected.to}</h3>
    <h3>Departure Date: ${selected.departure}</h3>
    <h3>Arrival Date: ${selected.arrival}</h3>
    <h3>Cancellation: ${selected.cancel}</h3>
    <h3>Departure Time: ${selected.dtime}</h3>
    <h3>Arrival Time: ${selected.atime}</h3>
  </div>
`;
newdiv.style.width = "43%";
newdiv.classList.add("newdiv")
container.append(form, newdiv);

const statusDisplay = document.createElement("h3");
statusDisplay.innerText = "Seat Status: " + value;
statusDisplay.style.color = value && value.toLowerCase().includes("available") ? "green" : "red";
statusDisplay.style.textAlign = "center";
statusDisplay.style.fontSize = "22px";
statusDisplay.style.marginTop = "20px";
statusDisplay.style.marginBottom = "20px";
document.body.prepend(statusDisplay);


function pay(e) {
  e.preventDefault();
  const p = document.getElementById("status");
  const methods = document.getElementById("methods").value;
  const fair = document.getElementById("fair").value;

  const fares = {
    "General": 450,
    "First Class": 700,
    "3A": 1250,
    "2A": 1650,
    "1A": 2100
  };

   const amount=fares[fair]
  console.log(amount)

 

if(!fair && !methods){
    return alert("please all the required details")
}


  alert(`Your Ticket Amount is ₹${fares[fair]}.`);
 
  setTimeout(() => { p.innerHTML = "Initializing " + methods + " for Ticket Booking"; }, 600);
  setTimeout(() => { p.innerHTML = "💳 Connecting to " + methods + " server"; }, 1200);
  setTimeout(() => { p.innerHTML = "🔐 Verifying " + methods + " for Transaction"; }, 2500);
  setTimeout(() => {
    p.innerText = "✅ Payment Successful via " + methods + "!";
    alert(`Your Railway Ticket has been booked successfully 🎟️\nPayment Mode: ${methods}`);
  }, 4000);
}

const popup = document.createElement("div");
popup.className = "popup";
popup.innerHTML = `
  <div class="popup-content">
    <span id="closePopup">&times;</span>
    <h2>Select Your Seat</h2>
    <div id="seats"></div>
    <button id="confirmSeat">Confirm Seat</button>
  </div>
`;
popup.style.display = "none"; 
document.body.appendChild(popup);

const style = document.createElement("style");
style.innerHTML = `
.popup {
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.6);
  display: none; 
  align-items: center;
  justify-content: center;
}
.popup-content {
  background-color: white;
  padding: 25px;
  border-radius: 15px;
  width: 50%;
  text-align: center;
  box-shadow: 0 0 15px black;
  position: relative;
  animation: fadeIn 0.4s ease;
}
#closePopup {
  position: absolute;
  right: 15px;
  top: 10px;
  font-size: 25px;
  cursor: pointer;
  color: red;
}
#seats {
  display: grid;
  grid-template-columns: repeat(5, 60px);
  gap: 12px;
  justify-content: center;
  margin-top: 25px;
}
.seat {
  border: 1px solid black;
  padding: 10px;
  cursor: pointer;
  border-radius: 5px;
  background-color: white;
  transition: 0.3s;
  font-weight: bold;
}
.seat:hover { background-color: lightgreen; }
.seat.selected { background-color: green; color: white; }
.seat.unavailable {
  background-color: gray;
  color: white;
  cursor: not-allowed;
  opacity: 0.6;
}
#confirmSeat {
  margin-top: 20px;
  padding: 10px 20px;
  border: none;
  background-color: dodgerblue;
  color: white;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;
}
#confirmSeat:hover { background-color: royalblue; }
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
`;
document.head.appendChild(style);

const openSeat = document.getElementById("openSeat");
const closePopup = popup.querySelector("#closePopup");
const confirmSeat = popup.querySelector("#confirmSeat");
const chosenSeatDisplay = document.getElementById("chosenSeat");

openSeat.addEventListener("click", () => {
  const name = document.querySelector('input[type="text"]').value.trim();
  const number = document.querySelector('input[type="number"]').value.trim();
  const email = document.querySelector('input[type="e-mail"]').value.trim();
  const gender = document.querySelector('select').value;
  const fair = document.getElementById("fair").value;
  const methods = document.getElementById("methods").value;

  if (!name || !number || !email || !gender || !fair || !methods) {
    alert("⚠️ Please fill all the required details before selecting a seat!");
    return; 
  }



  popup.style.display = "flex";
  createSeats();

});



closePopup.addEventListener("click", () => popup.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

function createSeats() {
  const seatContainer = document.getElementById("seats");
  seatContainer.innerHTML = "";
  const unavailableSeats = [5, 9, 13, 17];

  for (let i = 1; i <= 20; i++) {
    const seat = document.createElement("div");
    seat.className = "seat";
    seat.innerText = i;

    if (unavailableSeats.includes(i)) {
      seat.classList.add("unavailable");
      seat.addEventListener("click", () => alert("❌ Seat " + i + " is already booked!"));
    } else {
      seat.addEventListener("click", () => {
        document.querySelectorAll(".seat").forEach(s => s.classList.remove("selected"));
        seat.classList.add("selected");
        localStorage.setItem("seatNumber", i);
      });
    }
    seatContainer.appendChild(seat);
  }
}

confirmSeat.addEventListener("click", () => {
  const selectedSeat = localStorage.getItem("seatNumber");
    const fair = document.getElementById("fair").value;
  const methods = document.getElementById("methods").value;
  if (!selectedSeat) {
    return alert("Please select a seat!");}
else if(!fair && !methods){
    return alert("enter all the required details")
}
else{
chosenSeatDisplay.innerText = "Selected Seat: " + selectedSeat;
  popup.style.display = "none";
  alert("✅ Your selected seat number: " + selectedSeat);
}
  
});

var dbtn = document.getElementById("download");
dbtn.addEventListener("click",()=>{

    const name = document.querySelector('input[type="text"]').value.trim();
  const number = document.querySelector('input[type="number"]').value.trim();
  const email = document.querySelector('input[type="e-mail"]').value.trim();
  const gender = document.querySelector('select').value;
  const fair = document.getElementById("fair").value;
  const methods = document.getElementById("methods").value;
  
 const fares = {
    "General": 450,
    "First Class": 700,
    "3A": 1250,
    "2A": 1650,
    "1A": 2100
  };

   const amount=fares[fair]

  
  // const class=document.querySelector
  if (!name || !number || !email || !gender || !fair || !methods) {
    alert("⚠️ Please fill all the required details before selecting a seat!");
    return; 
  }
  else{
    localStorage.setItem("gettrain",JSON.stringify(selected))
    localStorage.setItem("user",JSON.stringify({name,number,email,gender,fair,methods,amount}))

    console.log(JSON.parse(localStorage.getItem("user")))

    window.location.href="pdf.html"
  
    
  }


})
