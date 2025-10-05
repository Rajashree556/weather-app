/*
let apiKey = '68eb9a82e650df54c98feebbf88e20d7';
let button = document.querySelector('button');
let input = document.querySelector('input');
let pic = document.querySelector('.pic');
let cel=document.querySelector('.cel')
let city=document.querySelector('.city')
let humidity=document.querySelector('.humidity');
let wind=document.querySelector('.wind');
// Mapping of weather conditions to custom image URLs
const weatherImages = {
    "Clear": "images/clear.png",
    "Clouds": "images/clouds.png",
    "Rain": "images/rain.png",
    "Snow": "images/snow.png",
    "Thunderstorm": "images/thunderstrom.png",
    "Drizzle": "images/drizzle.png",
    "Mist": "images/mist.png",
    "Haze":"images/haze.png",
    // Add more mappings as needed
};

geoURL = (city) => {
    return `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`
}

weatherURL = (lat, lon) => {
    return `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`
}

button.addEventListener('click', () => {
    let url = geoURL(input.value); // For getting latitude and longitude of a city this url is needed
    axios.get(url)
        .then(res => {
            let data = res.data[0];
            let lat = data.lat;
            let lon = data.lon;

            return { lat, lon }
        })
        .then(data => {
            let lat = data.lat;
            let lon = data.lon;
            let url = weatherURL(lat, lon);
            console.log(url)

            axios.get(url)
                .then(res => {
                    let data = res.data;
                    console.log(data);

                    // Get the weather description
                    let weatherDescription = data.weather[0].main; // Use main for a broader category
                    let customImageUrl = weatherImages[weatherDescription] || "path/to/default-image.jpg"; // Fallback to a default image if not found

                    
                    pic.innerHTML = `
                    
                    <img src="${customImageUrl}" alt="${weatherDescription}" class="image-style">
                `;  

                // Clear previous temperature display
                 cel.innerHTML = ''; // This will remove all child elements of 'cel'
                let p=document.createElement('p')
                p.innerText= (data.main.temp- 273.15).toFixed(2) +"°C";
                cel.appendChild(p);
                p.classList.add('temperature-style');

                city.innerHTML = `
                    
                <p class="city-style">${data.name}</p>
            `;  

             humidity.innerHTML = `
             <img src="images/humidity.png" alt="Humidity" class="icon">
                        <p class="humidity-style">Humidity: ${data.main.humidity}%</p>
                    `;

                wind.innerHTML = `
                <img src="images/wind.png" alt="Wind" class="icon-style">
                        <p class="wind-style">Wind: ${data.wind.speed} m/s</p>
                    `;



                })
        })
        .catch(err => {
            console.log(err);
        })
});
*/

let apiKey = '68eb9a82e650df54c98feebbf88e20d7';
let button = document.querySelector('button');
let input = document.querySelector('input');
let pic = document.querySelector('.pic');
let cel = document.querySelector('.cel');
let city = document.querySelector('.city');
let humidity = document.querySelector('.humidity');
let wind = document.querySelector('.wind');

// Mapping of weather conditions to custom image URLs
const weatherImages = {
    "Clear": "images/clear.png",
    "Clouds": "images/clouds.png",
    "Rain": "images/rain.png",
    "Snow": "images/snow.png",
    "Thunderstorm": "images/thunderstrom.png",
    "Drizzle": "images/drizzle.png",
    "Mist": "images/mist.png",
    "Haze": "images/haze.png",
    // Add more mappings as needed
};

geoURL = (city) => {
    return `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`
}

weatherURL = (lat, lon) => {
    return `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`
}

button.addEventListener('click', () => {
    let url = geoURL(input.value); // For getting latitude and longitude of a city this url is needed
    axios.get(url)
        .then(res => {
            let data = res.data[0];
            let lat = data.lat;
            let lon = data.lon;

            return { lat, lon }
        })
        .then(data => {
            let lat = data.lat;
            let lon = data.lon;
            let url = weatherURL(lat, lon);
            console.log(url)

            axios.get(url)
                .then(res => {
                    let data = res.data;
                    console.log(data);

                    // Get the weather description
                    let weatherDescription = data.weather[0].main; // Use main for a broader category
                    let customImageUrl = weatherImages[weatherDescription] || "path/to/default-image.jpg"; // Fallback to a default image if not found

                    pic.innerHTML = `
                        <img src="${customImageUrl}" alt="${weatherDescription}" class="image-style">
                    `;

                    // Clear previous temperature display
                    cel.innerHTML = ''; // This will remove all child elements of 'cel'
                    let p = document.createElement('p');
                    p.innerText = (data.main.temp - 273.15).toFixed(2) + "°C";
                    cel.appendChild(p);
                    p.classList.add('temperature-style');

                    city.innerHTML = `
                        <p class="city-style">${data.name}</p>
                    `;

                    humidity.innerHTML = `
                        <img src="images/humidity.png" alt="Humidity" class="icon">
                        <p class="humidity-style">Humidity: ${data.main.humidity}%</p>
                    `;

                    wind.innerHTML = `
                        <img src="images/wind.png" alt="Wind" class="icon-style">
                        <p class="wind-style">Wind: ${data.wind.speed} m/s</p>
                    `;

                    // Switch between Day/Night based on weather condition
                    if (weatherDescription === "Clear" || weatherDescription === "Clouds") {
                        document.body.classList.add('day');
                        document.body.classList.remove('night');
                        removeSnowflakes();
                        removeRaindrops();
                    } else if (weatherDescription === "Rain" || weatherDescription === "Thunderstorm" || weatherDescription === "Drizzle") {
                        document.body.classList.add('night');
                        document.body.classList.remove('day');
                        removeSnowflakes();
                        createRaindrops();
                    } else if (weatherDescription === "Snow") {
                        document.body.classList.add('night');
                        document.body.classList.remove('day');
                        removeRaindrops();
                        createSnowflakes();
                    } else {
                        document.body.classList.add('night');
                        document.body.classList.remove('day');
                        removeRaindrops();
                        removeSnowflakes();
                    }
                })
        })
        .catch(err => {
            console.log(err);
        })
});

// === Snowflakes Functionality ===
function createSnowflakes() {
    for (let i = 0; i < 30; i++) {
        let flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.innerHTML = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = 5 + Math.random() * 5 + 's';
        document.body.appendChild(flake);
    }
}

function removeSnowflakes() {
    let snowflakes = document.querySelectorAll('.snowflake');
    snowflakes.forEach(flake => {
        flake.remove();
    });
}

// === Raindrops Functionality ===
function createRaindrops() {
    for (let i = 0; i < 60; i++) {
        let drop = document.createElement('div');
        drop.className = 'rain-drop';
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDuration = 0.5 + Math.random() + 's';
        document.body.appendChild(drop);
    }
}

function removeRaindrops() {
    let raindrops = document.querySelectorAll('.rain-drop');
    raindrops.forEach(drop => {
        drop.remove();
    });
}
