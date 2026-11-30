//find root for script, since github pages breaks links
const BASE = new URL("../", document.currentScript.src).pathname;

const PATH = {
    home: BASE + "index.html",
    survey1: BASE + "pages/survey1",
    survey2: BASE + "pages/survey2",
    survey3: BASE + "pages/survey3",
    survey4: BASE + "pages/survey4",
    survey5: BASE + "pages/survey5",
    results: BASE + "pages/results",

}