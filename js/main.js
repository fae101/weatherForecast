var card1= document.getElementById("card1");
var card2= document.getElementById("card2");
var card3= document.getElementById("card3");
var searchBtn= document.getElementById("searchBtn");
var inputSearch= document.getElementById("inputSearch");

const dateData= new Date(); //Fri Nov 08 2024 00:46:41 GMT+0200 (Eastern European Standard Time)

let day = dateData.getDate(); //8, day in the date
let dayNumber = dateData.getDay(); //returns 0 to 6, corresponding to: 0->sunday to 6->saturday
let dayNameArr = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let dayName = dayNameArr[dayNumber]; //to correspond each index to the day name

let monthNumber = (dateData.getMonth()); //returns 0 to 11, corresponding to: 0->Jan to 11->dec
let monthNameArr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; 
let monthName= monthNameArr[monthNumber]; //to correspond each index from monthNumber to the month name

let year = dateData.getFullYear(); //current year: 2024


console.log(dateData.getDate()+" "+dateData.getMonth());
fetchingAPI();

async function fetchingAPI(q) { //q=city name //days parameter value ranges between 1 and 14. //For forecast API 'dt' should be between today and next 14 day in yyyy-MM-dd format (i.e. dt=2010-01-01)
    var data= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=1dbbbf6fde9943c2a9c151535240511&q=${q? q: "egypt"}&days=3&aqi=no&alerts=no`)
    var today= await data.json();
    console.log(today);
    
    await displayToday(today);
    await displayTomorrow(today);
    await displayThird(today);
}

async function displayToday(arr){ //"async" to be used orderly within fetch
    var storage= "";
    storage+= `<div class="card-title">
                            <h5>${dayName}</h5>
                            <h5>${day} ${monthName} ${year}</h5>
                        </div>
                        <div class="card-content">
                            <h3>${arr.location.name}</h3>
                            <div class="w-100  text-center">
                            <img src="${arr.current.condition.icon}" alt="weather-icon" class="img-custome">
                            </div>
                            <h2 class="text-center">${arr.current.temp_c}&deg; C</h2>
                            <h4 class="text-center">${arr.forecast.forecastday[0].day.mintemp_c}&deg; C</h4>
                            <h6 class="text-center">${arr.current.condition.text}</h6>
                        </div>`; 
    card1.innerHTML=storage;
//date we got from the WeatherAPI.com interactive API explorer
//data for today
}
async function displayTomorrow(arr){ //"async" to be used orderly within fetch
    var storage= "";
    console.log(arr.forecast.forecastday[1].day.condition.icon);
    
    storage+= `<div class="card-title">
                            <h5>${dayNameArr[dayNumber+1]}</h5>
                            <h5>${day+1} ${monthName} ${year}</h5>
                        </div>
                        <div class="card-content ">
                            <h3>${arr.location.name}</h3>
                            <div class="w-100  text-center">
                            <img src="${arr.forecast.forecastday[1].day.condition.icon}"  alt="weather-icon">
                            </div>
                            <h2 class="text-center">${arr.forecast.forecastday[1].day.maxtemp_c}&deg; C</h2>
                            <h4 class="text-center">${arr.forecast.forecastday[1].day.mintemp_c}&deg; C</h4>
                            <h6 class="text-center">${arr.forecast.forecastday[1].day.condition.text}</h6>
                        </div>`; 
    card2.innerHTML=storage;
//date we got from the WeatherAPI.com interactive API explorer
//data for day2
}
async function displayThird(arr){ //"async" to be used orderly within fetch
    var storage= "";
    storage+= `<div class="card-title">
                            <h5>${dayNameArr[dayNumber+2]}</h5>
                            <h5>${day+2} ${monthName} ${year}</h5>
                        </div>
                        <div class="card-content">
                            <h3>${arr.location.name}</h3>
                            <div class="w-100  text-center">
                            <img src="${arr.forecast.forecastday[2].day.condition.icon}" alt="weather-icon">
                            </div>
                            <h2 class="text-center">${arr.forecast.forecastday[2].day.maxtemp_c}&deg; C</h2>
                            <h4 class="text-center">${arr.forecast.forecastday[2].day.mintemp_c}&deg; C</h4>
                            <h6 class="text-center">${arr.forecast.forecastday[2].day.condition.text}</h6>
                        </div>`; 
    card3.innerHTML=storage;
//date we got from the WeatherAPI.com interactive API explorer
//data for day3
}

searchBtn.addEventListener("click",()=>{   //searches when clicking on the btn only
    let city= inputSearch.value;
    fetchingAPI(city);
})

inputSearch.addEventListener("input",()=>{   //searches when typing in the input only
    let city= inputSearch.value;
    fetchingAPI(city);
})