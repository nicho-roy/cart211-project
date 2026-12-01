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

//for queueing a next dialogue option
function queueNext(...popups) {
    dialogueArr.splice(currentDialogue + 1, 0, ...popups);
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



//GENERAL DIALGUE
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


const pop4 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>You're probably getting bored of the same old interfaces.</p>`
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


const pop5 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>I figured this is something more your speed,</p>`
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

const endPop = new Popup({
    title: "Smiley",
    message: {
        html: `<p>It's thanks to you, valued user, that The Dolus Foundation can help humanity prosper.</p>`
    },
    onClose: () => {
        state.answers = { ...state.answers, ...answers };
        saveState(state);
        location.href = PATH.results;
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
    y: "55%",
});




//QUESTIONS
const god1 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you believe in god?</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.WEIRD);
        dismissedPop.show();
    },
    buttons: [
        {
            label: "yes", onClick: () => {
                queueNext(god2); 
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

const god2 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you believe that you have acted righteously during your time on this earth?</p>`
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
                answers.righteous = "yes";
            }
        },
        {
            label: "no", onClick: () => {
                queueNext(god3); 
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.righteous = "no";
            }
        },
    ],
    y: "55%",
});

const god3 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you belive that god is justfied in wiping your soul like the stain it is on his kingdom?</p>`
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
                answers.justified = "yes";
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.justified = "no";
            }
        },
    ],
    y: "55%",
});


const harm1 = new Popup({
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
                queueNext(harm2); 
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.otherHarm = "yes";
            }
        },
        {
            label: "no", onClick: () => {
                queueNext(harm3); 
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
                answers.otherHarm = "no";
            }
        },
    ],
    y: "55%",
});

const harm2 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>God will enact what is just.</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const harm3 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Have you ever wished harm upon someone else?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                queueNext(harm4); 
                setSmileyMood(SmileyMood.NEUTRAL);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const harm4 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Quit the performance.</p>`
    },
    onClose: () => {
        setSmileyMood(SmileyMood.WEIRD);
        dismissedPop.show();
    },
    buttons: [
        {
            label: "okay", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});


const safe0 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Are you alone right now?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const safe1 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you feel safe at this given moment?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const safe2 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Would anyone notice if you stopped responding?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});


const safe3 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you fear for the safety of your loved ones?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const safe4 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Are you aware that you overlooked the terms?</p>`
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
            }
        },
        {
            label: "no", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});

const safe5 = new Popup({
    title: "Smiley",
    message: {
        html: `<p>Do you consent to the retrieval of you personal information?</p>`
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
            }
        },
        {
            label: "yes", onClick: () => {
                setSmileyMood(SmileyMood.SWAG);
                secElapsed = 0;
                currentDialogue++;
            }
        },
    ],
    y: "55%",
});
















//! CONT TODON DIFFERENT ROUTES FOR GOD QUESTION
// make use of past answers, perhaps this could act like a results section in a way



// currentDialogue = 6



//DIALOGUE POPUPS
dialogueArr.push(pop1);
dialogueArr.push(pop2);
dialogueArr.push(pop3);
dialogueArr.push(pop4);
dialogueArr.push(pop5);
dialogueArr.push(pop6);

//questions start
dialogueArr.push(god1); //belive in god?
//to be queued
// dialogueArr.push(god2);
// dialogueArr.push(god3);

//harm onto someone?
dialogueArr.push(harm1);

//safety
dialogueArr.push(safe0);
dialogueArr.push(safe1);
dialogueArr.push(safe2);
dialogueArr.push(safe3);
dialogueArr.push(safe4);
dialogueArr.push(safe5);




//end
dialogueArr.push(endPop);

