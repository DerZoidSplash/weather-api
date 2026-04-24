let api_key = 'b043d6e377adbc0efcf6efc182b78b62';
let city = "Toronto";

let weatherCard = {
    Clear: "img/card-clear-sky.jpg",
    Clouds: "img/card-cloudy.jpg",
    Rain: "img/card-rain.jpg",
    Drizzle: "img/card-drizzle.jpg",
    Thunderstorm: "img/card-thunder.jpg",
    Snow: "img/card-snow.jpg",
    Mist: "img/card-mist.jpg"
    };

const backgroundVideo = {
    Clear: "video/bg-clear-sky.mp4",
    Clouds: "video/bg-cloudy.mp4",
    Rain: "video/bg-rain.mp4",
    Drizzle: "video/bg-rain.mp4",
    Thunderstorm: "video/bg-thunder.mp4",
    Snow: "video/bg-snow.mp4",
    Mist: "video/bg-mist.mp4"
    };

// fetches weather data
window.onload = getData;

// pulls the data
async function getData() {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${api_key}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    // temperature (rounded)
    let temp = document.querySelector('#temp');
    temp.innerHTML = Math.round(data.list[0].main.temp) + '&deg;C';

    // weather condition (goes off of description for more variety when there are clouds)
    const weatherMain = data.list[0].weather[0].main;
    const weatherDesc = data.list[0].weather[0].description;

    // get correct video depending on description
    const videoPath = getVideo(weatherMain, weatherDesc);
    const imagePath = getImage(weatherMain, weatherDesc);

    // update video
    const video = document.getElementById("bg-video");

    if (video.getAttribute("src") !== videoPath) {
        video.src = videoPath;
    }

    // update image
    const weatherImg = document.getElementById("weather-img");
    weatherImg.src = imagePath;
    weatherImg.alt = weatherDesc;
}

// video function
function getVideo(main, desc) {
    if (main === "Clouds") {
        if (desc === "few clouds") {
            return "video/bg-sun-cloud.mp4";
        }
        if (desc === "overcast clouds") {
            return "video/bg-cloudy.mp4";
        }
        return "video/bg-cloudy.mp4";
    }

    switch(main) {
        case "Clear":
            return "video/bg-clear-sky.mp4";
        case "Rain":
        case "Drizzle":
            return "video/bg-rain.mp4";
        case "Thunderstorm":
            return "video/bg-thunder.mp4";
        case "Snow":
            return "video/bg-snow.mp4";
        case "Mist":
        case "Fog":
        case "Haze":
            return "img/bg-mist.mp4";
        default:
            return "video/default.mp4";
    }
}

// image function
function getImage(main, desc) {
    if (main === "Clouds") {
        if (desc === "few clouds") {
            return "img/card-sun-cloud.jpg";
        }
        if (desc === "overcast clouds") {
            return "img/card-cloudy.jpg";
        }
        return "img/card-cloudy.jpg";
    }

    switch(main) {
        case "Clear":
            return "img/card-clear-sky.jpg";
        case "Rain":
            return "img/card-rain.jpg";
        case "Drizzle":
            return "img/card-drizzle.jpg";
        case "Thunderstorm":
            return "img/card-thunder.jpg";
        case "Snow":
            return "img/card-snow.jpg";
        case "Mist":
        case "Fog":
        case "Haze":
            return "img/card-mist.jpg";
        default:
            return "img/card-default.jpg";
    }
}