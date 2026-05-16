var music = document.getElementById("bgMusic");
var slider = document.getElementById("volumeSlider");
var percentText = document.getElementById("percentText");
var progressBar = document.getElementById("progressBar");
var statusText = document.getElementById("statusText");

music.volume = 0.35;

slider.oninput = function() {
    music.volume = slider.value / 100;
};

window.filesTotal = 0;
window.filesNeeded = 0;

function updateProgress(percent) {
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;

    percentText.innerHTML = Math.floor(percent) + "%";
    progressBar.style.width = Math.floor(percent) + "%";
}

/* Fonctions appelées par Garry's Mod */
function GameDetails(servername, serverurl, mapname, maxplayers, steamid, gamemode) {
    if (servername) {
        statusText.innerHTML = "Connexion à " + servername;
    }
}

function SetStatusChanged(status) {
    statusText.innerHTML = status || "Chargement...";
}

function DownloadingFile(fileName) {
    statusText.innerHTML = "Téléchargement : " + fileName;
}

function SetFilesTotal(total) {
    window.filesTotal = total;
}

function SetFilesNeeded(needed) {
    window.filesNeeded = needed;

    if (window.filesTotal > 0) {
        var done = window.filesTotal - window.filesNeeded;
        var percent = (done / window.filesTotal) * 100;
        updateProgress(percent);
    }
}

/* Sécurité si GMod ne renvoie pas la progression */
var fake = 0;
setInterval(function() {
    if (window.filesTotal <= 0) {
        fake += Math.random() * 3;
        if (fake > 98) fake = 98;
        updateProgress(fake);
    }
}, 900);
