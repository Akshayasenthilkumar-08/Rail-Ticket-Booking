var ffirst = JSON.parse(localStorage.getItem("element1"));  
    var fsecond = JSON.parse(localStorage.getItem("element2"));
    var fthird = JSON.parse(localStorage.getItem("element3"));  
    var ffour = JSON.parse(localStorage.getItem("element4"));   

    console.log("From:", ffirst);
    console.log("To:", fsecond);
    console.log("Time:", fthird);
    console.log("Date:", ffour);

    document.getElementById("info").innerHTML = `
    <div class="overall">
    <h2>From:${ffirst}</h2>
    <h2>To:${fsecond}</h2>
    <h2>Time:${fthird}</h2>
    <h2>Date:${ffour}</h2>
        </div>
    `;

    const allTrains = [
      { id: 1, name: "Pandian Express", from: "Chennai", to: "Madurai", time: "06:00 AM - 12:00 PM", fare: 250 },
      { id: 2, name: "Vaigai Express", from: "Chennai", to: "Madurai", time: "07:30 AM - 01:30 PM", fare: 280 },
      { id: 3, name: "Nellai Express", from: "Chennai", to: "Tirunelveli", time: "08:00 AM - 05:00 PM", fare: 320 },
      { id: 4, name: "Madurai Passenger", from: "Salem", to: "Madurai", time: "10:00 AM - 03:00 PM", fare: 150 },
      { id: 5, name: "Rockfort Express", from: "Trichy", to: "Chennai", time: "05:00 PM - 10:00 PM", fare: 200 },
      { id: 6, name: "Tejas Express", from: "Madurai", to: "Chennai", time: "06:30 AM - 12:00 PM", fare: 400 },
      { id: 7, name: "Cheran Express", from: "Coimbatore", to: "Chennai", time: "09:00 PM - 05:00 AM", fare: 350 }
    ];

    const container = document.getElementById("trainContainer");

    let results = allTrains.filter(t =>
      t.from.toLowerCase().includes(ffirst.toLowerCase()) &&
      t.to.toLowerCase().includes(fsecond.toLowerCase())
    );

    if (results.length === 0) {
      results = allTrains.sort(() => Math.random() - 0.5).slice(0, 3);
    } else {
      results = results.slice(0, 3); 
    }

    var html=document.createElement("div")
    results.forEach(t => {
      html.innerHTML += `
        <div class="card">
          <h3 class="tname">${t.name}</h3>
          <p id="train">${t.from} → ${t.to}</p>
          <p>${t.time}</p>
          <p>Fare: ₹${t.fare}</p>
          <button onclick="bookTrain('${t.name}')">Book Now</button>
        </div>
      `;
    });

    container.append(html)


    function bookTrain(trainName) {
      alert("Booking started for " + trainName + " 🚆");
    }