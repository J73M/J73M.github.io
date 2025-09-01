const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const prev=document.getElementById("left_chevron")
const next=document.getElementById("right_chevron")

let bannerimg=document.querySelector(".banner_img")
let bannerTitle = document.getElementById("banner_title")
let bannerSubTitle = document.getElementById("banner_subtitle")

let counter = 0

prev.addEventListener("click", () => {
  counter--
  if(counter < 0){
	counter = slides.length-1
  }
  const currentElement=slides[counter]
  	bannerimg.src = "./assets/images/slideshow/" + currentElement.image
	bannerTitle.innerHTML = slides[counter].tagLine
	let dots = document.querySelectorAll(".dot")
	dots.forEach(dot => dot.classList.remove("dot_selected"))
	dots[counter].classList.add("dot_selected")
	}
)

next.addEventListener("click", () => {
	counter++
  if(counter >= slides.length){
	counter = 0
  }
  const currentElement=slides[counter]
	bannerimg.src = "./assets/images/slideshow/" + currentElement.image
	bannerTitle.innerHTML = slides[counter].tagLine
	let dots = document.querySelectorAll(".dot")
	dots.forEach(dot => dot.classList.remove("dot_selected"))
	dots[counter].classList.add("dot_selected")
	}
)


