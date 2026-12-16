// const down = document.getElementById("down");
// const reset = document.getElementById("reset");
// const up = document.getElementById("up");
// const result = document.getElementById("result");

// up.addEventListener("click", increase);
// down.addEventListener("click", decrease);

// let count = 0;

// function increase() {
//   count += 1;
//   result.innerHTML = count;
// }

// function decrease() {
//   if (count >= 1) {
//     count -= 1;
//     result.innerHTML = count;
//   }
// }

// reset.addEventListener("click", () => {
//   location.reload();
// });

const result = document.getElementById("result");

const btns = document.querySelectorAll(".btn");

let count = 0;

btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let operation = e.currentTarget.classList;

    if (operation.contains("up")) {
      count += 1;
    } else if (operation.contains("down")) {
      count -= 1;
    } else {
      count = 0;
    }

    if (count > 0) {
      result.style.color = "green";
    } else if (count < 0) {
      result.style.color = "red";
    } else {
      result.style.color = "#000";
    }

    result.textContent = count;
  });
});
