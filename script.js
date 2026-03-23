// Typewriter effect for that high-end feel
const introText = "Hi, I'm Tinkeshwari!";
let i = 0;

function typeWriter() {
    if (i < introText.length) {
        document.getElementById("typewriter").innerHTML += introText.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    }
}

// Interaction for the Meme
let reactions = 0;
function addReaction() {
    reactions++;
    document.getElementById("count").innerText = reactions;
}

window.onload = typeWriter;
