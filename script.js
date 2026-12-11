const operators = document.querySelectorAll(".operator");

const operatorName = document.getElementById("operatorName");
const operatorDescription = document.getElementById("operatorDescription");
const operatorVideo = document.getElementById("operatorVideo");

function fitText(element, maxSize, minSize) {
  let size = maxSize;

  element.style.fontSize = size + "px";

  while (
    (element.scrollHeight > element.clientHeight ||
      element.scrollWidth > element.clientWidth) &&
    size > minSize
  ) {
    size--;
    element.style.fontSize = size + "px";
  }
}

operators.forEach(function (operator) {
  operator.addEventListener("click", function () {
    operatorName.value = operator.dataset.name;
    operatorDescription.value = operator.dataset.description;

    operatorVideo.src =
      "https://www.youtube.com/embed/" + operator.dataset.video;

    fitText(operatorName, 50, 12);
    fitText(operatorDescription, 40, 12);
  });
});

window.addEventListener("resize", function () {
  fitText(operatorName, 50, 12);
  fitText(operatorDescription, 40, 12);
});
