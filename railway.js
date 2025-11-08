var lbtn=document.getElementById("lbtn");
lbtn.addEventListener("click",()=>{
  window.location.href="button.html"
})


var support=document.getElementById("support")
support.addEventListener("click",()=>{
  window.location.href="fpwd.html"
})

var form=document.getElementById("form");
form.style.color="white";
form.style.fontSize="19px";
form.style.display="flex";
form.style.flexDirection="column";
form.style.alignItems="center";
form.style.justifyContent="center";
form.style.fontWeight="bold";
form.style.borderRadius="15px";
form.addEventListener("mouseover",()=>{
  form.style.boxShadow="1px 0px 15px blue"
})
form.addEventListener("mouseleave",()=>{
  form.style.boxShadow="0px 0px 15px black"
})

var input=document.querySelectorAll(".input");
input.forEach(function(d){
     d.style.background="white";
});

input.forEach(function(f){
     f.addEventListener("focus",()=>{
      f.style.background="lightblue";
      f.style.border="2px solid red"
     })
     f.addEventListener("blur",()=>{
      f.style.background="white";
     })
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

var find=document.getElementById("find");
find.addEventListener("click",(e)=>{
  e.preventDefault();
  var from=document.getElementById("from").value;
  var to=document.getElementById("to").value;
  var time=document.getElementById("time").value;
  var date=document.getElementById("date").value;

  localStorage.setItem("element1",JSON.stringify(from))
  localStorage.setItem("element2",JSON.stringify(to))
  localStorage.setItem("element3",JSON.stringify(time))
  localStorage.setItem("element4",JSON.stringify(date))

  if(!from || !to || !time || !date){
    alert("please enter all the details")
  }
  else{
    window.location.href="second.html"
  }
})


var btns=document.querySelectorAll("#btn")
btns.forEach((p)=>{
  p.addEventListener("click",()=>{
    window.location.href="BookNow.html"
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











