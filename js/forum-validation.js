function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value.trim();
    const description = document.getElementById("description").value.trim();
    const genderChecked = document.querySelector('input[name="gender"]:checked');

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!name) {
      alert("Please enter your name.");
      return false;
    }

    if (!email || !emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (!genderChecked) {
      alert("Please select your gender.");
      return false;
    }

    if (!topic) {
      alert("Please enter a topic.");
      return false;
    }

    if (!description || description.length < 10) {
      alert("Please enter a description (at least 10 characters).");
      return false;
    }

    // ✅ Show thank you message
    const messageDiv = document.getElementById("thankYouMessage");
    messageDiv.textContent = "Thank you! Your forum entry has been submitted successfully.";
    messageDiv.style.display = "block";

    // ✅ Reset the form (optional)
    document.getElementById("forumForm").reset();

    return false; // Prevent actual form submission
}