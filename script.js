// Currency + Country Code List
const country_list = {
    "USD": "US",
    "INR": "IN",
    "EUR": "EU",
    "GBP": "GB",
    "JPY": "JP",
    "AUD": "AU",
    "CAD": "CA"
};

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");

// Load dropdown currencies with flags
for (let currency in country_list) {
    fromSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
    toSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
}

// Default values
fromSelect.value = "INR";
toSelect.value = "USD";

// Display default flags
updateFlag(fromSelect, fromFlag);
updateFlag(toSelect, toFlag);

// Update flag on change
fromSelect.addEventListener("change", () => updateFlag(fromSelect, fromFlag));
toSelect.addEventListener("change", () => updateFlag(toSelect, toFlag));

// Flag update function
function updateFlag(select, imgTag) {
    const currency = select.value;
    const countryCode = country_list[currency];
    imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Swap Button Action
document.getElementById("swapBtn").addEventListener("click", () => {
    let temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;

    updateFlag(fromSelect, fromFlag);
    updateFlag(toSelect, toFlag);
});

// Convert Currency
document.getElementById("convertBtn").addEventListener("click", convertCurrency);

async function convertCurrency() {
    const amount = document.getElementById("amount").value;
    const from = fromSelect.value;
    const to = toSelect.value;

    if (amount === "" || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    const url = `https://api.exchangerate-api.com/v4/latest/${from}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const rate = data.rates[to];
        const result = amount * rate;

        document.getElementById("result").innerText =
            `Converted Amount: ${result.toFixed(2)} ${to}`;

    } catch (error) {
        alert("Error fetching exchange rates!");
    }
}
