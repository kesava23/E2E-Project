// Retrieve the user's first name from localStorage
const firstName = localStorage.getItem('firstName') || 'User';

// Display the first name in the h2 heading
document.getElementById('welcomeMessage').textContent = `Welcome, ${firstName}`;
//storing in the excel