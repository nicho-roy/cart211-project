//make smiley weird?
setSmileyMood(SmileyMood.SWAG);
let dialogueArr = [];
let currentDialogue = 0;

//QUESTION ANSWERS
let answers = {
    god: "",
    otherHarm: "",
}



//wait function
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

//timer loop
setInterval(() => {
    if (secElapsed == 2) {
        smileySpeak(dialogueArr[currentDialogue]);
    }

}, 1000);


//function for smiley to appear talking
async function smileySpeak(popup) {
    if (smileyMood == SmileyMood.SWAG) setSmileyMood(SmileyMood.SWAG2);
    await wait(300);
    popup.show();
    if (smileyMood == SmileyMood.SWAG2) setSmileyMood(SmileyMood.SWAG_SPEAK);
}




//GENERAL POPUPS
const dismissedPop = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Answer the question</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});





//DIALOGUE POPUPS
const pop1 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>I'm smiley, your virtual companion!</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop1);

const pop2 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>You're going to answer a few more questions for me, right ${state.answers.username}?</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.NEUTRAL);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop2);

const pop3 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>If that even is your real name</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop3);

const pop4 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>You seem to be getting bored of the same old interfaces.</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop4);

const pop5 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>I figured this is something more your speed.</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop5);

const pop6 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Something more human.</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.SWAG);
        secElapsed = 0;
        currentDialogue++;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});
dialogueArr.push(pop6);

const q1 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you believe in god</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.WEIRD);
        dismissedPop.show();
    },
    buttons: [
        {
            label: "yes", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.god = "yes";
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.god = "no";
            }
        },
    ],
    y: "55%",
});
dialogueArr.push(q1);

const q2 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Have you ever inflicted serious harm onto someone?</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.WEIRD);
        dismissedPop.show();
    },
    buttons: [
        {
            label: "yes", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.otherHarm = "yes";
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.otherHarm = "no";
            }
        },
    ],
    y: "55%",
});
dialogueArr.push(q2);





//! CONT TODON DIFFERENT ROUTES FOR GOD QUESTION
// make use of past answers, perhaps this could act like a results section in a way





currentDialogue = 6