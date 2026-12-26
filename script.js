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

const habitsContainer = document.getElementById("habits-container");

const habitInput = document.getElementById("habit-input");
const habitError = document.getElementById("habit-error");
const addHabitBtn = document.getElementById("add-habit-btn");
const emojiPicker = document.getElementById("emoji-picker");
const customEmojiInput = document.getElementById("custom-emoji");

const doneTodayElement = document.getElementById("done-today");
const totalHabitsElement = document.getElementById("total-habits");

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

let selectedEmoji = "📚";
const defaultHabits = [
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
    }
];

const fallbackQuotes = [
    {
        quote: "Small steps every day lead to big results.",
        author: "Unknown"
    },
    {
        quote: "Great things take time.",
        author: "Unknown"
    },
    {
        quote: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    }
];

function loadHabits() {
    try {
        const savedHabits = localStorage.getItem("habits");
        if (savedHabits) {
            return JSON.parse(savedHabits);
        }
        return defaultHabits;
    } catch (error) {
        console.log("Error loading habits:", error);
        return defaultHabits;
    }
}

let habits = loadHabits();

function saveHabits() {
    try {
        localStorage.setItem("habits", JSON.stringify(habits));
    } catch (error) {
        console.log("Error saving habits:", error);
    }
}

function getTodayDate() {
    return new Date().toLocaleDateString("en-CA");
}

function renderHabits() {
    habitsContainer.innerHTML = "";

    if (habits.length === 0) {
        habitsContainer.innerHTML = `<div class="empty-state">
            <h3>No habits yet! 🎯</h3>
            <p>Start building better habits by adding your first habit.</p>
        </div>`;
        updateStats();
        return;
    }

    const result = habits.map((item) => {
        const isCompleted = item.completedDates.includes(getTodayDate());
        return `<article class="habit-card" data-id="${item.id}">
            <span class="habit-icon">${item.emoji}</span>
            <h3>${item.name}</h3>
            <p>🔥 7 Days Streak</p>
            <button type="button" class="complete-btn ${isCompleted ? "completed" : ""}">
                ${isCompleted ? "Completed ✓" : "Complete"}
            </button>
            <button type="button" class="delete-btn">
                Delete
            </button>
        </article>`;
    });
    habitsContainer.innerHTML = result.join("")
    updateStats();
}
renderHabits();

function showFallbackQuote() {
    const randomIndex = Math.floor(
        Math.random() * fallbackQuotes.length
    );

    const fallback = fallbackQuotes[randomIndex];

    quoteText.textContent = fallback.quote;
    quoteAuthor.textContent = `- ${fallback.author}`;
}

function addHabit() {
    const habitName = habitInput.value.trim();
    const finalEmoji = customEmojiInput.value.trim() || selectedEmoji;
    if (!habitName) {
        habitError.textContent = "Please enter a habit name.";
        return;
    }

    const isDuplicate = habits.some((item) => {
        return item.name.toLowerCase() === habitName.toLowerCase();
    });

    if (isDuplicate) {
        habitError.textContent = "This habit already exists!";
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: habitName,
        emoji: finalEmoji,
        completedDates: []
    };

    habits.push(newHabit);

    saveHabits();
    renderHabits();

    habitInput.value = "";
    customEmojiInput.value = "";
    habitError.textContent = "";
}

function updateStats() {
    const today = getTodayDate();

    const completedCount = habits.filter((item) => {
        return item.completedDates.includes(today);
    }).length;

    const totalCount = habits.length;

    doneTodayElement.textContent = `${completedCount}/${totalCount}`;
    totalHabitsElement.textContent = totalCount;
}

async function fetchQuote() {
    try {
        quoteText.textContent = "Loading...";

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );
        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }
        const data = await response.json();

        quoteText.textContent = data.quote;
        quoteAuthor.textContent = `- ${data.author}`;

    } catch (error) {
        console.log("Error fetching quote:", error);
        showFallbackQuote();
    }
}

habitInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addHabit();
    }
});

habitInput.addEventListener("input", () => {
    habitError.textContent = "";
});

emojiPicker.addEventListener("click", (event) => {
    const button = event.target.closest(".emoji-option");

    if (!button) return;

    selectedEmoji = button.dataset.emoji;

    document.querySelectorAll(".emoji-option").forEach((item) => {
        item.classList.remove("selected");
    });

    button.classList.add("selected");
});

addHabitBtn.addEventListener("click", addHabit)

habitsContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".delete-btn");

    if (!button) return;
    const card = button.closest(".habit-card");
    const habitId = Number(card.dataset.id);

    const confirmDelete = confirm("Are you sure you want to delete this habit?");

    if (!confirmDelete) return;

    habits = habits.filter((item) => item.id !== habitId);

    saveHabits();
    renderHabits();
});

habitsContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".complete-btn");

    if (!button) return;
    const card = button.closest(".habit-card");
    const habitId = Number(card.dataset.id);

    const habit = habits.find((item) => item.id === habitId);

    const today = getTodayDate();
    if (habit.completedDates.includes(today)) {
        habit.completedDates = habit.completedDates.filter(
            (date) => date !== today
        );
    } else {
        habit.completedDates.push(today);
    }

    saveHabits();
    renderHabits();
});

fetchQuote();