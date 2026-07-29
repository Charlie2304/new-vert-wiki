
const allPlayers = [
    ...playersArbys,
    ...playersArbysButNotReally,
    ...vertabrae,
    ...randomsButNotReally,
    ...randoms
];


const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");

// Find the player
const player = allPlayers.find(p => p.name === playerName);

if (player) {

    // Page title
    document.title = player.name;
    const pageTitleEl = document.getElementById("pageTitle");
    if (pageTitleEl) pageTitleEl.textContent = player.name;

    const aboutHeadingEl = document.getElementById("aboutHeading");
    if (aboutHeadingEl) aboutHeadingEl.textContent = `About ${player.name}...`;

    // Display name
    const nameEl = document.getElementById("name");
    if (nameEl) nameEl.textContent = player.name;

    // Image
    document.getElementById("image").src = player.image;
    document.getElementById("image").alt = player.name;

    // Information
    const setText = (id, value, fallback) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value || fallback;
    };

    setText("username", player.username, "Unknown");
    setText("otherNames", player.otherNames, "None");
    setText("created", player.created, "Unknown");
    setText("quote", player.quote, "No quote");
    setText("bio", player.bio, "No information available.");

} else {

    document.body.innerHTML = "<h1>Player not found.</h1>";

}