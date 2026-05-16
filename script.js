const button = document.querySelector("#changeBtn");

const text = document.querySelector(".quote-card__text");

const quoteCard = document.querySelector(".quote-card");

let quotes = quotesData;

button.addEventListener("click", function () {
  changeQuote();
});

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index].quote;
}

function setQuote() {
  const randomQuote = getRandomQuote();
  text.textContent = randomQuote;
}

function changeQuote() {
  const randomQuote = getRandomQuote();
  quoteCard.style.transform = "scale(0.99)";
  text.style.opacity = "0";

  setTimeout(() => {
    text.textContent = randomQuote;

    setTimeout(() => {
      quoteCard.style.transform = "scale(1)";
      text.style.opacity = "1";
    }, 50);
  }, 200);
}

setQuote();
