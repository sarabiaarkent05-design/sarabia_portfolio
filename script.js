// Responsive Navbar Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
	navLinks.classList.toggle('active');
	menuToggle.classList.toggle('open');
});

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-links a').forEach(link => {
	link.addEventListener('click', function(e) {
		e.preventDefault();
		const target = document.querySelector(this.getAttribute('href'));
		if (target) {
			window.scrollTo({
				top: target.offsetTop - 70,
				behavior: 'smooth'
			});
			navLinks.classList.remove('active');
			menuToggle.classList.remove('open');
		}
	});
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.about, .projects, .contact, .project-card');
const revealOnScroll = () => {
	const windowHeight = window.innerHeight;
	revealElements.forEach(el => {
		const elementTop = el.getBoundingClientRect().top;
		if (elementTop < windowHeight - 100) {
			el.style.opacity = 1;
			el.style.transform = 'translateY(0)';
			el.style.transition = 'opacity 0.8s, transform 0.8s';
		} else {
			el.style.opacity = 0;
			el.style.transform = 'translateY(40px)';
		}
	});
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Contact Form Feedback
const contactForm = document.getElementById('contact-form');
if (contactForm) {
   contactForm.addEventListener('submit', function(e) {
	   e.preventDefault();
	   alert('Thank you for your message!');
	   contactForm.reset();
   });
}

// CV Modal Popup for Project Three
const projectThree = document.getElementById('project-three');
const cvModal = document.getElementById('cv-modal');
const closeCvModal = document.getElementById('close-cv-modal');
if (projectThree && cvModal && closeCvModal) {
	projectThree.addEventListener('click', function() {
		cvModal.style.display = 'flex';
	});
	closeCvModal.addEventListener('click', function() {
		cvModal.style.display = 'none';
	});
	// Optional: close modal on background click
	cvModal.addEventListener('click', function(e) {
		if (e.target === cvModal) {
			cvModal.style.display = 'none';
		}
	});
}