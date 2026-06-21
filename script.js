
let apiUrl ='https://www.omdbapi.com/';
let apiKey ='70b7ce3';

function getCinema() {
    let title = document.querySelector('input').value;

fetch(`${apiUrl}?t=${title}&apikey=${apiKey}`)
    .then((response) => {
        return response.json();     
    })
    .then((data) => { 
        renderCinema(data); 
    })

}

function renderCinema(film){
    document.querySelector('.desc').innerHTML = `
    <img src="${film.Poster}" alt="poster">
            <table>
                <tr>
                    <td>Year</td>
                    <td>${film.Year}</td>
                </tr>

                <tr>
                    <td>Rated</td>
                    <td>${film.Rated}</td>
                </tr>

                <tr>
                    <td>Released</td>
                    <td>${film.Released}</td>
                </tr>

                <tr>
                    <td>Runtime</td>
                    <td>${film.Runtime}</td>
                </tr>
                
                <tr>
                    <td>Genre</td>
                    <td>${film.Genre}</td>
                </tr>

                <tr>
                    <td>Director</td>
                    <td>${film.Director}</td>
                </tr>

                <tr>
                    <td>Writer</td>
                    <td>${film.Writer}</td>
                </tr>

                <tr>
                    <td>Actors</td>
                    <td>${film.Actors}</td>
                </tr>

                <tr>
                    <td>Plot</td>
                    <td>${film.Plot}</td>
                </tr>

                <tr>
                    <td>Language</td>
                    <td>${film.Language}</td>
                </tr>

                <tr>
                    <td>Country</td>
                    <td>${film.Country}</td>
                </tr>

                <tr>
                    <td>Awards</td>
                    <td>${film.Awards}</td>
                </tr>
                </table>
                `;
                document.querySelector('.bg-image').style.backgroundImage=`url(${film.poster})`;
}

document.querySelector('button').onclick = getCinema;