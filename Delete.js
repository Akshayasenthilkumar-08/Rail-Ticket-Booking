    var submit=document.getElementById("submit");

    var fname=document.getElementById("name").value;
    var email=document.getElementById("email").value;
   
var btn1=document.getElementById("btn1");
 var num=Math.floor(Math.random()*90000)
btn1.addEventListener("click",(e)=>{
     e.preventDefault();

      var otp1=document.getElementById("otp1").value;
     if(!otp1){
        alert("Enter the Mobile Number")
     }
     else if(otp1.length!==10){
        alert("enter 10 numbers")
     }
     else{
        alert("Your OTP number is:" + num)
     }
})

var btn2=document.getElementById("btn2");
btn2.addEventListener("click",(e)=>{
    e.preventDefault();
    var otp2=document.getElementById("otp2").value;
    console.log(otp2);
    
    if(num==otp2){
        alert("OTP verified")
    }
    else{
        alert("Enter the Correct OTP")
    }
})
    submit.addEventListener("click",(e)=>{
       e.preventDefault();
       if(!fname && !email){
        alert("enter all the details")
        console.log("i")
       }
    })