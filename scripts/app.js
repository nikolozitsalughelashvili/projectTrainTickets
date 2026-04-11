//https://railway.stepprojects.ge/swagger/index.html
//https://railway.stepprojects.ge/
//https://railway.stepprojects.ge/swagger/index.html
//https://railway.stepprojects.ge/
// console.log(1);
// AOS.init();

// დავალების პირველი ნაწილი: აპიდან სადგურების და მატარებლების წამოღება

const burgerBtn = document.getElementById("burgerBtn");
const navBar = document.querySelector(".navBar");

let isOpen = false;

burgerBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  navBar.classList.toggle("active");

  if (isOpen) {
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/xmark-solid.svg"
              alt=""
            />`;
  } else {
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/bars-solid.svg"
              alt=""
            />`;
  }
});

document.querySelectorAll(".navBar a").forEach((link) => {
  link.addEventListener("click", () => {
    navBar.classList.remove("active");
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/bars-solid.svg"
              alt=""
            />`;
    isOpen = false;
  });
});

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
let archeuliTarigi = "";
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
  archeuliTarigi = day;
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
                <h3>მატარებელი: ${train.name} <span class="no">#${train.number}</span></h3>
                <h3>დღე: ${train.date} </h3>
                <p><strong>Route:</strong> ${train.from} ➔ ${train.to}</p>
                <p><strong>Time:</strong> ${train.departure} - ${train.arrive}</p>
                <p><strong>Available Seats:</strong> ${train.freeSeats}</p>
                <button class="choose-btn">Choose</button>
            </div>
        `;

    const button = div.querySelector(".choose-btn");

    button.addEventListener("click", () => {
      goToBooking(train.id);
    });

    results.appendChild(div);
  });
}
let currentTrain = null;
let selectedSeats = [];
let passengerCount = 1;

function goToBooking(trainId) {
  // 1. Store the passenger count from your search input
  passengerCount = parseInt(document.getElementById("mgzraod").value) || 1;
  selectedSeats = [];

  document.querySelector(".filters").style.display = "none";
  document.getElementById("results").style.display = "none";
  document.getElementById("biletebis-martva").style.display = "none";
  document.getElementById("dajavshna").style.display = "flex";
  fetch(`https://railway.stepprojects.ge/api/trains/${trainId}`)
    .then((res) => res.json())
    .then((train) => {
      // console.log("TRAIN:", train);

      currentTrain = train;

      if (!train.vagons) {
        alert("ვაგონები ვერ მოიძებნა!");
        return;
      }
      // alert(train.id);
      renderVagons(train.vagons);
      generatePassengerInputs();
    });
}
function renderVagons(vagons) {
  const container = document.getElementById("vagonisArcheva");
  container.innerHTML = "";
  vagons.forEach((vagon, index) => {
    const btn = document.createElement("button");
    btn.innerText = `ვაგონი ${index + 1} (${vagon.name})`;
    btn.addEventListener("click", () => {
      renderSeats(vagon);
    });
    container.appendChild(btn);
  });
}
function renderSeats(vagon) {
  const container = document.getElementById("adgilisArcheva");

  fetch(`https://railway.stepprojects.ge/api/getvagon/${vagon.id}`)
    .then((res) => res.json())
    .then((fullVagon) => {
      console.log("FULL VAGON:", fullVagon);

      const seats = fullVagon[0].seats;

      const freeSeats = seats.filter((s) => !s.isOccupied);

      if (freeSeats.length < passengerCount) {
        alert(`მხოლოდ ${freeSeats.length} ადგილია თავისუფალი!`);
        return;
      }

      container.innerHTML = `<h4>ვაგონი: ${vagon.name}</h4>`;

      const grid = document.createElement("div");
      grid.className = "grid";

      seats.sort((a, b) => {
        const numA = parseInt(a.number);
        const numB = parseInt(b.number);
        if (numA !== numB) {
          return numA - numB;
        }
        return a.number.slice(-1).localeCompare(b.number.slice(-1));
      });
      seats.forEach((seat) => {
        const seatDiv = document.createElement("div");
        seatDiv.className = `seat ${seat.isOccupied ? "occupied" : "free"}`;
        seatDiv.innerText = seat.number;

        if (!seat.isOccupied) {
          seatDiv.addEventListener("click", () => {
            toggleSeat(seat, seatDiv);
          });
        }

        grid.appendChild(seatDiv);
      });

      container.appendChild(grid);
    });
}

function toggleSeat(seat, element) {
  if (selectedSeats.find((s) => s.seatId === seat.seatId)) {
    selectedSeats = selectedSeats.filter((s) => s.seatId !== seat.seatId);
    element.classList.remove("selected");
  } else if (selectedSeats.length < passengerCount) {
    selectedSeats.push(seat);
    element.classList.add("selected");
  } else {
    alert(`შენ შეგიძლია არაუმეტეს ${passengerCount} ადგილის არჩევა!`);
  }
  updatePrice();
}

// mere gasaketebeli
function updatePrice() {
  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  document.getElementById("summ").innerText = total;
}

function generatePassengerInputs() {
  const container = document.getElementById("mgzavrInfo");
  container.innerHTML = "<h3>Passenger Details</h3>";

  for (let i = 0; i < passengerCount; i++) {
    container.innerHTML += `
            <div class="passenger-box">
                <h4>Passenger ${i + 1}</h4>
                <input type="text" class="p-name" placeholder="Name" required>
                <input type="text" class="p-surname" placeholder="Surname" required>
                <input type="text" class="p-id" placeholder="ID Number" required >
            </div>
        `;
  }
}

const ukandbr = document.getElementById("ukandabruneba");

function ukangoToBooking() {
  // 1. Store the passenger count from your search input
  document.querySelector(".filters").style.display = "flex";
  document.getElementById("results").style.display = "block";
  document.getElementById("dajavshna").style.display = "none";
}
ukandbr.addEventListener("click", () => {
  ukangoToBooking();
});

let pendingBookingData = null;
const continueBtn = document.getElementById("continueBtn");
continueBtn.addEventListener("click", function () {
  const email = document.getElementById("contactEmail").value;
  const phone = document.getElementById("contactPhone").value;
  if (
    selectedSeats.length < passengerCount ||
    !email ||
    !phone ||
    !email.includes("@")
  ) {
    alert("შეიყვანე ყველა ინფორმაცია და აირჩიე ყველა ადგილი");
    return;
  }
  const peopleData = [];
  document.querySelectorAll(".passenger-box").forEach((box, index) => {
    peopleData.push({
      seatId: selectedSeats[index].seatId,
      name: box.querySelector(".p-name").value,
      surname: box.querySelector(".p-surname").value,
      idNumber: box.querySelector(".p-id").value,
      status: "Active",
      payoutCompleted: true,
    });
  });
  const sruliTarigi = `${archeuliTarigi}T${currentTrain.departure}:00Z`;
  pendingBookingData = {
    trainId: Number(currentTrain.id),
    date: sruliTarigi,
    email: email,
    phoneNumber: phone,
    people: peopleData,
  };
  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  document.getElementById("paymentAmount").innerText = total;
  document.getElementById("dajavshna").style.display = "none";
  document.getElementById("payment-section").style.display = "flex";
});

const dajavshnashidadbr = document.getElementById("paymentBackBtn");

function ukangoTojavshang() {
  // 1. Store the passenger count from your search input
  document.getElementById("dajavshna").style.display = "flex";
  document.getElementById("payment-section").style.display = "none";
}
dajavshnashidadbr.addEventListener("click", () => {
  ukangoTojavshang();
});

const payInputs = document.querySelectorAll(".pay-input");
const payBtn = document.getElementById("payBtn");

function validatePayment() {
  let allFilled = true;
  payInputs.forEach((input) => {
    if (input.value.trim() === "") {
      allFilled = false;
    }
  });
  const cardNumber = document
    .getElementById("cardNumber")
    .value.replace(/\s/g, "");

  if (!/^\d{16}$/.test(cardNumber)) {
    allFilled = false;
  }

  payBtn.disabled = !allFilled;

  return allFilled;
}

payInputs.forEach((input) => {
  input.addEventListener("input", validatePayment);
});

payBtn.addEventListener("click", function () {
  if (!validatePayment()) {
    alert("გთხოვ შეავსე ყველა ველი სწორად!");
    return;
  }

  payBtn.disabled = true;
  payBtn.innerText = "მუშავდება გადახდა";

  setTimeout(() => {
    sendRegistrationToApi();
  }, 1000);
});

function sendRegistrationToApi() {
  fetch("https://railway.stepprojects.ge/api/tickets/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pendingBookingData),
  })
    .then(async (res) => {
      const text = await res.text();
      try {
        console.log(JSON.parse(text) + " ჯეისონი");
        return JSON.parse(text);
      } catch {
        console.log(text + " ტექსტი");
        return text;
      }
    })
    .then((result) => {
      shouSuccessPage(result);
    })

    .catch((err) => {
      payBtn.disabled = false;
      payBtn.innerText = "გადახდა და დასრულება";
    });
}

