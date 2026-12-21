function analyzeSentence() {

    let sentence = document.getElementById("sentence").value;

    let characters = sentence.length;
    let words = sentence.trim().split(/\s+/).filter(word => word !== "").length;

    let vowels = 0;
    let consonants = 0;
    let digits = 0;
    let special = 0;

    for (let i = 0; i < sentence.length; i++) {

        let ch = sentence[i].toLowerCase();

        if ("aeiou".includes(ch)) {
            vowels++;
        }

        else if (ch >= "a" && ch <= "z") {
            consonants++;
        }

        else if (ch >= "0" && ch <= "9") {
            digits++;
        }

        else if (ch !== " ") {
            special++;
        }
    }

    document.getElementById("result").innerHTML =
        "Number of Characters: " + characters + "<br>" +
        "Number of Words: " + words + "<br>" +
        "Number of Vowels: " + vowels + "<br>" +
        "Number of Consonants: " + consonants + "<br>" +
        "Number of Digits: " + digits + "<br>" +
        "Number of Special Characters: " + special;
}