alert("ok");

const button = document.getElementById("get-location-button");

async function getData(lat,long){

    const promise=await fetch(
        `http://api.weatherapi.com/v1/current.json?key=d473a5932fac477f972162003261305&q=${lat},${long}&aqi=yes`
        );
        return await promise.json();
    }

async function gotLocation(position) {
    const result = await getData(position.coords.latitude,position.coords.longitude);
    console.log(result);
}

function failedToGet(){
    console.log("Failed to get location");
}

button.addEventListener("click", async () => {
    navigator = navigator.geolocation.getcurrentPosition(gotLocation,failedToGet)

    });