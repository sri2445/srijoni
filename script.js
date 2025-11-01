 // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
// Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });
        
// Contact form submission
      
        
// Magical cursor effect
        document.addEventListener('mousemove', function(e) {
            const x = e.clientX;
            const y = e.clientY;
            
            // Create a spell effect element
            const spellEffect = document.createElement('div');
            spellEffect.classList.add('spell-effect');
            spellEffect.style.left = x + 'px';
            spellEffect.style.top = y + 'px';
            
            // Add to body
            document.body.appendChild(spellEffect);
            
            // Remove after animation
            setTimeout(() => {
                spellEffect.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(spellEffect);
                }, 300);
            }, 500);
        });

/// Education section
 document.addEventListener('DOMContentLoaded', () => {
            const cards = document.querySelectorAll('.card');

            cards.forEach(card => {
                card.addEventListener('click', () => {
                    // If the clicked card is already expanded, collapse it
                    if (card.classList.contains('expanded')) {
                        card.classList.remove('expanded');
                    } else {
                        // Collapse any currently expanded card
                        document.querySelectorAll('.card.expanded').forEach(expandedCard => {
                            expandedCard.classList.remove('expanded');
                        });
                        // Expand the clicked card
                        card.classList.add('expanded');
                    }
                });
            });
        });
   