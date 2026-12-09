
/* =====================================
   1. USER FEEDBACK
===================================== */

// Get the feedback form
const feedbackForm = document.getElementById("feedbackForm");

// Get the message area
const feedbackMessage = document.getElementById("feedbackMessage");

// When the user submits the form
if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get the user's feedback
        const feedback = document.getElementById("userFeedback").value;

        // Check if the user entered feedback
        if (feedback.trim() === "") {

            feedbackMessage.textContent = "Please enter your feedback first.";

        } else {

            feedbackMessage.textContent =
                "Thank you! Your feedback has been received.";

            // Clear the input field
            feedbackForm.reset();
        }

    });
}
