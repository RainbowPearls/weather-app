// http://api.weatherapi.com/v1/current.json?key=6c86b01e87ad4c9183780123260306 &q=Dhaka&aqi=no

const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".location");
const dateAndTimeField = document.querySelector(".date_time");
const conditionField = document.querySelector(".condition");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");

let target = "Dhaka";

form.addEventListener("submit", searchForLocation);

async function fetchResults(targetLocation) {

    try {

        const url =
        `https://api.weatherapi.com/v1/current.json?key=6c86b01e87ad4c9183780123260306&q=${targetLocation}&aqi=no`;

        const res = await fetch(url);

        const data = await res.json();

        console.log(data);

        if(data.error){
            alert("Location not found!");
            return;
        }

        const locationName = data.location.name;
        const localTime = data.location.localtime;
        const temp = data.current.temp_c;
        const condition = data.current.condition.text;

        updateDetails(
            temp,
            locationName,
            localTime,
            condition
        );

    }
    catch(error){
        console.log(error);
        alert("Something went wrong!");
    }
}

function updateDetails(
    temp,
    locationName,
    localTime,
    condition
){

    temperatureField.innerHTML = `${temp}°C`;

    locationField.innerHTML = locationName;

    const date = new Date(localTime);

    const formattedDateTime =
        date.toLocaleString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit"
        });

    dateAndTimeField.innerHTML =
        formattedDateTime;

    conditionField.innerHTML =
        condition;
}

function searchForLocation(e){

    e.preventDefault();

    target = searchField.value.trim();

    if(target !== ""){
        fetchResults(target);
    }
}

fetchResults(target);