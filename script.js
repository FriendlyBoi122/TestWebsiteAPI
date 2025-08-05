const form = document.querySelector("form");
const submit = document.querySelector("button");

const imageContainer = document.getElementById("image-container");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    getYodaTranslation(form.question.value);

});

async function getYodaTranslation(question) {
    
    const response = await fetch("https://api.funtranslations.com/translate/yoda.json", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "text=" + encodeURIComponent(question)
    });
    const data = await response.json();


    document.getElementById("user-question").textContent = question;
    document.getElementById("yoda-answer").textContent = data.contents.translated;

    console.log(data);
    //document.getElementById("response").innerHTML = data.contents.translated;
    //document.getElementById("answer").innerHTML = data.contents.translated;
}

async function getCatPictures() {
    const response = await fetch("https://api.thecatapi.com/v1/images/search?limit=10");
    const data = await response.json();

    const images = imageContainer.querySelectorAll("img");
    images.forEach((img, i) => {
        if (data[i]) {
            img.src = data[i].url;
        }
    });
}

getCatPictures();

submit.onclick = function(event) {
    event.preventDefault();
    getYodaTranslation(form.question.value);
}