let selectOptions = document.querySelectorAll(".options select");
let btn = document.querySelector("form button");
let msg = document.querySelector(".msg");

for (let options of selectOptions) {
  for (let codes in countryList) {
    let newOptions = document.createElement("option");
    newOptions.innerText = codes;
    newOptions.value = codes;
    if (options.name === "From" && codes === "USD") {
      newOptions.selected = "selected";
    } else if (options.name === "To" && codes === "PKR") {
      newOptions.selected = "selected";
    }
    options.append(newOptions);
  }

  options.addEventListener("change", (evt) => {
    flagFunc(evt.target);
  });
}

const flagFunc = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector("form input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = "1";
    amount.value = 1
  }

  let fromCurr = document.querySelector("#from select").value;
  let toCurr = document.querySelector("#to select").value;

  const URL = `https://api.frankfurter.dev/v2/rate/${fromCurr}/${toCurr}`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data.rate;
  let finalAmount = amtVal * rate

  msg.innerText = `${amtVal} ${fromCurr} = ${finalAmount} ${toCurr}`
});