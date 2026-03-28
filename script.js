function changeColor() {
    let gender = document.getElementById("gender").value;

    if (gender === "male") {
        document.body.style.background = "linear-gradient(135deg, #cce5ff, #ffffff)";
    } else if (gender === "female") {
        document.body.style.background = "linear-gradient(135deg, #ffcce5, #ffffff)";
    }
}

function suggest() {
    let gender = document.getElementById("gender").value;
    let place = document.getElementById("place").value;
    let body = document.getElementById("body").value;

    let title = "";
    let desc = "";
    let img = "";

    if (gender === "male" && place === "university") {
        title = "لوك جامعي مريح 👕";
        desc = "جينز + تيشيرت بسيط";
        img = "https://i.imgur.com/1X6hF.jpg";
    }

    if (gender === "male" && place === "party") {
        title = "لوك حفلة أنيق 👔";
        desc = "قميص + بنطلون كلاسيك";
        img = "https://i.imgur.com/3ZQ3Z.jpg";
    }

    if (gender === "female" && place === "university") {
        title = "لوك جامعي أنيق 👚";
        desc = "جينز + بلوزة";
        img = "https://i.imgur.com/5X3hF.jpg";
    }

    if (gender === "female" && place === "party") {
        title = "لوك حفلة رائع 👗";
        desc = "فستان أنيق";
        img = "https://i.imgur.com/8Y2hF.jpg";
    }

    if (body === "pear") {
        desc += " - يفضل إبراز الجزء العلوي";
    }

    document.getElementById("title").innerText = title;
    document.getElementById("description").innerText = desc;
    document.getElementById("image").src = img;

    document.getElementById("result").style.display = "block";
}