document.addEventListener('DOMContentLoaded', () => {
            // Add pixelated movement effect to buttons
            const buttons = document.querySelectorAll('.cta-button');
            buttons.forEach(button => {
                button.addEventListener('mouseover', () => {
                    button.style.transform = `translateY(-${Math.floor(Math.random() * 4) + 2}px)`;
                });
                button.addEventListener('mouseout', () => {
                    button.style.transform = 'translateY(0)';
                });
            });
            
            // Simple terminal typing effect
            const terminals = document.querySelectorAll('.terminal');
            terminals.forEach(terminal => {
                const originalText = terminal.textContent;
                terminal.textContent = '';
                let i = 0;
                const typeSpeed = 50;
                
                function typeWriter() {
                    if (i < originalText.length) {
                        terminal.textContent += originalText.charAt(i);
                        i++;
                        setTimeout(typeWriter, typeSpeed);
                    }
                }
                
                // Start typing when terminal is in view
                const observer = new IntersectionObserver(entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            typeWriter();
                            observer.unobserve(terminal);
                        }
                    });
                });
                
                observer.observe(terminal);
            });
        });
