// =================== DASHBOARD.JS ===================

// Grab DOM elements
const issueForm = document.getElementById("issueForm");
const moodInput = document.getElementById("mood");
const moodValue = document.getElementById("moodValue");
const saveMood = document.getElementById("saveMood");
const moodHistory = document.getElementById("moodHistory");
const issuesHistory = document.getElementById("issuesHistory");

// =================== MOOD SLIDER UPDATE ===================
moodInput.addEventListener("input", () => {
  moodValue.textContent = moodInput.value;
});

// =================== ISSUE FORM SUBMISSION ===================
issueForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const type = document.getElementById("type").value;
  const severity = document.getElementById("severity").value;
  const description = document.getElementById("description").value;

  try {
    const res = await fetch("http://localhost:5000/api/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, severity, description })
    });

    const data = await res.json();
    alert(data.message || "Issue submitted successfully");

    if (res.ok) {
      issueForm.reset();
      loadIssues();
    }
  } catch (err) {
    console.error(err);
    alert("Server not responding");
  }
});

// =================== MOOD TRACKER SUBMISSION ===================
saveMood.addEventListener("click", async () => {
  const mood = moodInput.value;

  if (!mood) return alert("Please select your mood!");

  try {
    const res = await fetch("http://localhost:5000/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood })
    });

    const data = await res.json();
    alert(data.message || "Mood saved successfully");

    if (res.ok) {
      moodInput.value = 5;
      moodValue.textContent = 5;
      loadMoods();
    }
  } catch (err) {
    console.error(err);
    alert("Server not responding");
  }
});

// =================== LOAD ISSUES ===================
const loadIssues = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/issues");
    const issues = await res.json();

    issuesHistory.innerHTML = "";
    issues.reverse().forEach(issue => {
      const div = document.createElement("div");
      div.textContent = `${new Date(issue.date).toLocaleDateString()} - ${issue.type} (${issue.severity}): ${issue.description}`;
      div.classList.add("history-item");
      issuesHistory.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    issuesHistory.innerHTML = "<p>Could not load issues</p>";
  }
};

// =================== LOAD MOODS ===================
const loadMoods = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/mood");
    const moods = await res.json();

    moodHistory.innerHTML = "";
    moods.reverse().forEach(m => {
      const div = document.createElement("div");
      div.textContent = `${new Date(m.date).toLocaleDateString()}: Mood ${m.mood}`;
      div.classList.add("history-item");
      moodHistory.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    moodHistory.innerHTML = "<p>Could not load moods</p>";
  }
};

// =================== INITIAL LOAD ===================
loadIssues();
loadMoods();
