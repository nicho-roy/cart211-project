//make smiley weird?
setSmileyMood(SmileyMood.CONTENT);

//words per min counter
const box = document.getElementById("long-ans");
let startTime = null;

box.addEventListener("input", () => {
    if (startTime === null) {
        startTime = Date.now();
    }

    const text = box.value.trim();
    const wordCount = text === "" ? 0 : text.split(/\s+/).length;
    const minutes = (Date.now() - startTime) / 60000;

    state.wordsPerMin = Math.round(wordCount / minutes);
    saveState(state);
});


//timer loop
setInterval(() => {
    if (secElapsed == 10) {
        navigator.mediaDevices.getUserMedia({ video: true }); //TODON TWEAK THIS BEHAVIOUR
    }

}, 1000);


const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
//end of page sequence
async function executePopupSequence() {
    setSmileyMood(SmileyMood.WEIRD);
    await wait(3000);
    //main slew
    popupSpam(600,200,50,"../../images/eye2.jpg");
    await(800);
    popupSpam(300, 100, 200, "../../images/eye1.jpg");
    await wait(200)
    popupSpam(1200, 500, 150, "../../images/eye2.jpg");
    popupSpam(100, 400, 25, "../../images/eye1.jpg");
    await wait(100);
    popupSpam(1000, 50, 25, "../../images/eye2.jpg");

    //little
    await wait(500);
    popupSpam(200, 50, 5, "../../images/eye2.jpg");
    await wait(1000);
    popupSpam(800, 300, 5, "../../images/eye2.jpg");
    
    await wait(7000);
    nextPopup.show();

}

//popop spam function
async function popupSpam(startX,startY,amt,imgSrc) {
    let x = startX;
    let y = startY;
    let incr = 10;
    for (let i = 0; i < amt; i++) {
        const popup = new Popup({
            title: "",
            message: {
                html: `<img src=${imgSrc}>`
            },
            buttons: [
                { label: "okay", dismiss: true },
            ],
            x: x,
            y: y,
        });
        popup.show();
        x += incr;
        y += incr;
        await wait(50);
    }
}


//popups
const finishSurveyPopup = new Popup({
    title: "Notice",
    message: {
        html: `<p>Please answer all quetions before continuing</p>
        <p>We are interested to learn all about you, dear user.</p>` },
    onClose: () => setSmileyMood(SmileyMood.CONTENT),
    buttons: [
        { label: "okay", dismiss: true },
    ]
});

const eyePopup = new Popup({
    title: "",
    message: {
        html: `<img src="../../images/eye2.jpg">` },
    onClose: () => setSmileyMood(SmileyMood.CONTENT),
    buttons: [
        { label: "okay", dismiss: true },
    ]
});


const nextPopup = new Popup({
    title: "",
    message: {
        html: `<p>Do you feel it yet?</p>`
    },
    onClose: () => location.href = PATH.survey5,
    buttons: [
        { label: "yes", dismiss: true },
    ]
});

