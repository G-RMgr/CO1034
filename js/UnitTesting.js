
//Get the HTML elements that we use
const sizeElement = document.getElementById("size");
const testTable = document.getElementById("Results-Table");
const leaderboardTable = document.getElementById("leaderboard-table");

function appendRow(table, cells) {
    const tr = document.createElement("tr");
    for (const cell of cells) {
        const td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
    }
    table.appendChild(tr);
}

        
function addResult(test, expected, computed) {

    const passed = expected === computed ? "Yes" : "No";

    appendRow(testTable, [test, expected, computed, passed]);

    async function getData(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                return { status: "ERROR", errorMessage: "HTTP error " + response.status };
            }
            return await response.json();
        } catch (error) {

            return { status: "ERROR", errorMessage: error.message || "Network error" };
        }
    }

    //This function runs all the test when button is clicked
    async function testAll() {

        testTable.innerHTML = "";
        leaderboardTable.innerHTML = "";

        // 1. Hunt List Test
        //Request the list of available treasure hunts
        const listData = await getData("https://codecyprus.org/th/api/list");
        const listResult = listData.status === "OK" ? "Success" : "Failed";
        addResult("Hunt List (/list)", "Success", listResult);

        if (listData.status === "OK" && Array.isArray(listData.treasureHunts) && listData.treasureHunts.length > 0) {

            const hunt = listData.treasureHunts[0];

            // 2. Start Game Test 
            const playerName = "TestPlayer" + Date.now();
            const startURL = "https://codecyprus.org/th/api/start?player=" + playerName +
                "&app=TEAMGApp-app&treasure-hunt-id=" + encodeURIComponent(hunt.uuid);
            const gameData = await getData(startURL);
            const startResult = gameData.status === "OK" ? "Success" : "Failed";

            addResult("Start Game", "Success", startResult);

            if (gameData.status === "OK" && gameData.session) {

                const session = gameData.session;

                // 3. Question Type Test
                const questionData = await getData(
                    "https://codecyprus.org/th/api/question?session=" + session);
                const questionResult = questionData.status === "OK" ? "Success" : "Failed";
                addResult("Question Fetch (/question)", "Success", questionResult);

                // 4. Score Test
                const scoreData = await getData(
                    "https://codecyprus.org/th/api/score?session=" + session);
                const scoreResult = scoreData.status === "OK" ? "Success" : "Failed";
                addResult("Score (/score)", "Success", scoreResult);


                // 5. Location Test
                const locationData = await getData(
                    "https://codecyprus.org/th/api/location?session=" + encodeURIComponent(session) + "&latitude=0&longitude=0");
                const locationResult = locationData.status === "OK" ? "Success" : "Failed";
                addResult("Location (/location)", "Success", locationResult);


            } else {

                addResult("Question Fetch (/question)", "Success", "Not tested");
                addResult("Score (/score)", "Success", "Not tested");
                addResult("Location (/location)", "Success", "Not tested");
            }

        } else {

            addResult("Start Game", "Success", "Not tested");
            addResult("Question Fetch (/question)", "Success", "Not tested");
            addResult("Score (/score)", "Success", "Not tested");
            addResult("Location (/location)", "Success", "Not tested");

        }

        // 6. Leaderboard Boundry Test size = 0
        const zeroData = await getData(
            "https://codecyprus.org/th/test-api/leaderboard?size=0");

        const zeroComputed = zeroData.status === "OK" ? zeroData.numOfPlayers : "Failed";
        addResult("Leaderboard (Size=0)", 0, zeroComputed);

        // 7. Error Handling Test (No invalid session appears as OK)

        const badSessionData = await getData(
            "https://codecyprus.org/th/api/score?session=invalid-session=Invalid Session Test");
        const invalidRejected = badSessionData.status === "OK" ? "Success" : "Failed";
        addResult("Invalid Session Error Handling", "Failed", invalidRejected);


        // 8. User-Config Test 

        const rawSize = Number(sizeElement?.value || 5);
        const size = Number.isFinite(rawSize) ? Math.max(0, Math.floor(rawSize)) : 5;
        const Data = await getData(
            "https://codecyprus.org/th/test-api/leaderboard?size=" + size);
        const computed = data.status === "OK" ? data.numOfPlayers : "Failed";
        addResult("Leaderboard (User-Config Size)", size, computed);




        if (data.status === "OK") {
            for (let i = 0; i < data.leaderboard.length; i++) {
                const entry = data.leaderboard[i];
                appendRow(leaderboardTable, [i + 1, entry.player, entry.score]);
            }
        }
    }
}