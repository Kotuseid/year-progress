let t = document.getElementById("progress");
let title = document.getElementById("title");

let currentYear = new Date().getFullYear();
console.log(currentYear);

let o = new Date(currentYear, 0, 1, 0, 0, 0, 0);
let progress, total = 0;
if (!leap(currentYear)) {
    total = 365 * 24 * 60 * 60 * 1000;
} else {
    total = 364 * 24 * 60 * 60 * 1000;
}

function leap(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function run() {
    let d = new Date();
    let diff = d - o;
    progress = diff / total * 100;
    // console.log(progress.toFixed(5) + "%");
    t.innerText = progress.toFixed(5) + "%";
    title.innerText = "Progress: " + progress.toFixed(5) + "%";
}

setInterval(run, 500);

function copy() {
    copyToClipboard(progress.toFixed(5) + "%");
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard?.writeText(text); // Using optional chaining
        console.log("Text copied to clipboard successfully");
    } catch (err) {
        console.error("Failed to copy text: ", err);
    }
}