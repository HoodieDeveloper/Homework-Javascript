const apiUrl = "https://api.tvmaze.com/shows/30/episodes";

const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");

async function loadMovies() {
    tableBody.innerHTML = "";
    message.style.color = "green";
    message.innerHTML = "Loading data...";

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            message.style.color = "red";
            message.innerHTML = "No movie data found.";
            return;
        }

        message.innerHTML = "Data loaded successfully.";

        data.forEach(function(movie, index) {
            let movieName = movie.name || "No name";
            let movieType = movie.type || "N/A";
            let airDate = movie.airdate || "N/A";
            let time = movie.runtime || "N/A";
            let rating = movie.rating && movie.rating.average ? movie.rating.average : "N/A";

            let imageUrl = "https://via.placeholder.com/170x95?text=No+Image";

            if (movie.image && movie.image.medium) {
                imageUrl = movie.image.medium;
            }

            let row = `
                <tr>
                    <td class="text-center">${index + 1}</td>

                    <td>${movieName}</td>

                    <td class="text-center">${movieType}</td>

                    <td class="text-center">
                        <img src="${imageUrl}" class="movie-img" alt="${movieName}">
                    </td>

                    <td class="text-center">${airDate}</td>

                    <td class="text-center">${time}</td>

                    <td class="text-center">${rating}</td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });

    } catch (error) {
        message.style.color = "red";
        message.innerHTML = "Error loading data. Please check your internet or API link.";
        console.log(error);
    }
}