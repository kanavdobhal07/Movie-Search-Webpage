// Store your API key in a constant (doesn't change)
const apiKey = "f9dd85b7";

// Add an event listener to the Search button.
// This means: when the button is clicked, run the function inside.
document.getElementById("searchBtn").addEventListener("click", () => {

    // Get the value typed into the search box.
    // .trim() removes any extra spaces from start/end.
    const title = document.getElementById("searchInput").value.trim();

    // If the input is empty, show a message and stop here.
    if (!title) {
        document.getElementById("results").innerHTML = "<p>Please enter a movie title.</p>";
        return; // exits the function early
    }

    // Call the OMDb API using fetch.
    // We build the URL with template literals: ${apiKey} and ${title} insert values.
    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&t=${title}`)
        // When the response comes back, convert it to JSON.
        .then(response => response.json())
        // Now 'data' holds the movie information (like Title, Year, Poster, etc.)
        .then(data => {
            // If the API found the movie (Response is "True"), show the details.
            if (data.Response === "True") {
                // Insert HTML into the #results div.
                // We use template literals to dynamically add movie details.
                document.getElementById("results").innerHTML = `
          <h2>${data.Title} (${data.Year})</h2>
          <img src="${data.Poster}" alt="Poster" style="width:400px;">
          <p><strong>Rating:</strong> ${data.imdbRating}</p>
          <p><strong>Genre:</strong> ${data.Genre}</p>
          <p>${data.Plot}</p>
        `;
            } else {
                // If API says no movie found, show the error message from OMDb.
                document.getElementById("results").innerHTML = `<p>${data.Error}</p>`;
            }
        })
        // If something goes wrong (like no internet), handle the error here.
        .catch(err => {
            console.error(err); // log the error to the console for debugging
            document.getElementById("results").innerHTML = "<p>Something went wrong.</p>";
        });
});
