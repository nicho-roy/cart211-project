//set name title
document.getElementById("name-title").textContent = `Tell us more ${state.answers.username}!`;

const adPopup = new Popup({
    title: "Advert",
    message: { html: `<img src="../../images/congrats.png" alt="advert">` },
    onClose: () => {  },
    buttons: [
        { label: "close", dismiss: true },
        { label: "claim", onClick: () => { stayPop.show(); setSmileyMood(SmileyMood.NEUTRAL) } }
    ],
    x: "30%",
    y: "15%",
});
//TODON CONTRADICTS WITH STAY ON TRACK
const stayPop = new Popup({
    title: "Listen user!",
    message: { html: `<p>We would <b>really</b> appreciate if you'd focus on the survey.</p>
        <p>It's due to the efforts of people like <b>you</b>, dear user, that we can help humanity prosper</p>` },
    onClose: () => { setSmileyMood(SmileyMood.HAPPY)  },
    buttons: [
        { label: "ignore", onClick: () => { weirdPopup.show(), setSmileyMood(SmileyMood.WEIRD) }},
        { label: "okay", dismiss: true },
    ],
});
const weirdPopup = new Popup({
    title: "",
    message: {
        html: `<p>...</p>` },
    onClose: () => { setSmileyMood(SmileyMood.HAPPY) },
    buttons: [
        { label: "okay", dismiss: true},
    ],
});
const finishSurveyPopup = new Popup({
    title: "Notice",
    message: { html: `<p>Please answer all quetions before continuing</p>
        <p>We are interested to learn all about you, dear user.</p>` },
    onClose: () => setSmileyMood(SmileyMood.HAPPY),
    buttons: [
        { label: "okay", dismiss: true },
    ]
});


//timer loop
setInterval(() => {
    if (secElapsed == 5) {
        adPopup.show();
    }
    // if (secElapsed == 10) {
    //     navigator.mediaDevices.getUserMedia({ video: true });
    // }

}, 1000);

