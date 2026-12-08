
// Location: get the position, send it to the API now and then every 2 minutes
// The session ID comes from the URL (question.html?session=...)
const locationSessionID = new URLSearchParams(window.location.search).get("session");

// The location is sent every 2 minutes (in milliseconds)
const UPDATE_TIME = 2 * 60 * 1000;

const locationElement = document.getElementById("locationMessage");

// Show a message to the player (red for errors, green when everything is fine)
function showLocationMessage(message, color) {
    if (locationElement) {
        locationElement.innerHTML = message;
        locationElement.style.color = color;
    }
}

// Send the location data to the API (this promise always finishes, even on errors)
function sendLocationToAPI(lat, lng) {
    const url =
        "https://codecyprus.org/th/api/location?session=" +
        encodeURIComponent(locationSessionID) +
        "&latitude=" +
        encodeURIComponent(lat) +
        "&longitude=" +
        encodeURIComponent(lng);

    return fetch(url)
        .then(response => response.json())
        .then(jsonObject => {
            if (jsonObject.status === "OK") {
                showLocationMessage("Location updated at " + new Date().toLocaleTimeString(), "green");
            } else {
                showLocationMessage("Unable to update your location.", "red");
            }
        })
        .catch(() => {
            showLocationMessage("Could not reach the server. Check your internet connection.", "red");
        });
}

// Runs when the browser finds the location
function sendLocation(position) {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    return sendLocationToAPI(lat, lng);
}

// Runs when the browser cannot find the location
function locationError(error) {
    if (error.code === error.PERMISSION_DENIED) {
        showLocationMessage("Location permission was denied. Please allow location in your browser settings.", "red");
    } else if (error.code === error.POSITION_UNAVAILABLE) {
        showLocationMessage("Your position is not available right now. Check your GPS or signal.", "red");
    } else if (error.code === error.TIMEOUT) {
        showLocationMessage("Finding your location took too long. It will try again in 2 minutes.", "red");
    } else {
        showLocationMessage("Something went wrong while finding your location.", "red");
    }
}

const locationOptions = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };

// Ask the browser for the position and send it
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(sendLocation, locationError, locationOptions);
    } else {
        showLocationMessage("Your browser does not support location.", "red");
    }
}

// Send a fresh location straight away, used just before an answer is submitted
function sendLocationNow() {
    return new Promise(resolve => {
        let settled = false;
        const finish = () => {
            if (!settled) {
                settled = true;
                clearTimeout(fallbackTimer);
                resolve();
            }
        };
        
        const fallbackTimer = setTimeout(() => {
            showLocationMessage("Finding your location took too long. It will try again in 2 minutes.", "red");
            finish();
        }, 10000); // 10 seconds timeout

         if (!navigator.geolocation) {
            showLocationMessage("Your browser does not support location.", "red");
            finish();
            return;
        }
        

        if (!navigator.geolocation) {
            showLocationMessage("Your browser does not support location.", "red");
            resolve();
            return;
        }
        navigator.geolocation.getCurrentPosition(
            position => {
                sendLocation(position).catch(() => {}).finally(finish);
            },
            error => {
                locationError(error);
                finish();
            },
            locationOptions
        );
    });
}

// Start the updates: send now, then every 2 minutes
let locationIntervalID = null;

function stopLocationUpdates() {
    if (locationIntervalID !== null) {
        clearInterval(locationIntervalID);
        locationIntervalID = null;
    }
}

if (locationSessionID) {
    getLocation();
    locationIntervalID = setInterval(getLocation, UPDATE_TIME);
}
