console.log("Welcome to CineVerse!");

// Search on Current Page
function searchContent() {

    let input = document.getElementById("searchInput");
    let cards = document.querySelectorAll(".card");
    let message = document.getElementById("noResults");

    if (!input) return;

    let searchValue = input.value.toLowerCase().trim();
    let found = 0;

    cards.forEach(function (card) {

        let cardText = card.innerText.toLowerCase();

        if (cardText.includes(searchValue)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    if (message) {
        message.style.display = found === 0 ? "block" : "none";
    }
}


// Search from Home Page and Current Page
function handleSearch() {

    let cards = document.querySelectorAll(".card");

    // If cards are present, search on the current page
    if (cards.length > 0) {
        searchContent();
    }

    // Otherwise, search all category pages
    else {
        searchAllContent();
    }

}


// Search Movies, Anime and Web Series from Home Page
async function searchAllContent() {

    let input = document.getElementById("searchInput");
    let searchValue = input.value.toLowerCase().trim();

    if (searchValue === "") {
        alert("Please enter something to search!");
        return;
    }

    let pages = [
        "movies.html",
        "anime.html",
        "series.html"
    ];

    try {

        for (let page of pages) {

            let response = await fetch(page);

            if (!response.ok) {
                continue;
            }

            let html = await response.text();

            let parser = new DOMParser();
            let doc = parser.parseFromString(html, "text/html");

            let cards = doc.querySelectorAll(".card");

            for (let card of cards) {

                let cardText = card.textContent.toLowerCase();

                if (cardText.includes(searchValue)) {

                    window.location.href =
                        page + "?search=" + encodeURIComponent(searchValue);

                    return;
                }
            }

        }

        alert("No results found!");

    } catch (error) {

        alert("Search could not work. Please run the website using Live Server.");

        console.log(error);

    }

}


// Search using Enter Key
let searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function (event) {

        if (event.key === "Enter") {
            handleSearch();
        }

    });

}


// Automatically show search result on category page
let searchQuery = new URLSearchParams(window.location.search).get("search");

if (searchQuery && searchInput) {

    searchInput.value = searchQuery;

    searchContent();

}
