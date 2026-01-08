// write a domcontentent loaded function

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM fully loaded and parsed");

  const colorBox = document.getElementById("color-box");
  const changeColorButton = document.getElementById("change-color-btn");

  changeColorButton.addEventListener("click", () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    // console.log(randomColor);

    colorBox.style.backgroundColor = randomColor;
  });
});
