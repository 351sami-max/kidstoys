document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add to Cart Feedback
    const cartBtns = document.querySelectorAll('.product-card .btn');
    cartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.parentElement.querySelector('h3').innerText;
            const price = btn.parentElement.querySelector('.product-img .price-tag') ? 
                        btn.parentElement.querySelector('.product-img .price-tag').innerText : 
                        btn.parentElement.parentElement.querySelector('.price-tag').innerText;
            
            showToast(`${productName} added to cart! (${price})`);
        });
    });

    // Simple Toast Notification
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerText = message;
        document.body.appendChild(toast);

        // Styling toast
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: #2D3436;
            color: #fff;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            font-family: 'Outfit', sans-serif;
            font-weight: 500;
        `;

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease-in forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Header Color Change on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '12px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        } else {
            header.style.padding = '16px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.02)';
        }
    });

    // Hover effect for category cards
    const catCards = document.querySelectorAll('.category-card');
    catCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

});

// Animations CSS for toast
const style = document.createElement('style');
style.innerHTML = `
@keyframes slideIn {
    from { transform: translateX(120%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
@keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(20px); }
}
`;
document.head.appendChild(style);
