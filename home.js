// Grab DOM elements
const issueForm = document.getElementById("issueForm");
const moodInput = document.getElementById("mood");
const saveMood = document.getElementById("saveMood");
const moodHistory = document.getElementById("moodHistory");
const issuesHistory = document.getElementById("issuesHistory");

// Check if user is "registered/logged in"
// Example: store a flag in localStorage when user registers/logs in
const isRegistered = localStorage.getItem("isRegistered"); // "true" if registered

// =================== ISSUE FORM SUBMISSION ===================
issueForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!isRegistered) {
    alert("Please register or log in first to submit an issue!");
    window.location.href = "register.html"; // redirect to register page
    return;
  }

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

// =================== MOOD TRACKER ===================
saveMood.addEventListener("click", async () => {
  const mood = moodInput.value;

  if (!mood) return alert("Please enter your mood!");

  if (!isRegistered) {
    alert("Please register or log in first to save your mood!");
    window.location.href = "register.html";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood })
    });

    const data = await res.json();
    alert(data.message || "Mood saved successfully");

    if (res.ok) {
      moodInput.value = "";
      loadMoods();
    }
  } catch (err) {
    console.error(err);
    alert("Server not responding");
  }
});

// =================== LOAD HISTORIES ===================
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
    issuesHistory.innerHTML = "<p>Could not load issues</p>";
  }
};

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
    moodHistory.innerHTML = "<p>Could not load moods</p>";
  }
};

// Initial load (optional if you want to display existing issues/moods)
loadIssues();
loadMoods();
