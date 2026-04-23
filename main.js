// Модальне вікно для входу
  document.querySelector(".login").onclick = function () {
    document.querySelector(".modal").style.display = "flex";
  };
  
  document.querySelector(".close").onclick = function () {
    document.querySelector(".modal").style.display = "none";
  };

 


// Слайдер для книг
function scrollBooks(button, direction) {
  const container = button.closest(".carousel-container");
  const carousel = container.querySelector(".carousel");

  const card = carousel.querySelector(".card");
  const scrollAmount = card.offsetWidth + 30;

  carousel.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });
}







  

