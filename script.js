function updateScoreboard(team1Score, team2Score) {
    document.getElementById('team1-score').textContent = team1Score;
    document.getElementById('team2-score').textContent = team2Score;
}

// Initial scores
let team1Score = 0;
let team2Score = 0;

// Update the scoreboard initially
updateScoreboard(team1Score, team2Score);

// Example of updating scores after a certain event (e.g., button click)
document.getElementById('hit-button').addEventListener('click', function() {
    team1Score += 1; // Increase team 1 score by 1
    updateScoreboard(team1Score, team2Score); // Update the scoreboard display
});