"use strict";

const API_BASE = "http://localhost:3000";

const getCategoriesBtn = document.getElementById("getCategoriesBtn");
const categoriesList = document.getElementById("categoriesList");
const categoryInput = document.getElementById("categoryInput");
const getJokeBtn = document.getElementById("getJokeBtn");
const jokeResult = document.getElementById("jokeResult");

getCategoriesBtn.addEventListener("click", async () => {
  const res = await fetch(`${API_BASE}/jokebook/categories`);
  const categories = await res.json();
  categoriesList.innerHTML = categories.map((c) => `<li>${c}</li>`).join("");
});

getJokeBtn.addEventListener("click", async () => {
  const category = categoryInput.value.trim();
  const res = await fetch(
    `${API_BASE}/jokebook/joke/${encodeURIComponent(category)}`,
  );
  const data = await res.json();
  jokeResult.textContent = data.error
    ? data.error
    : `${data.joke} — ${data.response}`;
});
