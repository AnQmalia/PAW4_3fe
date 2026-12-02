"use strict";

import express from "express";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");

  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  
  next();
});

let categories = ["funnyJoke", "lameJoke"];

let funnyJoke = [
  {
    joke: "Dlaczego komputer poszedł do lekarza?",

    response: "Bo złapał wirusa!",
  },

  {
    joke: "Dlaczego komputer nie może być głodny?",

    response: "Bo ma pełen dysk!",
  },

  {
    joke: "Co mówi jeden bit do drugiego?",

    response: "„Trzymaj się, zaraz się przestawiamy!”",
  },
];

let lameJoke = [
  {
    joke: "Dlaczego programiści preferują noc?",

    response: "Bo w nocy jest mniej bugów do łapania!",
  },

  {
    joke: "Jak nazywa się bardzo szybki programista?",

    response: "Błyskawiczny kompilator!",
  },
];

function getJokes(category) {
  let number = 0;

  if (category === "funnyJoke") {
    number = funnyJoke.length;

    return funnyJoke[Math.floor(Math.random() * number)];
  } else {
    number = lameJoke.length;

    return lameJoke[Math.floor(Math.random() * number)];
  }
}

app.get("/jokebook/categories", function (req, res) {
  res.json(categories);
});

app.get("/jokebook/stats", (req, res) => {
  res.json({
    funnyJoke: funnyJoke.length,
    lameJoke: lameJoke.length,
  });
});

app.get("/jokebook/search", (req, res) => {
  const word = typeof req.query.word === "string" ? req.query.word.trim().toLowerCase() : "";

  if (!word) {
    return res.json([]);
  }

  const allJokes = [
    ...funnyJoke.map((item) => ({ category: "funnyJoke", ...item })),
    ...lameJoke.map((item) => ({ category: "lameJoke", ...item })),
  ];

  const matches = allJokes.filter(
    (item) =>
      item.joke.toLowerCase().includes(word) ||
      item.response.toLowerCase().includes(word)
  );

  return res.json(matches);
});

app.get("/jokebook/joke/:category", function (req, res) {
  if (
    req.params["category"] === "funnyJoke" ||
    req.params["category"] === "lameJoke"
  ) {
    res.json(getJokes(req.params["category"]));
  } else {
    res
      .status(400)
      .json({ error: "no jokes for category " + req.params["category"] });
  }
});

// Dane przechowywane są w pamięci operacyjnej (RAM) procesu Node.js
// POST - dodawanie nowego żartu
app.post("/jokebook/joke/:category", function (req, res) {
  const category = req.params.category;
  const { joke, response } = req.body ?? {};

  // Sprawdzenie kategorii
  if (category !== "funnyJoke" && category !== "lameJoke") {
    return res.status(400).json({
      error: "no jokes for category " + category,
    });
  }

  // Sprawdzenie danych JSON
  if (
    typeof joke !== "string" ||
    !joke.trim() ||
    typeof response !== "string" ||
    !response.trim()
  ) {
    return res.status(400).json({
      error: "joke and response must be non-empty strings",
    });
  }

  const newJoke = { joke, response };

  // Dodanie żartu do odpowiedniej tablicy
  if (category === "funnyJoke") {
    funnyJoke.push(newJoke);
  } else {
    lameJoke.push(newJoke);
  }

  return res.status(201).json({
    message: "Joke added successfully",
  });
});

app.use(express.static("public"));

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT);