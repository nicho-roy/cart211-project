const terminalElement = document.getElementById("terminal");
const state = loadState();
const answers = state.answers;

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

//for typing lines on screen
async function type(text, speed, className) {
    const p = document.createElement("p");
    if (className) p.classList.add(className);
    p.classList.add("typing");
    terminalElement.appendChild(p);

    for (const char of text) {
        p.textContent += char;
        window.scrollTo(0, document.body.scrollHeight);
        await wait(speed);
    }

    p.classList.remove("typing");
    await wait(500);
}


async function showResults() {
    await type("> scan user", 60);
    await type("Scanning...", 15);
    await wait(1000);

    await type("> show answers", 60);
    await type("name:  " + answers.username, 15);
    await type("age:   " + answers.age, 15);
    await type("color: " + answers.color, 15);

    await type("> show user_meta", 60);
    await type("typing speed:    " + state.wordsPerMin + " wpm", 15);
    await type("timezone:        " + Intl.DateTimeFormat().resolvedOptions().timeZone, 15);
    await type("screen dimen:    " + screen.width + "x" + screen.height, 15);
    await type("language:        " + navigator.language, 15);
    await type("local time:      " + new Date().toLocaleTimeString(), 15);
    const onSite = Math.round((Date.now() - state.surveyStart) / 1000);
    await type("time on site:    " + onSite + " seconds", 15);
    await type("idle time:       " + state.totalTimeIdle + " seconds", 15);
    await type("mouse travelled: " + state.mouseDistance + " pixels", 15);
    await type("hesitation:      " + Math.round(state.totalTimeIdle / onSite * 100) + "%", 15);
    await type("religious:       " + answers.god, 15);
    await type("possible threat: " + answers.otherHarm, 15);

    if (answers.watched) {
        await type("> show quotes", 60);
        await type('"' + answers.watched + '"', 15, "red");
    }

    await type("> analyze", 60);
    await type("Analysis complete.", 15);
    await type("Uploading to server.", 15);
    await type(".....", 240);
    await type("Uploading Complete.", 15);
    await type("None of this required your permission.", 15, "red");
    await type("All of it was agreed to in the terms.", 15, "red");

    //leave cursor blinking
    const last = document.createElement("p");
    last.classList.add("typing");
    terminalElement.appendChild(last);

    //show popup to exit
    await wait(5000);
    endPop.show();
}


showResults();



const endPop = new Popup({
    title: "Smiley",
    message: {
        html: `
        <img id="smiley" src="../../images/smiley-happy.gif" alt="smiley" title="I'm smiley, your virtual companion :)">
        <p>We'd like to thank you for your time, valued user!</p>
        `
    },
    onClose: async () => {
        location.href = PATH.home;
        setSmileyMood(SmileyMood.WEIRD);
        await wait(1000);
    },
    buttons: [
        { label: "okay", dismiss: true },
    ],
});