// Tallennetaan äänestykset localStorageen
let polls = JSON.parse(localStorage.getItem("polls")) || [
  {title: "Paras ohjelmointikieli?", options: ["JavaScript", "Python", "Java"], votes: [0,0,0]}
];

// Päivitä näkymät
function updatePolls() {
  const pollList = document.getElementById("pollList");
  const deleteSelect = document.getElementById("deletePoll");

  pollList.innerHTML = "";
  deleteSelect.innerHTML = "";

  polls.forEach((poll, index) => {
    // Lisää poistovalikkoon
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = poll.title;
    deleteSelect.appendChild(opt);

    // Luo lista
    const item = document.createElement("div");
    item.className = "list-group-item";

    item.innerHTML = `
      <div class="d-flex justify-content-between">
        <strong>${poll.title}</strong>
        <button class="btn btn-sm btn-primary" data-bs-toggle="collapse" data-bs-target="#poll${index}">Näytä</button>
      </div>
      <div id="poll${index}" class="collapse mt-2">
        <form onsubmit="vote(event, ${index})">
          ${poll.options.map((opt, i) => `
            <div class="form-check">
              <input type="radio" name="vote${index}" id="opt${index}_${i}" value="${i}" class="form-check-input" required>
              <label class="form-check-label" for="opt${index}_${i}">${opt}</label>
            </div>
          `).join("")}
          <button type="submit" class="btn btn-success btn-sm mt-2">Äänestä</button>
        </form>
        <div class="mt-3">
          <h6>Tulokset:</h6>
          <ul id="results${index}">${renderResults(index)}</ul>
        </div>
      </div>
    `;
    pollList.appendChild(item);
  });

  localStorage.setItem("polls", JSON.stringify(polls));
}

// Renderöi tulokset
function renderResults(index) {
  const poll = polls[index];
  return poll.options.map((opt, i) =>
    `<li>${opt}: ${poll.votes[i]} ääntä</li>`
  ).join("");
}

// Äänestä
function vote(event, index) {
  event.preventDefault();
  const form = event.target;
  const choice = form.querySelector("input[name='vote" + index + "']:checked").value;
  polls[index].votes[choice]++;
  updatePolls();
}

// Luo äänestys
document.getElementById("createPollForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const option1 = document.getElementById("option1").value;
  const option2 = document.getElementById("option2").value;
  polls.push({title, options: [option1, option2], votes: [0,0]});
  e.target.reset();
  updatePolls();
});

// Poista äänestys
document.getElementById("deletePollForm").addEventListener("submit", e => {
  e.preventDefault();
  const index = document.getElementById("deletePoll").value;
  polls.splice(index, 1);
  updatePolls();
});

// Alustetaan
updatePolls();
