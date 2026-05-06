import "./style.css";

async function retrieveWeather(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=976UAGJ72H6EMURGGJDFHQ5VW`,
    );
    const weatherData = await response.json();

    return weatherData;
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

function searchLocation() {
  const subBtn = document.querySelector("button");
  const searchInput = document.querySelector("#location");

  subBtn.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(retrieveWeather(searchInput.value));
  });
}

searchLocation();
