const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const amount = document.querySelector(".amount input");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "INR") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "NPR") {
            newOption.selected = "selected";
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    });
}

// Update flag images
const updateflag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// Conversion on button click
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amtVal = Number(amount.value);
    if (amtVal === 0 || isNaN(amtVal) || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    let fromCurr = document.querySelector("select[name='from']").value;
    let toCurr = document.querySelector("select[name='to']").value;

    // ✅ Your API link with key
    const API_KEY = "cur_live_LthnXFWjNh7UXmnnknl8uMpMMTyTEdGyFuACVK57";
    const URL = `https://api.currencyapi.com/v3/latest?apikey=${API_KEY}&base_currency=${fromCurr}&currencies=${toCurr}`;

    try {
        let response = await fetch(URL);
        let data = await response.json();

        // retrieve the rate from the returned JSON
        let rateObj = data.data[toCurr];
        if (!rateObj || !rateObj.value) throw new Error("Rate not found");

        let rate = rateObj.value;
        let finalAmount = amtVal * rate;

        msg.innerText = `${amtVal} ${fromCurr} = ${finalAmount.toFixed(2)} ${toCurr}`;
    } catch (error) {
        msg.innerText = `Conversion failed for ${toCurr}`;
        console.error(error);
    }
});
