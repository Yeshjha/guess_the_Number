let box_1 = document.querySelector("#box-1");
let box_2 = document.querySelector(".box-2");
let box_3 = document.querySelector(".box-3");
let container = document.querySelector(".container")
let start_button = document.querySelector(".start-button")
let end_button = document.querySelector(".end-button")

let random_Number = Math.round(Math.random() * 100);

let orginal_State = container.innerHTML;


function decrement_Value() {
  
  // if (box_3.textContent <= 1) {
    // box_3.innerHTML = "no. of chances are over";
    // box_1.disabled = true;
  // }
  // else {
    box_3.innerHTML--
  // }

}

function checking_number() {
  if (box_1.value == random_Number) {
    container.innerHTML = "You Won YAY!";
    container.append(start_button)
    container.append(end_button)
     start_button.addEventListener('click', function (e) {
     show_Number()
     })
     end_button.addEventListener('click', function (e) {
      location.reload()
})
  }

  else {
   if (box_3.innerHTML <= 1) {
     container.innerHTML = "Better Luck Next Time";
     container.append(start_button)
     container.append(end_button)
     start_button.addEventListener('click', function (e) {
     show_Number()
     })
     end_button.addEventListener('click', function (e) {
      location.reload()
})
}
    } 
}

function stroing_value() {

  box_2.textContent += box_1.value + " ";
}

function remove_Value() {
  box_1.value = " "
}

function show_Number() {
  start_button.innerHTML = random_Number;
}

box_1.addEventListener('keydown', function (e) {
  if (e.key == 'Enter' && box_1.value < 0 || isNaN(box_1.value) || box_1.value > 100) {
    remove_Value()
  }
   else if (e.key == 'Enter') {
    checking_number()
    stroing_value()
    box_1.value = " "
    decrement_Value()
  }
}
)

end_button.addEventListener('click', function (e) {
location.reload()
})
