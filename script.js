// ==========================================================
// Habitly - Week 2
// Your JavaScript starts here.
//
// Plan for this week:
//   1. Create a habits array and a render function
//   2. Add and delete habits
//   3. Complete today + live summary + localStorage
//   4. Daily quote card (fetch)
//
// Tip: get today's date as YYYY-MM-DD in your local time:
//   new Date().toLocaleDateString('en-CA')
// ==========================================================


const habits = [
    {
        id: 1,
        name: "Read Books",
        emoji: "📚",
        completedDates: []
    },
    {
        id: 2,
        name: "Exercise",
        emoji: "🏃",
        completedDates: []
    },
    {
        id: 3,
        name: "Drink Water",
        emoji: "💧",
        completedDates: []
    },
    {
        id: 4,
        name: "Learn Coding",
        emoji: "💻",
        completedDates: []
    },
    {
        id: 5,
        name: "Meditation",
        emoji: "🧘",
        completedDates: []
    },
    {
        id: 6,
        name: "Typing",
        emoji: "⌨️",
        completedDates: []
    }
];

const habitsContainer = document.getElementById("habits-container");

function renderHabits() {
    habitsContainer.innerHTML = "";

    const result = habits.map((item) => {
        return `
        <article class="habit-card">
            <span class="habit-icon">${item.emoji}</span>
            <h3>${item.name}</h3>
            <p>🔥 12 Days Streak</p>
            <button type="button">Complete</button>
        </article>
        `;
    });
    habitsContainer.innerHTML = result.join("")
}

renderHabits();
