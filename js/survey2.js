//set color of nav bar to selected color
document.documentElement.style.setProperty("--primaryBlue", state.answers.color);
//set name title
document.getElementById("name-title").textContent = `Tell us more ${state.answers.username}!`;

//popup ad
const adPopup = new Popup({
    title: "Advert",
    message: { html: `<img src="../../images/virus.gif" alt="advert">` },
    buttons: [
        { label: "close", onClick: () => { benefactorsPopup.show(); setSmileyMood(SmileyMood.NEUTRAL) } },
        { label: "Visit", onClick: () => { location.href = PATH.home } } //!TODO make path to bebenfactors
    ],
    x: "15%",
    y: "15%",
});

const benefactorsPopup = new Popup({
    title: "Listen user!",
    message: { html: `<p>We would <b>really</b> appreciate if you'd check out our benefactors.</p>
        <p>It's due to them and people like <b>you</b>, dear user, that we can do what we do best!</p>` },
    buttons: [
        { label: "close", onClick: () => { weirdPopup.show(), setSmileyMood(SmileyMood.WEIRD) } },
        { label: "Visit", onClick: () => { location.href = PATH.home } } //!TODO make path to bebenfactors
    ],
});

const weirdPopup = new Popup({
    title: "",
    message: {
        html: `<p>...</p>` },
    buttons: [
        { label: "okay", onClick: () => { setSmileyMood(SmileyMood.HAPPY) } },
    ],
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

