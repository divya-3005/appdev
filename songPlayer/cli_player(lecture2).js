const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const folder = "./songs";
let songs = [];

function openFolder() {
    songs = fs.readdirSync(folder);

    songs.forEach((song, index) => {
        console.log(`${index}. ${song}`);
    });

    console.log("\nEnter song number:");
}

function playSong(index) {
    const song = songs[index];

    console.log(`▶ Playing: ${song}`);

    const songPath = path.join(folder, song);

    spawn("afplay", [songPath]);
}

openFolder();

process.stdin.on("data", (input) => {
    const number = Number(input.toString().trim());

    playSong(number);
});