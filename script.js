// document.addEventListener('DOMContentLoaded', function() {
//     // Smooth scroll for navigation links
//     const navLinks = document.querySelectorAll('nav a[href^="#"]');

//     navLinks.forEach(link => {
//         link.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             let targetId = this.getAttribute('href');
//             let targetElement = document.querySelector(targetId);
            
//             if (targetElement) {
//                 targetElement.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'start'
//                 });
//             }
//         });
//     });
// });
document.getElementById('contact').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevents default submission

  // Collect form data
  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    document.getElementById('form-status').innerText = 'All fields are required.';
    return;
  }
  // You can add more checks (email regex, etc.)

  // Submit to backend or third-party email service (example: EmailJS, Formspree)
  // Example: using EmailJS (requires account)
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    from_name: name,
    from_email: email,
    message: message
  }).then(function(response) {
    document.getElementById('form-status').innerText = 'Message sent successfully!';
  }, function(error) {
    document.getElementById('form-status').innerText = 'Failed to send message.';
  });
});