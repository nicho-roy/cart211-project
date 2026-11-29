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
const adPopup = new Popup({
    title: "Advert",
    message: { html: `<img src="../../images/virus.gif" alt="advert">` },
    buttons: [
        { label: "close" },
        { label: "Visit", onClick: () => { stayOnTrackPopup.show(); setSmileyMood(SmileyMood.NEUTRAL) } }
    ],
});
const stayOnTrackPopup = new Popup({
    title: "Notice",
    message: { html: `<p>stay on track</p>` },
    buttons: [
        { label: "okay", onClick: () => setSmileyMood(SmileyMood.HAPPY) },
    ]
});
const finishSurveyPopup = new Popup({
    title: "Notice",
    message: { html: `<b>Please answer all quetions before continuing</b>` },
    buttons: [
        { label: "okay", onClick: () => setSmileyMood(SmileyMood.HAPPY) },
    ]
});

//timer loop
setInterval(() => {
    if (secElapsed == 10) {
        adPopup.show();
    }

}, 1000);