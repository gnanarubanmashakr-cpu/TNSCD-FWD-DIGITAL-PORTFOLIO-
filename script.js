const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const query = document.getElementById('query').value;

    // You can add code here to send the form data to your server or email
    console.log(`Name: ${name}, Email: ${email}, Query: ${query}`);
});