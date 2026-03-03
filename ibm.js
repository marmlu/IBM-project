// Seat layout:
// "o" = available
// "x" = booked

const theaterSeats = [
  ["x", "o", "x"],
  ["o", "x", "o"],
  ["x", "o", "x"],
];

// Wait until HTML loads
document.addEventListener("DOMContentLoaded", () => {
  renderSeats();

  // Connect random button
  document
    .querySelector(".select-button")
    .addEventListener("click", bookRandomSeat);
});

// Render seat colors based on array
function renderSeats() {
  const seats = document.getElementsByClassName("seat");

  for (let row = 0; row < theaterSeats.length; row++) {
    for (let col = 0; col < theaterSeats[row].length; col++) {
      const index = row * 3 + col;

      if (theaterSeats[row][col] === "x") {
        seats[index].classList.remove("available");
        seats[index].classList.add("booked");
      } else {
        seats[index].classList.remove("booked");
        seats[index].classList.add("available");
      }

      // Add click event
      seats[index].addEventListener("click", () => {
        bookSeat(row, col);
      });
    }
  }
}

// Book specific seat
function bookSeat(row, col) {
  if (theaterSeats[row][col] === "o") {
    theaterSeats[row][col] = "x";
    updateSeatStatus(row, col, "booked");

    alert(`Seat ${String.fromCharCode(65 + row)}${col + 1} is booked.`);
  } else {
    alert(`Seat ${String.fromCharCode(65 + row)}${col + 1} is already taken.`);
  }
}

// Update seat class visually
function updateSeatStatus(row, col, status) {
  const seats = document.getElementsByClassName("seat");
  const index = row * 3 + col;

  seats[index].classList.remove("available", "booked");
  seats[index].classList.add(status);
}

// Book random available seat
function bookRandomSeat() {
  const availableSeats = [];

  for (let row = 0; row < theaterSeats.length; row++) {
    for (let col = 0; col < theaterSeats[row].length; col++) {
      if (theaterSeats[row][col] === "o") {
        availableSeats.push({ row, col });
      }
    }
  }

  if (availableSeats.length > 0) {
    const randomIndex = Math.floor(Math.random() * availableSeats.length);
    const { row, col } = availableSeats[randomIndex];
    bookSeat(row, col);
  } else {
    alert("All seats are already booked.");
  }
}
