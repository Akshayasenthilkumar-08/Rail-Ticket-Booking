
var sign=document.getElementById("sign");
sign.addEventListener("click",()=>{
    var user1=document.getElementById("user1").value;
var pass1=document.getElementById("pass1").value;
var pass2=document.getElementById("pass2").value;
var mail=document.getElementById("mail").value;

if(
    !user1 && !pass1 && !pass2 && !mail){
    alert("enter all the values");
}
else if(pass1!=pass2){
  alert("Password and repeated password should be same");
}
else{
  alert("signed in successfully");
}

localStorage.setItem("user1",JSON.stringify(user1))
localStorage.setItem("pass1",JSON.stringify(pass1))
})


var fp=document.getElementById("fp");
fp.addEventListener("click",()=>{
    window.location.href="fpwd.html"
})

var btn=document.getElementById("btn");
btn.addEventListener("click",()=>{

    var storeduser=JSON.parse(localStorage.getItem("user1"))
    var storedpwd=JSON.parse(localStorage.getItem("pass1"))

    var user=document.getElementById("user").value;
    var pass=document.getElementById("pass").value;

    if(!user && !pass){
        alert("enter the username and password")
    }

    if(user==storeduser && pass==storedpwd){
        window.location.href="railway.html"
    }
})
