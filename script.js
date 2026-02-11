let count = 0;

let countText = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let resetBtn = document.getElementById("reset");

increaseBtn.onclick = function (){
    count++;
    countText.innerText = count;
      // small pop animation
  countText.style.transform = "scale(1.3)";
  setTimeout(() => {
    countText.style.transform = "scale(1)";
  }, 100);
};

resetBtn.onclick = function(){
    count = 0;
    countText.innerText = count ;
      countText.style.transform = "scale(1.3)";
  setTimeout(() => {
    countText.style.transform = "scale(1)";
  }, 100);
}