

let text = "Welcome to Indian Railway Reservation 🚆"; 
let index = 0;
let speed = 100; 

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  }
}
typeEffect();

var show = document.getElementById("show");
show.style.margin="10px"

var outer = document.createElement("div");
show.append(outer)
// outer.style.display = "flex";
// outer.style.justifyContent="space-evenly"
// outer.style.width = "100%"
outer.classList.add("outer-space");

var form = document.createElement("div");
form.style.margin = "15px";
form.classList.add("form-space")
form.style.padding = "15px";
form.style.display="flex"
form.style.flexDirection="column"
form.style.justifyContent="space-between"
form.style.border="2px solid"
form.style.boxShadow="0px 0px 10px blue"
form.style.borderRadius="8px"
form.style.width = "22%";
form.innerHTML =
    `
    <div class="content">
<h3 style="text-align:center; margin:10px;color:white;font-size:22px;border:2px solid blue;background-color:blue;border-radius:5px;">Quick Filters</h3>
<label><input type="checkbox" class="filter-checkbox" value="AC"> AC </label><br>
<label><input type="checkbox" class="filter-checkbox" value="Available"> Available </label><br>
<label><input type="checkbox" class="filter-checkbox" value="Departure after 6 PM"> Departure after 6 PM </label><br>
<label><input type="checkbox" class="filter-checkbox" value="Arrival before 12 PM"> Arrival before 12 PM </label><br>
<label><input type="checkbox" class="filter-checkbox" value="Trains on Weekends"> Trains on Weekends </label><br>
<label><input type="checkbox" class="filter-checkbox" value="Trains on Weekdays"> Trains on Weekdays </label><br>
</div>
`

var input = form.querySelectorAll("input");
input.forEach((p) => {
    p.style.padding = "5px";
    p.style.margin = "15px";
});

let today=new Date();
let tommorrow=new Date();
tommorrow.setDate(today.getDate()+1);
console.log(tommorrow)
console.log(today)

function formatdate(date){
    let d=date.getDate().toString().padStart(2,"0");
    let m=date.getMonth().toString().padStart(2,"0")
    let y=date.getFullYear();
    return `${d}-${m}-${y}`
}

let tdate=formatdate(tommorrow)

let ddate=formatdate(today)
var list = [
    {
        id: 12671,
        name: "Kovai Sf Express",
        from: "Chennai Central",
        to: "Coimbatore",
        departure: ddate,
        arrival: ddate,
        cancel:"free",
        dtime: "03.00 PM",
        atime: "10:40 PM",
        dplace: "Coimbatore",
        aplace: "Chennai",
           tstatus: {
      currentStation: "Katpadi Junction",
      delay: "15 mins Late",
      NextStation:"Erode Junction",
      lastUpdated: "2:45 PM"
    },
        classes: {
            sleeper: { fare: 300, seatsAvailable: 90, Status:"Available",cancellation:"Free" },
            ac3: { fare: 850, seatsAvailable: 60, Status:"Available",cancellation:"50% refund" },
            ac2: { fare: 1250, seatsAvailable: 0, Status:"Not Available" ,cancellation:"30% refund"},
            ac1: { fare: 2100, seatsAvailable: 20, Status:"Available",cancellation:"20% refund" }
        },
        quota: ["General", "Tatkal", "Ladies", "Senior Citizen"],
        runningDays: ["M", "T", "W", "T", "F", "S"],
    },
    {
        id: 22698,
        name: "Allp Dn Express",
        from: "Salem",
        to: "Thirupattur",
        departure: ddate,
        arrival: tdate,
        dtime: "03:00 PM",
        cancel:"cost",
        atime: "05:00 PM",
        dplace: "Salem",
        aplace: "Thirupattur",
          tstatus: {
      currentStation: "Dharmapuri",
      delay: "On Time",
      NextStation:"Katpadi Junction",
      lastUpdated: "3:10 PM"
    },
        classes: {
            sleeper: { fare: 100, seatsAvailable: 90, Status:"Available" ,cancellation:"free"},
            ac3: { fare: 850, seatsAvailable: 60, Status:"Available",cancellation:"50% refund" },
            ac2: { fare: 1250, seatsAvailable: 40, Status:"Available",cancellation:"30% refund" },
            ac1: { fare: 2100, seatsAvailable: 20, Status:"Not Available" ,cancellation:"20% refund"}
        },
        quota: ["General", "Tatkal", "Ladies", "Senior Citizen"],
        runningDays: ["M", "T", "W", "T", "F", "S"],
    },
    {
        id: 22679,
        name: "Mas Ubl Sf Express",
        from: "Chennai",
        to: "Bangalore",
        departure: ddate,
        cancel:"free",
        arrival: tdate,
        dtime: "09:15 PM",
        atime: "06:00 AM",
        dplace: "Coimbatore",
        aplace: "Chennai",
          tstatus: {
      currentStation: "Central Station",
      delay: "On Time",
      NextStation:"Baiyyappanahali Junction",
      lastUpdated: "10:10 PM"
    },
        
        classes: {
            sleeper: { fare: 300, seatsAvailable: 90, Status:"Available",cancellation:"Free" },
            ac3: { fare: 850, seatsAvailable: 60, Status:"Not Available",cancellation:"50% refund" },
            ac2: { fare: 1250, seatsAvailable: 40, Status:"Not Available" ,cancellation:"30% refund"},
            ac1: { fare: 2100, seatsAvailable: 20, Status:"Available",cancellation:"20% refund" }
        },
        quota: ["General", "Tatkal", "Ladies", "Senior Citizen"],
        runningDays: ["M", "T", "W", "T", "F", "S"],
    },
    {
        id: 34521,
        name: "Mysuru Express",
        from: "Chennai",
        to: "Bangalore",
        departure: ddate,
        cancel:"free",
        arrival: tdate,
        dtime: "03.00 AM",
        atime: "07:00 PM",
        dplace: "Thirupattur",
        aplace: "Bangalore",
          tstatus: {
      currentStation: "MGR Station",
      delay: "On Time",
        NextStation:"Baiyyappanahali Junction",
      lastUpdated: "3:10 PM"
    },
        classes: {
            sleeper: { fare: 350, seatsAvailable: 90, Status:"Available" ,cancellation:"Free"},
            ac3: { fare: 850, seatsAvailable: 60, Status:"Not Available" ,cancellation:"50% refund"},
            ac2: { fare: 1250, seatsAvailable: 40, Status:"Not Available",cancellation:"30% refund" },
            ac1: { fare: 2100, seatsAvailable: 20, Status:"Available" ,cancellation:"20% refund"}
        },
        quota: ["General", "Tatkal", "Ladies", "Senior Citizen"],
        runningDays: ["M", "T", "W", "T", "F"],
    },
    {
        id: 56420,
        name: "Sabari Express",
        from: "Thirupattur",
        to: "Tirupati",
        departure: ddate,
        cancel:"free",
        arrival:tdate,
        dtime: "03.00 AM",
        atime: "07:00 PM",
        dplace: "Thirupattur",
        aplace: "Bangalore",
          tstatus: {
      currentStation: "Tirutani",
      delay: "12 mins",
        NextStation:"Ranchi Junction",
      lastUpdated: "5:10 PM"
    },
        classes: {
            sleeper: { fare: 200, seatsAvailable: 90, Status:"Available" ,cancellation:"Free"},
            ac3: { fare: 850, seatsAvailable: 60, Status:"Not Available",cancellation:"50% refund" },
            ac2: { fare: 1250, seatsAvailable: 40, Status:"Not Available" ,cancellation:"30% refund"},
            ac1: { fare: 2100, seatsAvailable: 20, Status:"Available",cancellation:"20% refund" }
        },
        quota: ["General", "Tatkal", "Ladies", "Senior Citizen"],
        runningDays: ["M", "T", "W", "T", "F"],
    }
]



var listshow = document.createElement("div");
outer.append(form, listshow);

function renderList(arr) {
    listshow.innerHTML = "";
    arr.forEach((item) => {
        listshow.innerHTML += `
        <div class="totalrow">
            <div class="firstrow">
                <div class="train"><h3>${item.name}</h3><p>${item.id}</p></div>
                <div class="dept"><h4>${item.departure}</h4><h4>${item.dtime}</h4></div>
                <h3>➡️</h3>
                <div class="dept"><h4>${item.arrival}</h4><h4>${item.atime}</h4></div>
            </div>
            <div class="secondrow">
                <h2>${item.dplace} ➡️ ${item.aplace}</h2>
                <h3>Running Days:${item.runningDays}</h3>
            </div>
                   <div class="thirdrow">
                       <div class="box">
                             <font>Sleeper</font>
                             <small>Ticket Fare:${item.classes.sleeper.fare}</small>                             
                             <small>Seats :${item.classes.sleeper.seatsAvailable}</small>   
                             <small class="status">Status :${item.classes.sleeper.Status}</small>   
                             <button class="btn" id="pnr">Book Now</button>
                             </div>
                                <div class="box">
                             <font>AC3</font>
                             <small>Ticket Fare:${item.classes.ac3.fare}</small>                             
                             <small>Seats :${item.classes.ac3.seatsAvailable}</small>  
                                         <small class="status">Status :${item.classes.ac3.Status}</small>  
                              <button class="btn" id="pnr">Book Now</button>
                             </div>
                                <div class="box">
                             <font>AC2</font>
                             <small>Ticket Fare:${item.classes.ac2.fare}</small>                             
                             <small>Seats :${item.classes.ac2.seatsAvailable}</small>   
                                         <small class="status">Status :${item.classes.ac2.Status}</small> 
                              <button class="btn" id="pnr">Book Now</button>
                             </div>
                                <div class="box">
                             <font>AC1</font>
                             <small>Ticket Fare:${item.classes.ac1.fare}</small>                             
                             <small>Seats :${item.classes.ac1.seatsAvailable}</small>  
                                         <small class="status">Status :${item.classes.ac1.Status}</small>  
                              <button class="btn" id="pnr">Book Now</button>
                             </div>
        </div>`;
    });

    var pnr=document.querySelectorAll(".btn");
    pnr.forEach((p)=>{
        p.addEventListener("click",(e)=>{
            const box=e.target.closest(".box");
            console.log(box)

            const font=box.querySelector(".status").innerText;

           if(font.toLowerCase().includes("available")){
            console.log("available")
           }

            const totalrow=e.target.closest(".totalrow");
            const id=totalrow.querySelector(".train p").innerText;

            const check=list.find((p)=>p.id==id);
            localStorage.setItem("status",JSON.stringify(font))
            localStorage.setItem("data",JSON.stringify(check))

            window.location.href="BookNow.html"
        })
    })




    var btn=listshow.querySelectorAll(".btn");
    btn.forEach((p)=>{
        p.style.background="blue"
        p.style.color="white"
        p.style.padding="10px"
        p.style.border="none"
    });

    var font=listshow.querySelectorAll("font");
    font.forEach((p)=>{
        p.style.margin="5px"
        p.style.borderBottom="1px solid grey"
        p.style.padding="4px"
        p.style.fontWeight="600"
    });

    var box=listshow.querySelectorAll(".box");
    box.forEach((p)=>{
        p.style.padding="10px"
        p.style.width="20%";
        p.style.flexDirection="column"
        p.style.height="95%"
        p.style.display="flex"
        p.style.borderRadius="10px"
        p.style.background="white"
        p.style.boxShadow="0px 0px 15px  #468FEA"
    });

    var Status = listshow.querySelectorAll("small");
    Status.forEach((p) => {
        const box = p.closest(".box");
        const fontEl = box ? box.querySelector("font") : null;
        const txt = p.innerText.trim().toLowerCase();

        if (txt.includes("not available")) {
            p.style.color = "red";
            if (fontEl) {
                fontEl.style.background = "red";
                fontEl.style.color = "white";
            }
        } else if (txt.includes("available")) {
            p.style.color = "green";
            if (fontEl) {
                fontEl.style.background = "green";
                fontEl.style.color = "white";
            }
        }
    });

    var h4=listshow.querySelectorAll("h4");
    h4.forEach((p)=>{
        p.style.margin="8px"
        p.style.fontSize="15px"
        p.style.fontWeight="500"
    });

    var h3=listshow.querySelectorAll("h3");
    h3.forEach((p)=>{
        p.style.margin="5px"
    });

    var ptag=listshow.querySelectorAll("p");
    ptag.forEach((p)=>{
        p.style.margin="3px"
    });

    var small=listshow.querySelectorAll("small");
    small.forEach((p)=>{
        p.style.margin="5px"
        p.style.fontSize="14px"
    });

    var total = listshow.querySelectorAll(".totalrow");
    total.forEach((p) => {
        p.style.padding="20px"
        p.style.display="flex";
        p.style.background = "#d8e2dc"
        p.style.borderRadius = "20px"
        p.style.alignItems="center"
        p.style.flexDirection="column";
        listshow.style.width = "70%";
        p.style.margin = "25px"
        p.style.justifyContent="space-evenly"
    });

    var first = listshow.querySelectorAll(".firstrow");
    first.forEach((p) => {
        p.style.display = "flex";
        p.style.alignItems = "center";
        p.style.justifyContent = "space-evenly"
        p.style.borderRadius = "10px";
        p.style.background = "#f8f7ff"
        p.style.color="black"
        p.style.boxShadow="0px 0px 6px blue"
        p.style.height="20%"
        p.style.width="80%"
    });

    var two = listshow.querySelectorAll(".secondrow");
    two.forEach((p) => {
        p.style.color="#1b2cc1"
        p.style.display = "flex";
        p.style.alignItems = "center";
        p.style.flexDirection="column"
        p.style.margin = "10px"
        p.style.justifyContent = "space-evenly"
    });

    var three = listshow.querySelectorAll(".thirdrow");
    three.forEach((p) => {
        p.style.alignItems = "center";
        p.style.justifyContent = "space-evenly"
        p.style.display = "flex";
        p.style.margin = "10px"
        p.style.flexWrap = "wrap"
    });

    listshow.style.overflowY="scroll"
    listshow.style.height="500px"
    listshow.classList.add("list-show")
}