function shouSuccessPage(result) {
  document.getElementById("payment-section").style.display = "none";
  document.getElementById("warmateba").style.display = "block";

  document.getElementById("ticketDetails").innerHTML = `
       <p>ბილეთის ID: <strong>${result.id}</strong></p>
       <p>ელ.ფოსტა: ${pendingBookingData.email}</p>
       <p>გთხოვთ შეინახოთ ID ბილეთის შესამოწმებლად.</p>
  `;
}

const searchTicketBtn = document.getElementById("searchTicketBtn");
const cancelTicketBtn = document.getElementById("cancelTicketBtn");
const ticketResult = document.getElementById("ticketResult");
const ticketInfoContent = document.getElementById("ticketInfoContent");

let currentTicketToCancel = "";

searchTicketBtn.addEventListener("click", function () {
  const ticketId = document.getElementById("checkTicketId").value.trim();
  if (!ticketId) return alert("გთხოვთ შეიყვანოთ სწორი Id");

  fetch(`https://railway.stepprojects.ge/api/tickets/checkstatus/${ticketId}`)
    .then((res) => {
      if (!res.ok) throw new Error("ბილეთი ვერ მოიძებნა");
      return res.json();
    })
    .then((data) => {
      currentTicketToCancel = ticketId;
      ticketResult.style.display = "block";

      ticketInfoContent.innerHTML = `
        <p><strong>მგზავრი:</strong>ტელეფონი: ${data.phone}, <br/> ელ.ფოსტა: ${data.email}</p>
        <p><strong>მატარებელი:</strong> ${data.train?.name || "N/A"}</p>
        <p><strong>სტატუსი:</strong> ${data.status || "აქტიური"}</p>
        <p><strong>ფასი:</strong> ${data.ticketPrice} ლარი</p>
    `;
    })
    .catch((err) => alert(err.message));
});

cancelTicketBtn.addEventListener("click", function () {
  if (!confirm("ნამდვილად გსურთ ბილეთის გაუქმება?")) return;

  setTimeout(() => {
    cancelTicketBtn.disabled = true;
    cancelTicketBtn.innerText = "უქმდება...";
  }, 1000);

  fetch(
    `https://railway.stepprojects.ge/api/tickets/cancel/${currentTicketToCancel}`,
    {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    },
  )
    .then((res) => {
      if (!res.ok) throw new Error("გაუქმება ვერ მოხერხდა");
      return res.json();
    })
    .then((data) => {
      alert("ბილეთი წარმატებით გაუქმდა!");
      setTimeout(() => {
        location.reload();
      }, 3000);
    })
    .catch((err) => {
      alert(err.message);
      cancelTicketBtn.disabled = false;
      cancelTicketBtn.innerText = "ბილეთის გაუქმება";
    });
});

//<p>${train.vagons[0].name}</p>;
//მეორე ნაწილის დასასრული//
