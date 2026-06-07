const journalInput = document.getElementById("journalInput");
const saveJournal = document.getElementById("saveJournal");
const entriesDiv = document.getElementById("entries");

const token = localStorage.getItem('token'); // JWT token from login

// Load entries from backend
const loadEntries = async () => {
    const response = await fetch('http://localhost:5000/api/journal', {
        headers: { 'Authorization': token }
    });
    const entries = await response.json();
    entriesDiv.innerHTML = "";
    entries.reverse().forEach(e => {
        const div = document.createElement("div");
        div.classList.add("entry");
        const date = new Date(e.date).toLocaleDateString();
        div.textContent = `${date}: ${e.text}`;
        entriesDiv.appendChild(div);
    });
};

// Save new entry to backend
saveJournal.addEventListener("click", async () => {
    const text = journalInput.value.trim();
    if (!text) return alert("Please write something!");

    const response = await fetch('http://localhost:5000/api/journal', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token
        },
        body: JSON.stringify({ text })
    });
    const data = await response.json();
    alert(data.message);
    journalInput.value = "";
    loadEntries();
});

loadEntries();
