//https://railway.stepprojects.ge/swagger/index.html
//https://railway.stepprojects.ge/
console.log(1);
// AOS.init();

// დავალების პირველი ნაწილი: აპიდან სადგურების და მატარებლების წამოღება

// //სადგურები:
// let stations = document.querySelector(".stations");
// fetch("https://railway.stepprojects.ge/api/stations?v=${Date.now()}")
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

//       let stationName = document.createElement("h3");
//       stationName.textContent = item.name;

//       let stationNumber = document.createElement("span");
//       stationNumber.textContent = item.stationNumber;

//       card.append(stationName, stationNumber);

//       stations.appendChild(card);
//     });
//   })
//   .catch((error) => console.error("error:", error));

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
const daySelect = document.getElementById("day");
const classSelect = document.getElementById("class");
const results = document.getElementById("results");
const searchBtn = document.getElementById("searchBtn");

let trains = [];

fetch("https://railway.stepprojects.ge/api/trains")
  .then((res) => res.json())
  .then((data) => {
    trains = data;
  });

searchBtn.addEventListener("click", () => {
  const from = fromSelect.value;
  const to = toSelect.value;
  const day = daySelect.value;
  const wagonClass = classSelect.value;

  // const filtered = trains.filter((train) => {
  //   let matchFrom = !from || train.from === from;
  //   let matchTo = !to || train.to === to;
  //   let matchDay = !day || train.date === day;

  //   let matchClass = true;

  //   if (wagonClass) {
  //     matchClass = train.vagons.some((v) => v.name === wagonClass);
  //   }

  //   return matchFrom && matchTo && matchDay && matchClass;
  // });

  const filtered = trains.filter(
    (train) =>
      (train.from === from || !from) &&
      (train.to === to || !to) &&
      (train.date === day || !day) &&
      (train.vagons.some((v) => v.name === wagonClass) || !wagonClass),
  );
  showTrains(filtered);
});

function showTrains(data) {
  results.innerHTML = "";

  data.forEach((train) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
<h3>${train.name}</h3>
<p>${train.from} → ${train.to}</p>
<p>${train.departure} - ${train.arrive}</p>
<p>${train.date}</p>

`;

    results.appendChild(div);
  });
}
//<p>${train.vagons[0].name}</p>;
//მეორე ნაწილის დასასრული//
