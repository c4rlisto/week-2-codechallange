// Connect to the server
fetch("http://localhost:3000/characters")
  .then((res) => res.json())
  .then((data) => {
    data.forEach(renderCharacter);
  });

function renderCharacter(character) {
  const container = document.getElementById("character-container");

  const card = document.createElement("div");
  card.className = "card";

  const name = document.createElement("h3");
  name.textContent = character.name;

  const img = document.createElement("img");
  img.src = character.image;
  img.alt = character.name;
  

  const votes = document.createElement("p");
  votes.textContent = `Votes: ${character.votes}`;

  // ...existing code...
  const voteBtn = document.createElement("button");
  voteBtn.textContent = "Vote";
  voteBtn.addEventListener("click", () => {
    character.votes += 1;
    votes.textContent = `Votes: ${character.votes}`;

    // PATCH request to update votes on the server
    fetch(`http://localhost:3000/characters/${character.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ votes: character.votes })
    });
  });

  card.append(name, img, votes, voteBtn);
  container.appendChild(card);
}