//make smiley weird?
setSmileyMood(SmileyMood.SWAG);

//wait function
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

//timer loop
setInterval(() => {
    if (secElapsed == 10) {
        navigator.mediaDevices.getUserMedia({ video: true });
    }

}, 1000);
