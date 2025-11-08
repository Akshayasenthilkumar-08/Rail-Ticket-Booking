
    var list=[
      {id:1,category:"breakfast",fname:"Poori",famount:"50rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuCv6T-U13kAfz1DdU0xiMIm6hRM3y73a4FQ&s",type:"Vegeterian",region:"South-Indian"},
      {id:2,category:"breakfast",fname:"idly",famount:"30rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw7dnCMThoQEYaxUkpdW3UVZdKkIB3wCINcQ&s",type:"Vegeterian",region:"South-Indian"},
      {id:3,category:"breakfast",fname:"idly",famount:"70rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIgBP0GHcXo53h3A-8cljUi4xiXkElMWWR-w&s",type:"Non-veg",region:"South-Indian"},
      {id:4,category:"breakfast",fname:"dosai",famount:"40rs",img:"https://www.shutterstock.com/image-photo/chicken-curry-dosa-south-indian-600nw-2249889337.jpg",type:"Vegeterian",region:"South-Indian"},
      {id:5,category:"breakfast",fname:"dosai",famount:"70rs",img:"https://www.cookwithmanali.com/wp-content/uploads/2020/05/Masala-Dosa.jpg",type:"Non-veg",region:"South-Indian"},
      {id:6,category:"breakfast",fname:"Oatmeal",famount:"100rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUJlM_FO89poBqRLsbyzWSNpgF10BJTRT2MQ&s",type:"Vegeterian",region:"North-Indian"},
      {id:7,category:"Lunch",fname:"Veg Meal",famount:"120rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-CZVhgR77_ZijW6MKnsAfikuRsbHRGUVIaA&s",type:"Vegeterian",region:"South-Indian"},
      {id:7,category:"Lunch",fname:"Non-Veg Meal",famount:"120rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZiUoksPtzSZhZwQYn3nPo1kk1zUgk7cTMrw&s",type:"Non-veg",region:"South-Indian"},
      {id:7,category:"Lunch",fname:"Chicken Rice",famount:"90rs",img:"https://www.maggi.in/sites/default/files/srh_recipes/f6f14791459d6873db11a54ee5deea60.jpg",type:"Non-veg",region:"South-Indian"},
      {id:7,category:"Lunch",fname:"Biriyani",famount:"100rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuWkqR087ENNtJpkaDYBJ5iZx7BeaUJXfjzA&s",type:"Non-veg",region:"South-Indian"},
      {id:7,category:"Dinner",fname:"Chapathi",famount:"100rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC5aVdSqNeFy6fvh-aGM8JcJF0uhWyGczs8Q&s",type:"Vegeterian",region:"South-Indian"},
      {id:7,category:"Dinner",fname:"Upma",famount:"100rs",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnpgWe6vJQH7Gak7Pcnh8Ve4HVZ4SiHMUhuA&s",type:"Vegeterian",region:"South-Indian"},
    ]
    var show=document.getElementById("show");
    var display=document.createElement("div");
    show.style.height="auto";
    display.style.display="flex"
    display.style.height="auto"
    display.style.alignItems="center"
    display.style.justifyContent="space-evenly"
    display.style.flexWrap="wrap"
          

    var pnrn=JSON.parse(localStorage.getItem("number"))
    console.log(pnrn)
    var filter=document.createElement("div");
    filter.style.height="60px"
    filter.innerHTML=`
                      <div class="container">
                        <h2 style="margin:10px;text-align:center">Results for PNR number:${pnrn}</h2>
                        <h2 style="margin:10px;text-align:center">Filter <i class="fa-solid fa-caret-down" id="i1"></i></h2>
                        </div>`


    function sample(data){
      display.innerHTML="";
      data.map((p)=>{
        display.innerHTML +=`
            <div class="total">
              <div class="pic">
                <img src=${p.img}>
                </div>
                <div class="heading">
                  <h2>${p.fname}:</h2>
                  <h2>${p.famount}</h2>
                  </div>
                  <div class="btn">
                    <button onclick="cart(${p.id})">Buy Now</button>
                    </div>
              </div>

              `
          
      })
    }

    var fpro;
    function cart(id){
         fpro=list.filter((p)=>p.id===id);
        console.log(fpro)
         localStorage.setItem("cartitem",JSON.stringify(fpro));

         window.location.href="bookings.html"
    }

   

    sample(list);

    var filterpanel=document.createElement("div");
filterpanel.style.position="fixed"
filterpanel.style.height="100px"
filterpanel.style.width="200px"
filterpanel.style.top="100px"
filterpanel.style.right="130px"
 filterpanel.style.display="none"

filterpanel.innerHTML=`
 <div class="overall">
  <h2>Filter options</h2>
  
  <label>
    <input type="radio" name="hsort" value="high">
    High to Low
  </label><br>

  <label>
    <input type="radio" name="lsort" value="low">
    Low to High
  </label><br>
  <label>
    <input type="radio" name="vcategory" value="veg">
   Vegeterian
  </label><br>
  <label>
    <input type="radio" name="ncategory" value="nonveg">
   Non-Vegeterian
  </label><br>
  <label>
    <input type="radio" name="mrng" value="breakfast">
   Breakfast
  </label><br>
  <label>
    <input type="radio" name="afternoon" value="lunch">
Lunch  </label><br>
  <label>
    <input type="radio" name="nights" value="Dinner">
Dinner  </label><br>

<button id="applybtn" onclick="closepanel()">Apply</button>
 </div>
`



    show.append(filter,display,filterpanel);

    var applybtn=document.getElementById("applybtn")
applybtn.style.color="white"
applybtn.style.backgroundColor="blue"
applybtn.style.border="none"
applybtn.style.borderRadius="8px"
applybtn.style.padding="10px"

applybtn.addEventListener("click", () => {

    let highRadio = document.querySelector('input[name="hsort"]:checked');
    let lowRadio = document.querySelector('input[name="lsort"]:checked');
    let vegOption=document.querySelector('input[name="vcategory"]:checked');
    let NonvegOption=document.querySelector('input[name="ncategory"]:checked');
    let morning=document.querySelector('input[name="mrng"]:checked');
    let aft=document.querySelector('input[name="afternoon"]:checked');
    let dine=document.querySelector('input[name="nights"]:checked')

    if (highRadio) {
        high(); 
    } else if (lowRadio) {
        low();  
    }
    else if(vegOption){
      veg();
    }
    else if(NonvegOption){
      nonveg()
    }
    else if(morning){
      fbreak();
    }
    else if(aft){
      faft();
    }
    else if(dine){
      night();
    }
});

    var i1=document.getElementById("i1");

i1.addEventListener("click",()=>{
    if(filterpanel.style.display=="none"){
        filterpanel.style.display="block";
    }
    else{
        filterpanel.style.display="none";
    }
})
function closepanel(){
  filterpanel.style.display="none";

}
function high(){
  let sorted=list.sort((a,b)=> parseInt(b.famount)-parseInt(a.famount));
  sample(sorted)
}

function low(){
  let sorted=list.sort((a,b)=>parseInt(a.famount)-parseInt(b.famount));
  sample(sorted)
}

function veg(){
  let sorted=list.filter((p)=>p.type==="Vegeterian")
  sample(sorted);
}

function nonveg(){
  let sorted=list.filter((p)=>p.type==="Non-veg")
  sample(sorted)
}

function fbreak(){
 let sorted=list.filter((p)=>p.category==="breakfast");
 sample(sorted)
}

function faft(){
  let sorted=list.filter((p)=>p.category==="Lunch");
  sample(sorted);
}

function night(){
 let sorted=list.filter((p)=>p.category==="Dinner")
 sample(sorted)
}