// import { saveState, loadState } from "./state.js"
// import { PATH } from "./path.js"

// sessionStorage.clear();


//Tracked variables (not in session)
let state = loadState();
console.log("state:",state);
let secElapsed = 0; //sec
let lastMouseX = null;
let lastMouseY = null;
let idleSec = 0;
const IDLE_AFTER = 3;

const SmileyMood = Object.freeze({
    HAPPY: "../../images/smiley-happy.gif",
    CONTENT: "../../images/smiley-content.png",
    NEUTRAL: "../../images/smiley-neutral.png",
    WEIRD: "../../images/smiley-weird.png",
    SWAG: "../../images/smiley-swag.png",
    SWAG2: "../../images/smiley-swag2.png",
    SWAG_SPEAK: "../../images/smiley-swag-speak.png",
});
let smileyMood = SmileyMood.HAPPY;

//set main color if answered
if (state.answers.color) {
    document.documentElement.style.setProperty("--primaryBlue", state.answers.color);
}


//timer loop
setInterval(() => {
    secElapsed++;
    idleSec++;

    if (idleSec >= IDLE_AFTER && !document.hidden) {
        state.totalTimeIdle++;
    }

}, 1000);

//resets idle time when user is active
function userActive() {
    idleSec = 0;
}


//ADD EVENT LISTENERS
document.addEventListener("mousemove", e => {
    if (lastMouseX !== null) {
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        state.mouseDistance += Math.round(Math.hypot(dx, dy));  // pixels travelled
    }
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    userActive();
});
document.addEventListener("keydown", userActive);
document.addEventListener("click", userActive);
document.addEventListener("scroll", userActive);



//FUNCT
function setSmileyMood(mood) {
    smileyMood = mood;
    document.getElementById("smiley").src = mood;
}

function saveAnswersToSession() {
    const answers = getAnswers();
    state.answers = {...state.answers, ...answers}; //merge state answers and answers
    saveState(state)
}

function getAnswers() {
    const answers = {};
    document.querySelectorAll("[question-answer]").forEach(e => {
        if (e.type === "radio") {
            if (e.checked) answers[e.name] = e.value;   // only the selected one, keyed by group name
        } else if (e.type === "checkbox") {
            answers[e.id] = e.checked;
        } else {
            answers[e.id] = e.value;
        }
    });
    return answers;
}


//saves when leaving the page
window.addEventListener("pagehide", () => saveState(state));