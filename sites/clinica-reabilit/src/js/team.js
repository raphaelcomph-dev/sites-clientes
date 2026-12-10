function flipCard(cardId) {
    const isFlipped = document.getElementById(cardId).style.transform;
    if (isFlipped) {
        document.getElementById(cardId).style.transform = "";
    } else {
        document.getElementById(cardId).style.transform = "rotateY(180deg)";
    }
}
