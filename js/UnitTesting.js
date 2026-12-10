
//Get the HTML elements that we use
const sizeElement = document.getElementById("size");
const testTable = document.getElementById("Results-Table");
const leaderboardTable = document.getElementById("leaderboard-table");

function addResult(test, expected, computed) {

    const passed = expected === computed ? "Yes" : "No";

    //Add a new row to the test result table
    testTable.innerHTML +=
        "<tr><td>" + test + "</td>" +
        "<td>" + expected + "</td>" +
        "<td>" + computed + "</td>" +
        "<td>" + passed + "</td></tr>";
}

async function getData(url) {
    let response = await fetch(url);
    return await response.json();
}

//This function runs all the test when button is clicked
async function testAll() {

    testTable.innerHTML = "";
    leaderboardTable.innerHTML = "";

    // 1. Hunt List Test
    //Request the list of available treasure hunts
    const listData = await getData("https://codecyprus.org/th/api/list");
    const listResult = listData.status === "OK" ? "Success" : "Failed";
    addResult("Hunt List", "Success", listResult);

    if (listData.status === "OK" && listData.treasureHunts.length > 0) {

        const hunt = listData.treasureHunts[0];

        // 2. Start Game Test (unique name so it never clashes)
        const playerName = "TestPlayer" + Date.now();
        const gameData = await getData(
            "https://codecyprus.org/th/api/start?player=" + playerName +
            "&app=TEAMGApp-app&treasure-hunt-id=" + encodeURIComponent(hunt.uuid));
        const startResult = gameData.status === "OK" ? "Success" : "Failed";
        addResult("Start Game", "Success", startResult);

        if (gameData.status === "OK") {

            const session = gameData.session;

            // 3. Question Type Test
            const questionData = await getData(
                "https://codecyprus.org/th/api/question?session=" + session);
            const questionResult = questionData.status === "OK"
                ? "Question Received"
                : "Failed";
            addResult("Question Type", "Question Received", questionResult);



            // 4. Score Test
            const scoreData = await getData(
                "https://codecyprus.org/th/api/score?session=" + session);
            const scoreResult = scoreData.status === "OK"
                ? "Success"
                : "Failed";
            addResult("Score", "Success", scoreResult);

        } else {

            addResult("Question Type", "Success", "Not tested");
            addResult("Score", "Success", "Not tested");

        }

    } else {

        addResult("Start Game", "Success", "Not tested");
        addResult("Question Type", "Success", "Not tested");
        addResult("Score", "Success", "Not tested");

    }



    // 5. Leaderboard Test (last)
    const size = Number(sizeElement.value);
    const data = await getData(
        "https://codecyprus.org/th/test-api/leaderboard?size=" + size);

    const computed = data.status === "OK" ? data.numOfPlayers : "Failed";
    addResult("Leaderboard Size", size, computed);

    if (data.status === "OK") {
        for (let i = 0; i < data.leaderboard.length; i++) {
            leaderboardTable.innerHTML +=
                "<tr><td>" + (i + 1) + "</td>" +
                "<td>" + data.leaderboard[i].player + "</td>" +
                "<td>" + data.leaderboard[i].score + "</td></tr>";

        }
    }
}