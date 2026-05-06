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

async function searchLocation() {
  const subBtn = document.querySelector("button");
  const searchInput = document.querySelector("#location");

  subBtn.addEventListener("click", (e) => {
    subBtn.disabled = true;
    e.preventDefault();
    console.log(retrieveWeather(searchInput.value));
    retrieveWeather(searchInput.value).then((result) => {
      renderValues(result);
      subBtn.disabled = false;
    });
  });
}

function renderValues(dataObject) {
  changeTitle(dataObject.address);
  changeTemp(dataObject.days[0].temp);
  changeConditions(dataObject.days[0].conditions);
  changeHumidity(dataObject.days[0].humidity);
  changeDescription(dataObject.days[0].description);
  changeWind(dataObject.days[0].windspeed);
  changeSunset(dataObject.days[0].sunset);
}

function changeTitle(location) {
  const title = document.querySelector("h1");

  title.textContent = location;
}

function changeTemp(temp) {
  const tempText = document.querySelector("#temp");

  tempText.textContent = temp;
}

function changeConditions(cond) {
  const conditionsText = document.querySelector("#cond");

  conditionsText.textContent = cond;
}

function changeHumidity(humi) {
  const humidityText = document.querySelector("#humi");

  humidityText.textContent = humi;
}

function changeDescription(desc) {
  const descriptionText = document.querySelector("#desc");

  descriptionText.textContent = desc;
}

function changeWind(wind) {
  const windText = document.querySelector("#wind");

  windText.textContent = wind;
}

function changeSunset(suns) {
  const sunsetText = document.querySelector("#suns");

  sunsetText.textContent = suns;
}

searchLocation();
