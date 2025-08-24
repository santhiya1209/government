/*navbar1*/
function toggleNavbar() {
            var x = document.querySelector(".nav-links");
            var y = document.querySelector(".nav-icons");
            var z = document.querySelector(".navbar");
            if (x.style.display === "flex") {
                x.style.display = "none";
                y.style.display = "none";
                z.classList.remove("responsive");
            } else {
                x.style.display = "flex";
                y.style.display = "flex";
                z.classList.add("responsive");
            }
        }
/*registration*/
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const stepContents = document.querySelectorAll('.step-content');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove 'active' class from all nav items and content
      navItems.forEach(nav => nav.classList.remove('active'));
      stepContents.forEach(content => content.classList.remove('active'));
      
      // Add 'active' class to the clicked nav item
      item.classList.add('active');
      
      // Show the corresponding step content
      const targetId = item.getAttribute('href').substring(1);
      document.getElementById(targetId).classList.add('active');
    });
  });
});

/*form*/
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Basic validation example
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;

    if (fullName === "" || email === "" || dob === "") {
        alert("Please fill in all required fields.");
        return;
    }

    // You can add more complex validation here
    // For example, email format validation, date validation, etc.

    alert("Form submitted successfully!"); // Or send data to a server
    this.reset(); // Clear the form after submission
});
/*faq*/
document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');
    const viewAllButton = document.querySelector('.view-all-faqs');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const arrow = question.querySelector('.arrow');

            answer.classList.toggle('show');
            arrow.classList.toggle('down');
            arrow.classList.toggle('up');
        });
    });

    viewAllButton.addEventListener('click', () => {
        const faqAnswers = document.querySelectorAll('.faq-answer');
        const arrows = document.querySelectorAll('.arrow');
        const allShown = Array.from(faqAnswers).every(answer => answer.classList.contains('show'));

        faqAnswers.forEach(answer => {
            if (allShown) {
                answer.classList.remove('show');
            } else {
                answer.classList.add('show');
            }
        });

        arrows.forEach(arrow => {
            if (allShown) {
                arrow.classList.remove('up');
                arrow.classList.add('down');
            } else {
                arrow.classList.remove('down');
                arrow.classList.add('up');
            }
        });

        viewAllButton.textContent = allShown ? 'View All FAQs' : 'Hide All FAQs';
    });
});