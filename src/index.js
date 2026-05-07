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
  const locationError = document.querySelector(".wrapper + span.error");

  searchInput.addEventListener("input", () => {
    if (searchInput.validity.valid) {
      locationError.textContent = ""; // Remove the message content
      locationError.className = "error"; // Removes the `active` class
    } else {
      // If there is still an error, show the correct error
      showError();
    }
  });

  subBtn.addEventListener("click", (e) => {
    if (!searchInput.validity.valid) {
      // display an appropriate error message
      showError();
      // prevent form submission
      e.preventDefault();
    } else {
      subBtn.disabled = true;
      e.preventDefault();

      console.log(retrieveWeather(searchInput.value));
      retrieveWeather(searchInput.value)
        .then((result) => {
          renderValues(result);
          subBtn.disabled = false;
        })
        .catch(() => {
          locationError.textContent = "Please enter a valid location";
          subBtn.disabled = false;
        });
    }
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
  changeBackground(dataObject.days[0].temp);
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

function changeBackground(temp) {
  const body = document.querySelector("body");

  if (temp < 60) {
    body.style.backgroundColor = "rgb(3,93," + temp * 2 + ")";
  } else {
    body.style.backgroundColor = "rgb(" + temp * 2 + ",3,28)";
  }
}

function showError() {
  const location = document.getElementById("location");
  const locationError = document.querySelector(".wrapper + span.error");

  if (location.validity.valueMissing) {
    // If empty
    locationError.textContent = "You need to enter a location.";
  } else if (location.validity.typeMismatch) {
    // If it's not valid text,
    locationError.textContent = "Entered value needs to be text.";
  } else if (location.validity.tooShort) {
    // If the value is too short,
    locationError.textContent = `Location should be at least ${location.minLength} characters; you entered ${location.value.length}.`;
  }
  // Add the `active` class
  locationError.className = "error active";
}

searchLocation();
