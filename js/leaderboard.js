// to get things from html
const API = 'https://codecyprus.org/th/api';
const body = document.getElementById('leaderboard-body');
const message = document.getElementById('status-message');
const refreshButton = document.getElementById('refresh-button');

//read the hunt id from the url
const huntId = new URLSearchParams(window.location.search).get('hunt');

async function loadLeaderboard() {
    if (!huntId) {
        message.textContent = 'No hunt selected. Add ?hunt=ID to the address.';
        return;
    }

    message.textContent = 'Loading...';
    body.innerHTML = '';

    try {
        const response = await fetch(`${API}/leaderboard?treasure-hunt-id=${huntId}&sorted&limit=10`);
        const data = await response.json();

        data.leaderboard.forEach((p, i) => {
            const row = body.insertRow();
            row.insertCell().textContent = i + 1;
            row.insertCell().textContent = p.player;
            row.insertCell().textContent = p.score;
        });

        message.textContent = data.leaderboard.length ? '' : 'No scores yet.';
    } catch (error) {
        message.textContent = 'Could not load the leaderboard.';
    }
}

refreshButton.addEventListener('click', loadLeaderboard);
loadLeaderboard();
