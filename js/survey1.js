//construct popups
const testPopup = new Popup({
    title: "Test",
    message: "test message",
    buttons: [
        { label: "okay" },
        { label: "next", onClick: () => location.href = PATH.survey2 }
    ],
    x: "50%",
    y: 500,
});
//TODON CONTRADICTS WITH BEFACTORS
const adPopup = new Popup({
    title: "Advert",
    message: { html: `<img src="../../images/virus.gif" alt="advert">` },
    buttons: [
        { label: "close", dismiss: true },
        { label: "Visit", onClick: () => { stayOnTrackPopup.show(); setSmileyMood(SmileyMood.NEUTRAL) } }
    ],
});
const stayOnTrackPopup = new Popup({
    title: "Notice",
    message: { html: `<p>stay on track</p>` },
    onClose: () => setSmileyMood(SmileyMood.HAPPY),
    buttons: [
        { label: "okay", dismiss: true },
    ]
});
const finishSurveyPopup = new Popup({
    title: "Notice",
    message: {
        html: `<p>Please answer all quetions before continuing</p>` },
    onClose: () => setSmileyMood(SmileyMood.HAPPY),
    buttons: [
        { label: "okay", dismiss: true },
    ]
});


//timer loop
setInterval(() => {
    if (secElapsed == 10) {
        adPopup.show();
    }

}, 1000);