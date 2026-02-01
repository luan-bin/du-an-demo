class MemoryGame {
  constructor() {
    this.grid = document.getElementById("grid");
    this.scoreText = document.getElementById("score");

    this.cardsArray = [
      { name: "a", img: "img/1.png" },
      { name: "b", img: "img/2.png" },
      { name: "c", img: "img/3.png" },
      { name: "d", img: "img/4.png" },
    ];

    this.cards = this.cardsArray.concat(this.cardsArray);
    this.cards.sort(() => 0.5 - Math.random());

    this.firstCard = null;
    this.secondCard = null;
    this.isLock = false;
    this.score = 0;

    this.createBoard();
  }

  createBoard() {
    for (let i = 0; i < this.cards.length; i++) {
      const card = document.createElement("div");
      card.classList.add("card");

      const img = document.createElement("img");
      img.src = this.cards[i].img;
      img.setAttribute("data-name", this.cards[i].name);

      card.appendChild(img);
      this.grid.appendChild(card);

      card.addEventListener("click", () => {
        this.flipCard(card);
      });
    }
  }

  flipCard(card) {
    if (this.isLock === true) return;
    if (card === this.firstCard) return;

    card.classList.add("flipped");

    if (this.firstCard === null) {
      this.firstCard = card;
      return;
    }

    this.secondCard = card;
    this.isLock = true;

    this.checkMatch();
  }

  checkMatch() {
    const name1 =
      this.firstCard.querySelector("img").getAttribute("data-name");
    const name2 =
      this.secondCard.querySelector("img").getAttribute("data-name");

    if (name1 === name2) {
      this.correct();
    } else {
      this.wrong();
    }
  }

  correct() {
    this.score = this.score + 1;
    this.scoreText.innerText = this.score;
    this.resetTurn();
  }

  wrong() {
    setTimeout(() => {
      this.firstCard.classList.remove("flipped");
      this.secondCard.classList.remove("flipped");
      this.resetTurn();
    }, 1000);
  }

  resetTurn() {
    this.firstCard = null;
    this.secondCard = null;
    this.isLock = false;
  }
}

const game = new MemoryGame();
