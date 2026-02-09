function getData() {
    let userCity = (document.getElementById("userCity").value).toUpperCase();
    fetch
        (`https://api.aladhan.com/v1/timingsByCity?city=${userCity}&country=pakistan&method=1`).then(function (response) {
            return response.json()
        })
        .then(function (response) {
            console.log(response)
            document.querySelector(".box2").classList.add("show");

            document.getElementById("output").innerHTML = `
            <h1>${userCity}</h1>
            <p>${response.data.date.gregorian.date}</p>
            <ul>
                <li><span>Fajr</span><span>${response.data.timings.Fajr}</span></li>
                <li><span>Dhuhr</span><span>${response.data.timings.Dhuhr}</span></li>
                <li><span>Asr</span><span>${response.data.timings.Asr}</span></li>
                <li><span>Maghrib</span><span>${response.data.timings.Maghrib}</span></li>
                <li><span>Isha</span><span>${response.data.timings.Isha}</span></li>
            </ul>
        `;

        })
        .catch(function (error) {
            alert("Something went wrong");
            console.log(error);
        })
}


