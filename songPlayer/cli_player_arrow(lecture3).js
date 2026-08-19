const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const folder = "./songs";

let songs = [];
let userSelectionIndex = 0;

function openFolder() {
    console.clear();

    songs = fs.readdirSync(folder);

    songs.forEach((song, index) => {
        if (index === userSelectionIndex) {
            console.log(`> ${index}. ${song}`);
        } else {
            console.log(`  ${index}. ${song}`);
        }
    });

    console.log("\n↑ ↓ to select | Enter to play | Ctrl+C to exit");
}

function playSong(index) {
    const song = songs[index];

    if (!song) {
        return;
    }

    console.log(`\n▶ Playing: ${song}`);

    const songPath = path.join(folder, song);

    spawn("afplay", [songPath]);
}

process.stdin.setRawMode(true);

openFolder();

process.stdin.on("data", (rawUserInput) => {
    if (rawUserInput[0] === 0x03) {
        process.exit(0);
    }
    if (rawUserInput[0] === 0x0D) {
        playSong(userSelectionIndex);
        return
    }

    if (rawUserInput[0] === 0x1b && rawUserInput[1] === 0x5b) {

        if (rawUserInput[2] === 0x41) {
            userSelectionIndex = Math.max(
                0,
                userSelectionIndex - 1
            );
        }
        if (rawUserInput[2] === 0x42) {
            userSelectionIndex = Math.min(
                songs.length - 1,
                userSelectionIndex + 1
            );
        }
    }

    openFolder();
});