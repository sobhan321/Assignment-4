/*
Name: Sobhan Hussaini
File: main.js
Date: 3 December 2026
JavaScript for the image gallery.
*/

const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Create a data object

const images = [
  { filename: "pic1.jpg", alt: "Closeup of a human eye" },
  { filename: "pic2.jpg", alt: "Rock that looks like a wave" },
  { filename: "pic3.jpg", alt: "Purple and white pansies" },
  { filename: "pic4.jpg", alt: "Section of wall from a pharaoh's tomb" },
  { filename: "pic5.jpg", alt: "Large moth on a leaf" },
];

// Loop through the images

// The start of the address for all the images
const baseURL =
  "https://mdn.github.io/shared-assets/images/examples/learn/gallery/";

// Go through the images one by one
for (const image of images) {
  // Create a new image element
  const newImage = document.createElement("img");
  // Set the source and alt text for the image
  newImage.src = `${baseURL}${image.filename}`;
  newImage.alt = image.alt;
  // Put the image inside the thumb bar
  thumbBar.appendChild(newImage);
  // Show the image big when a thumbnail is clicked
  newImage.addEventListener("click", updateDisplayedImage);
}

// Create the updateDisplayedImage function

function updateDisplayedImage(e) {
  displayedImage.src = e.target.src;
  displayedImage.alt = e.target.alt;
}

// Make the Darken/Lighten button work

btn.addEventListener("click", () => {
  // If the button has the dark class, change the text to Lighten
  // and make the overlay darker
  if (btn.classList.contains("dark")) {
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0.5)";
  } else {
    // Otherwise change the text back to Darken
    // and make the overlay lighter
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0)";
  }
  // Switch the dark class on or off for the next click
  btn.classList.toggle("dark");
});