//set color of nav bar to selected color
document.documentElement.style.setProperty("--primaryBlue", state.answers.color);
//set name title
document.getElementById("name-title").textContent = `Tell us more ${state.answers.username}!`;

const adPopup = new Popup({
    title: "Advert",
    message: { html: `<img src="../../images/virus.gif" alt="advert">` },
    onClose: () => { benefactorsPopup.show(); setSmileyMood(SmileyMood.NEUTRAL) },
    buttons: [
        { label: "close", dismiss: true },
        { label: "Visit", onClick: () => { location.href = PATH.home } } //!TODO make path to bebenfactors
    ],
    x: "15%",
    y: "15%",
});
//TODON CONTRADICTS WITH STAY ON TRACK
const benefactorsPopup = new Popup({
    title: "Listen user!",
    message: { html: `<p>We would <b>really</b> appreciate if you'd check out our benefactors.</p>
        <p>It's due to them and people like <b>you</b>, dear user, that we can do what we do best!</p>` },
    onClose: () => { weirdPopup.show(), setSmileyMood(SmileyMood.WEIRD) },
    buttons: [
        { label: "close", dismiss: true },
        { label: "Visit", onClick: () => { location.href = PATH.home } } //!TODO make path to bebenfactors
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

