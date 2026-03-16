const input = document.querySelector("#search");
const results = document.querySelector("#results");

let timer;

input.addEventListener("input", () => {

  clearTimeout(timer);

  timer = setTimeout(() => {
    searchMovies(input.value);
  }, 400);

});

async function searchMovies(query){

  if(query.length < 3){
    results.innerHTML = "";
    return;
  }

  try{

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=26b5d14b&s=${query}`
    );

    if(!response.ok){
      throw new Error("Network error");
    }

    const data = await response.json();

    if(data.Response === "False"){
      results.innerHTML = "<p>Nothing found</p>";
      return;
    }

    displayMovies(data.Search);

  }

  catch(error){

    results.innerHTML = "<p>Something went wrong</p>";
    console.error(error);

  }

}

function displayMovies(movies){

  results.innerHTML = "";

  movies.forEach(movie => {

    const card = document.createElement("div");

    card.classList.add("movie");

    card.innerHTML = `
      <img src="${movie.Poster}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <p>${movie.Type}</p>
    `;

    results.appendChild(card);

  });

}