function applyFilter() {
    const selected = [...document.querySelectorAll(".filter-checkbox:checked")].map((p)=>p.value)
   constvalues= selected.forEach((p)=>{
        console.log(p.value)
    })

    const filtered = list.filter(train => {
        for (let f of selected) {
            if (f === "AC") {
                if (!(train.classes.ac1.seatsAvailable > 0 || 
                      train.classes.ac2.seatsAvailable > 0 || 
                      train.classes.ac3.seatsAvailable > 0)) {
                    return false;
                }
            }

            if (f === "Available") {
                if (!Object.values(train.classes).some(c => c.Status.toLowerCase().includes("available"))) {
                    return false;
                }
            }

            if (f === "Departure after 6 PM") {
                let hour = parseInt(train.dtime.split(":")[0]);
                if (train.dtime.toLowerCase().includes("pm") && hour !== 12) hour += 12;
                if (hour < 18) return false;
            }

            if (f === "Arrival before 12 PM") {
                let hour = parseInt(train.atime.split(":")[0]);
                if (train.atime.toLowerCase().includes("pm") && hour !== 12) hour += 12;
                if (hour >= 12) return false;
            }

            if(f=== "Trains on Weekends"){
                if(!train.runningDays.includes("S")){
                    return false
                }
            }

            if(f=== "Trains on Weekdays"){
                if(train.runningDays.includes("S")){
                    return false
                }
            }

        }
        return true;
    });

    renderList(filtered);
}

document.querySelectorAll(".filter-checkbox").forEach(cb => {
    cb.addEventListener("change", applyFilter);
});

// localStorage.setItem("trains",JSON.stringify(list))
localStorage.setItem("trains",JSON.stringify(list))
renderList(list)