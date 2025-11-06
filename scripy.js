// Simple Quiz Logic
function checkAnswer(answer) {
  const result = document.getElementById('result');
  if (answer === 'recyclable') {
    result.textContent = '✅ Correct! Plastic bottles can be recycled.';
  } else {
    result.textContent = '❌ Try again! Think about recycling.';
  }
}

// Mock Leaderboard
document.addEventListener('DOMContentLoaded', () => {
  const leaderboard = document.getElementById('leaderboard');
  if (leaderboard) {
    const players = [
      { name: 'Green Warriors', score: 120 },
      { name: 'Eco Heroes', score: 110 },
      { name: 'Planet Protectors', score: 95 }
    ];
    players.forEach(p => {
      const li = document.createElement('li');
      li.textContent = `${p.name} – ${p.score} pts`;
      leaderboard.appendChild(li);
    });
  }

  if (answer === 'recyclable') {
   result.textContent = '✅ Correct!';
   addPoints(10);  // Earn 10 points
}

  // Feedback form
  const form = document.getElementById('feedbackForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you for your feedback!');
      form.reset();
    });
  }
// ✅ DRAG & DROP SORTING
const items = document.querySelectorAll(".item");
const bins = document.querySelectorAll(".bin");

items.forEach(item => {
  item.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text", e.target.id);
  });
});

bins.forEach(bin => {
  bin.addEventListener("dragover", e => e.preventDefault());
  bin.addEventListener("drop", e => {
    const itemId = e.dataTransfer.getData("text");
    const correct = 
      (itemId === "banana" && e.target.id === "organic") ||
      (itemId === "bottle" && e.target.id === "recycle");

    if (correct) {
      e.target.style.background = "#bbffbb";
      document.getElementById("sortResult").textContent = "✅ Correct! +10 Points";
      addPoints(10);
    } else {
      document.getElementById("sortResult").textContent = "❌ Wrong bin! Try again.";
    }
  });
});

// ✅ CLICK ENERGY SAVER GAME
function turnOff(bulb) {
  if (bulb.textContent === "💡") {
    bulb.textContent = "⚫";
    addPoints(5);
    document.getElementById("bulbMsg").textContent = "Great! You saved energy!";
  }
}

});


