// to get things from html
const API = 'https://codecyprus.org/th/api';
const body = document.getElementById('leaderboard-body');
const message = document.getElementById('status-message');
const refreshButton = document.getElementById('refresh-button');

//read the session id from the url
const sessionId = new URLSearchParams(window.location.search).get('session');

async function loadLeaderboard() {
    if (!sessionId) {
        message.textContent = 'No game found. Finish a hunt first.';
        return;
    }

    message.textContent = 'Loading...';
    body.innerHTML = '';

    try {
        const response = await fetch(`${API}/leaderboard?session=${encodeURIComponent(sessionId)}&sorted&limit=10`);
        const data = await response.json();
        data.status !== 'OK' && (message.textContent = 'Could not load the leaderboard.');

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
