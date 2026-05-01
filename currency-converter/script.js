 
const base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";


const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");








for (let select of dropdowns) {
    for (currcode in countrylist) {
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if (select.name === "from" && currcode === "USD") {
            newoption.selected = "selected";
        }
        else if (select.name === "to" && currcode === "INR") {
            newoption.selected = "selected";


        }
        select.append(newoption);

    }
    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    })

}


 const updateexchangerate = async() =>{

      let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";

    }
    
      const from = fromcurr.value.toLowerCase();
    const to = tocurr.value.toLowerCase();

    const url = `${base_url}/${from}.json`;

    let response = await fetch(url);
    let data = await response.json();

    let rate = data[from][to];
    let finalamount = amtval * rate;

     msg.innerText = `${amtval} ${from.toUpperCase()} = ${finalamount} ${to.toUpperCase()}`;
     console.log(finalamount);
 




}

const updateflag = (element) => {
    let currcode = element.value;
    let countrycode = countrylist[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;

}


btn.addEventListener("click",  (evt) => {
    evt.preventDefault();
    updateexchangerate();

});

window.addEventListener("load", () =>{
    updateexchangerate();

})

 

 

 

  

  



