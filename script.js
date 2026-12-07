
// HOMEFINDER WEBSITE JAVASCRIPT


// 1. HOUSE SEARCH FUNCTION

function searchHouses() {

    let location = document
        .getElementById("location")
        .value.toLowerCase().trim();

    let houses = document.querySelectorAll(".house-card");

    let found = 0;

    houses.forEach(function(house) {

        let houseLocation =
            house.dataset.location.toLowerCase();

        if (
            location === "" ||
            houseLocation.includes(location)
        ) {

            house.style.display = "block";
            found++;

        } else {

            house.style.display = "none";

        }

    });

    let noResults =
        document.getElementById("noResults");

    if (noResults) {

        noResults.style.display =
            found === 0 ? "block" : "none";

    }

}


// 2. CONTACT OWNER USING WHATSAPP

function contactOwner(houseName) {

    // Change this to the real owner's WhatsApp number
    let phoneNumber = "94771234567";

    let message =
        "Hello! I am interested in renting " +
        houseName +
        ". Please provide more details.";

    let whatsappLink =
        "https://wa.me/" +
        phoneNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappLink, "_blank");

}


// 3. CLEAR SEARCH

function clearSearch() {

    document.getElementById("location").value = "";

    let houses =
        document.querySelectorAll(".house-card");

    houses.forEach(function(house) {

        house.style.display = "block";

    });

    let noResults =
        document.getElementById("noResults");

    if (noResults) {

        noResults.style.display = "none";

    }

}


// 4. ENTER KEY SEARCH

document.addEventListener("DOMContentLoaded", function() {

    let searchInput =
        document.getElementById("location");

    if (searchInput) {

        searchInput.addEventListener("keypress", function(event) {

            if (event.key === "Enter") {

                searchHouses();

            }

        });

    }

    console.log("HomeFinder Website Loaded Successfully!");

});
