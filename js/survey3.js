const words = {
    cat1: ["dream", "sunlight", "hope", "morning"],
    cat2: ["cold", "silence", "rain", "grey"],
    cat3: ["friend", "together", "warm", "home"],
    cat4: ["shadow", "mirror", "watching", "static"],
};

wordPicker(document.getElementById("wordGame"), words, scores => {
    console.log(scores);   // { a: 1, b: 0, c: 1, d: 0 } etc.
});


//TODON MAKE COMPLETE


function wordPicker(container, words, onFinish) {
    const cats = Object.keys(words);        // ["cat1", "cat2", "cat3", "cat4"]
    const scores = {};
    for (const cat of cats) scores[cat] = 0;

    const rounds = words[cats[0]].length;   // number of words per category
    let round = 0;

    function showWords() {
        container.innerHTML = "";

        //if wordlist is finished, then next button
        if (round >= rounds) {
            const next = document.createElement("button");
            next.type = "button";
            next.textContent = "Next";
            next.addEventListener("click", () => {
                location.href = PATH.survey4;
            });
            container.appendChild(next);

            onFinish(scores);
            return;
        }

        // this round's 4 words: the next word from each category
        const four = cats.map(cat => ({ text: words[cat][round], cat: cat }));
        four.sort(() => Math.random() - 0.5);   // shuffle so the order isn't always the same

        for (const word of four) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = word.text;
            btn.addEventListener("click", () => {
                scores[word.cat]++;   // add 1 to that word's category
                round++;              // move on to the next 4
                showWords();
            });
            container.appendChild(btn);
        }
    }

    showWords();
}