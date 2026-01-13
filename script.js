document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();


    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const feedback = document.getElementById('formFeedback');


    if (name && email) {
        feedback.style.color = "green";
        feedback.textContent = `Thank you, ${name}! Your message has been "sent" (simulated).`;
        

        this.reset();
    } else {
        feedback.style.color = "red";
        feedback.textContent = "Please fill out all fields.";
    }
});