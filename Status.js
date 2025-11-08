    var show = document.getElementById("show");

const get=JSON.parse(localStorage.getItem("trains"));
console.log(get)

const names = get.map((p) => p.name);
console.log(names);

var para1 = document.getElementById("para1");
const element = document.createElement("div");
element.innerHTML = `
  <div class="overall">
    <input type="search" placeholder="search train" id="input">
    <button type="button" id="btn">Search</button>
  </div>`;
para1.append(element);

var btn = document.getElementById("btn");
btn.addEventListener("click", (e) => {
  e.preventDefault();
  var input = document.getElementById("input").value.trim().toLowerCase();
  console.log(input);

  const found = get.find((p) => p.name.toLowerCase().includes(input));
  console.log(found);

  if (found) {
    show.innerHTML = `
      <div class="view">
        <h2>${found.name}</h2>
        <p><font>Current Station:</font> ${found.tstatus.currentStation}</p>
        <p><font>Delay:</font> ${found.tstatus.delay}</p>
        <p><font> NextStation:</font> ${found.tstatus.NextStation}</p>
        <p><font>Arrival Time:</font> ${found.tstatus.lastUpdated}</p>
      </div>
    `;
  } else {
    show.innerHTML = `<p style="color:red;text-align:center;margin:30px;">Train not found!</p>`;
  }
});

const logo=document.querySelector(".train");
const para=document.getElementById("para");

var content=document.createElement("div");
content.innerHTML=`<div id="firstcontainer">
   <ul>
   <div class="btn">
    <li><a href="About.html">About us</a></li>
    <button id="btn-close">❌</button></div>
     <li><a href="status.html">Check Train Status</a></li>
     <li><a href="Contact.html">Contact us</a></li>
     <li><a href="Delete.html">Account Deletion</a></li>
   </ul>
</div>`

para.append(content)
content.style.position="fixed"
content.style.left="-200px"
content.style.top="110px"
content.style.transition = "left 0.8s ease";

logo.addEventListener("click",()=>{
  content.style.left="20px" 
})

const close=document.getElementById("btn-close");
close.addEventListener("click",()=>{
  content.style.left="-200px"
})

var anime=document.querySelector(".anime");
anime.style.background="blue"

var link=document.querySelectorAll(".navitems a");
link.forEach((p)=>{
  p.addEventListener("mouseenter",()=>{
    anime.style.width=p.offsetWidth+"px";
    anime.style.transition="0.5s"
    anime.style.left=p.offsetLeft+"px";
  })
})

const sidebar = document.getElementById("sidebar")
const xmark = document.getElementById("xmark")
const menu=document.getElementById("menu-btn")
menu.addEventListener("click" , ()=>{
sidebar.classList.toggle("active")
})
xmark.addEventListener("click" , ()=>{
  sidebar.classList.remove("active")
})