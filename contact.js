document
  .getElementById("contactForm")
  .addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          mobile,
          email,
          message
        })
      }
    );

    const data = await response.json();

    alert(data.message);
});