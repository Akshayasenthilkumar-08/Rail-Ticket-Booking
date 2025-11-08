let trainsFromStorage = JSON.parse(localStorage.getItem("trains"))
console.log(trainsFromStorage)

let select = JSON.parse(localStorage.getItem("gettrain"))
console.log(select)

// const user=JSON.parse(localStorage.getItem("user"))
// console.log(user)

const user = JSON.parse(localStorage.getItem("user"))
console.log(user)
console.log(user.amount)
const container = document.getElementById("container")

// const total=JSON.parse(localStorage.getItem("cost"))
// console.log(total)


const display = document.createElement("div")
display.innerHTML = `
<div class="total">
<table border="2" id="t1">
<h5>Train Details</h5>
<tr><th>Train name:</th><td>${select.name}</td></tr>
<tr><th>Train Pnr:</th><td>${select.id}</td></tr>
<tr><th>Journey Date:</th><td>${select.departure}</td></tr>
<tr><th> From:</th><td>${select.from}</td></tr>
<tr><th> To:</th><td>${select.to}</td></tr>
<tr><th> Departure Time:</th><td>${select.dtime}</td></tr>
<tr><th> Arrival Time:</th><td>${select.atime}</td></tr>
<tr><th> class :</th><td>${user.fair}</td></tr>
<tr><th> Status :</th><td>Confirmed</td></tr>
</table>

<table border="2px" id="t2">
<h5>Train Details</h5>
<tr>
<th>Passenger Name:</th>
<td>${user.name}</td>
<th>Gender</th>
<td>${user.gender}</td>
</tr>
</table>


<table border="2px">
<h5>Train Details</h5>
<tr>
<th>Transaction Mode:</th>
<td>${user.methods}</td>
</tr>
<tr>
<th>Fair:</th>
<td>${user.amount}</td>
</tr>
<tr>
<th>Transaction ID:</th>
<td>TXN5678201</td>
</tr>
<tr>
<th>Service Charge:</th>
<td>rs.20</td>
</tr>
</table>
</div>
`

var pnr = document.getElementById("pnr")
pnr.innerHTML = `<h4>PNR Number:${select.id}</h4>
               <h4>Booking Date:${select.arrival}</h4>
`

container.append(display)