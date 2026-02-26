const setfarge = document.getElementById("setfarge");
const tilfeldigfarge = document.getElementById("tilfeldigfarge");
const resetfarger = document.getElementById("resetfarger");
const randomColour = [
  "AliceBlue", "AntiqueWhite", "Aqua", "Aquamarine", "Azure",
  "Beige", "Bisque", "Black", "BlanchedAlmond", "Blue",
  "BlueViolet", "Brown", "BurlyWood", "CadetBlue", "Chartreuse",
  "Chocolate", "Coral", "CornflowerBlue", "Cornsilk", "Crimson",
  "Cyan", "DarkBlue", "DarkCyan", "DarkGoldenRod", "DarkGray",
  "DarkGrey", "DarkGreen", "DarkKhaki", "DarkMagenta",
  "DarkOliveGreen", "DarkOrange", "DarkOrchid", "DarkRed",
  "DarkSalmon", "DarkSeaGreen", "DarkSlateBlue",
  "DarkSlateGray", "DarkSlateGrey", "DarkTurquoise",
  "DarkViolet", "DeepPink", "DeepSkyBlue", "DimGray"
];
 
const colorInput = document.getElementById("fargeinput");
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
 
setfarge.addEventListener("click", function () {
    const color = colorInput.value;
    div1.style.backgroundColor = color;
 
    div1.innerHTML = "";
 
    const colorText = document.createElement("p");
    colorText.textContent = color;
 
    div1.appendChild(colorText);
});
 
tilfeldigfarge.addEventListener("click", function () {

  const randomColor = randomColour[Math.floor(Math.random() * randomColour.length)];

  div2.style.backgroundColor = randomColor;

  div2.innerHTML = "";

  const colorText = document.createElement("p");
  colorText.textContent = randomColor;

  div2.appendChild(colorText);
});
 
resetfarger.addEventListener("click", function () {
    div1.style.backgroundColor = "white";
    div2.style.backgroundColor = "white";
 
    div1.innerHTML = "";
    div2.innerHTML = "";
 
    colorInput.value = "";
});
 
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}