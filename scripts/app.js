//https://railway.stepprojects.ge/swagger/index.html
//https://railway.stepprojects.ge/
//https://railway.stepprojects.ge/swagger/index.html
//https://railway.stepprojects.ge/
console.log(1);
// AOS.init();

// დავალების პირველი ნაწილი: აპიდან სადგურების და მატარებლების წამოღება

// //სადგურები:
let stations = document.querySelector(".stations");
fetch("https://railway.stepprojects.ge/api/stations?v=${Date.now()}")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Server error");
    }
    return res.json();
  })
  .then((data) => {
    data.forEach((item) => {
      let fromOption = document.createElement("option");
      fromOption.value = item.name;
      fromOption.textContent = item.name;
      fromSelect.appendChild(fromOption);
      let toOption = document.createElement("option");
      toOption.value = item.name;
      toOption.textContent = item.name;
      toSelect.appendChild(toOption);
    });
  })
  .catch((error) => console.error("error:", error));

// // fetch("https://railway.stepprojects.ge/api/stations")
// //   .then((res) => {
// //     if (!res.ok) {
// //       throw new Error("Server error");
// //     }
// //     return res.json();
// //   })
// //   .then((products) => {
// //     console.log(products);

// //     products.forEach((item) => {
// //       console.log(item);
// //     });
// //   });
// // console.log(stations);

// //მატარებლები:

// let trains = document.querySelector(".trains");
// fetch("https://railway.stepprojects.ge/api/trains?v=${Date.now()}")
//   .then((res) => {
//     if (!res.ok) {
//       throw new Error("Server error");
//     }
//     return res.json();
//   })
//   .then((data) => {
//     data.forEach((item) => {
//       let card = document.createElement("div");
//       card.classList.add("card");

//       let trainName = document.createElement("h3");
//       trainName.textContent = item.name;

//       let trainNumber = document.createElement("p");
//       trainNumber.textContent = item.number;

//       let trainDate = document.createElement("p");
//       trainDate.textContent = item.date;

//       let trainFrom = document.createElement("p");
//       trainFrom.textContent = item.from;

//       let trainTo = document.createElement("p");
//       trainTo.textContent = item.to;

//       let departure = document.createElement("p");
//       departure.textContent = item.departure;

//       let arrive = document.createElement("p");
//       arrive.textContent = item.arrive;

//       let firstVagonId = document.createElement("p");
//       firstVagonId.textContent = item.vagons[0].id;

//       let firstVagonName = document.createElement("p");
//       firstVagonName.textContent = item.vagons[0].name;

//       let secondVagonId = document.createElement("p");
//       secondVagonId.textContent = item.vagons[1].id;

//       let secondVagonName = document.createElement("p");
//       secondVagonName.textContent = item.vagons[1].name;

//       let thirdVagonId = document.createElement("p");
//       thirdVagonId.textContent = item.vagons[2].id;

//       let thirdVagonName = document.createElement("p");
//       thirdVagonName.textContent = item.vagons[2].name;
//       card.append(
//         trainName,
//         trainNumber,
//         trainDate,
//         trainFrom,
//         trainTo,
//         departure,
//         arrive,
//         firstVagonId,
//         firstVagonName,
//         secondVagonId,
//         secondVagonName,
//         thirdVagonId,
//         thirdVagonName,
//       );
//       console.log(card);
//       stations.appendChild(card);
//     });
//   })
//   .catch((error) => console.error("error:", error));

//პირველი ნაწილის დასასრული//

//მეორე დავალების მეორე ნაწილი: ფილტრაცია//

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const mgzraod = document.getElementById("mgzraod");
const results = document.getElementById("results");
const searchBtn = document.getElementById("searchBtn");
const today = new Date().toISOString().split("T")[0];
document.getElementById("calendari").setAttribute("min", today);
const inputday = document.getElementById("calendari");

let trains = [];

fetch(`https://railway.stepprojects.ge/api/trains`)
  .then((res) => res.json())
  .then((data) => {
    trains = data;
  });

const georgianDays = {
  0: "კვირა",
  1: "ორშაბათი",
  2: "სამშაბათი",
  3: "ოთხშაბათი",
  4: "ხუთშაბათი",
  5: "პარასკევი",
  6: "შაბათი",
};

searchBtn.addEventListener("click", () => {
  const from = fromSelect.value; // e.g., "თბილისი"
  const to = toSelect.value; // e.g., "ბათუმი"
  const day = inputday.value; // e.g., "2026-03-30"
  const mgzraodenoba = parseInt(mgzraod.value) || 1;

  // Use the dedicated search endpoint shown in your Swagger image
  fetch(
    `https://railway.stepprojects.ge/api/getdeparture?from=${from}&to=${to}&date=${day}`,
  )
    .then((res) => res.json())
    .then((data) => {
      // 'data' is the array of departures shown in your screenshot

      // We still need to filter by "Amount of People" locally
      const resultsWithSeats = [];

      data.forEach((departure) => {
        departure.trains.forEach((train) => {
          // Count free seats in this specific train
          let freeSeatsCount = 0;
          train.vagons.forEach((vagon) => {
            vagon.seats.forEach((seat) => {
              if (!seat.isOccupied) freeSeatsCount++;
            });
          });

          // Only keep the train if it has enough seats
          if (freeSeatsCount >= mgzraodenoba) {
            // Add some extra info for the UI
            train.freeSeats = freeSeatsCount;
            train.source = departure.source;
            train.destination = departure.destination;
            resultsWithSeats.push(train);
          }
        });
      });

      showTrains(resultsWithSeats);
    })
    .catch((err) => console.error("Search error:", err));
});
function showTrains(trainList) {
  results.innerHTML = "";

  if (trainList.length === 0) {
    results.innerHTML = "<p>No trains found with enough seats.</p>";
    return;
  }

  trainList.forEach((train) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
            <div class="card-content">
                <h3>${train.name} <span class="no">#${train.number}</span></h3>
                 <h3>${train.date} </h3>
                <p><strong>Route:</strong> ${train.from} ➔ ${train.to}</p>
                <p><strong>Time:</strong> ${train.departure} - ${train.arrive}</p>
                <p><strong>Available Seats:</strong> ${train.freeSeats}</p>
                <button class="choose-btn" onclick="goToBooking(${train.id})">Choose</button>
            </div>
        `;
    results.appendChild(div);
  });
}
//<p>${train.vagons[0].name}</p>;
//მეორე ნაწილის დასასრული//
