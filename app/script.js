"use strict";

const API_BASE = "http://localhost:3000";

const getCategoriesBtn = document.getElementById("getCategoriesBtn");
const categoriesList = document.getElementById("categoriesList");
const categoryInput = document.getElementById("categoryInput");
const getJokeBtn = document.getElementById("getJokeBtn");
const jokeResult = document.getElementById("jokeResult");

const addJokeForm = document.getElementById("addJokeForm");
const newJokeCategory = document.getElementById("newJokeCategory");
const newJokeText = document.getElementById("newJokeText");
const newJokeResponse = document.getElementById("newJokeResponse");
const addJokeStatus = document.getElementById("addJokeStatus");

const statsBtn = document.getElementById("statsBtn");
const statsBody = document.getElementById("statsBody");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResults = document.getElementById("searchResults");

getCategoriesBtn.addEventListener("click", async () => {
  const res = await fetch(`${API_BASE}/jokebook/categories`);
  const categories = await res.json();
  categoriesList.innerHTML = categories.map((c) => `<li>${c}</li>`).join("");
});

getJokeBtn.addEventListener("click", async () => {
  const category = categoryInput.value.trim();
  const res = await fetch(`${API_BASE}/jokebook/joke/${encodeURIComponent(category)}`);
  const data = await res.json();
  jokeResult.textContent = data.error ? data.error : `${data.joke} — ${data.response}`;
});

addJokeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const category = newJokeCategory.value;
  const res = await fetch(`${API_BASE}/jokebook/joke/${encodeURIComponent(category)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      joke: newJokeText.value,
      response: newJokeResponse.value,
    }),
  });
  const data = await res.json();
  addJokeStatus.textContent = data.message || data.error;
});

statsBtn.addEventListener("click", async () => {
  const res = await fetch(`${API_BASE}/jokebook/stats`);
  const stats = await res.json();
  statsBody.innerHTML = Object.entries(stats)
    .map(([category, count]) => `<tr><td>${category}</td><td>${count}</td></tr>`)
    .join("");
});

searchBtn.addEventListener("click", async () => {
  const word = searchInput.value.trim();
  const res = await fetch(`${API_BASE}/jokebook/search?word=${encodeURIComponent(word)}`);
  const results = await res.json();

  if (!Array.isArray(results) || results.length === 0) {
    searchResults.innerHTML = "<li>Brak żartów pasujących do wyszukiwania</li>";
    return;
  }

  searchResults.innerHTML = results
    .map((item) => `<li>[${item.category}] ${item.joke} — ${item.response}</li>`)
    .join("");
});