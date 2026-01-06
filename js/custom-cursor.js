/**
 * Custom Cursor Implementation
 * Creates a smooth, minimal custom cursor that follows the mouse
 * Automatically disables on mobile/touch devices
 */

(function() {
    'use strict';

    // Detect if device is mobile/touch-enabled or has low precision pointer
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                     || ('ontouchstart' in window) 
                     || (navigator.maxTouchPoints > 0)
                     || window.matchMedia('(max-width: 768px)').matches
                     || window.matchMedia('(hover: none)').matches
                     || window.matchMedia('(pointer: coarse)').matches;

    // Don't initialize custom cursor on mobile devices
    if (isMobile) {
        return;
    }

    // Create cursor element
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    // Create cursor dot (smaller inner circle)
    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(cursorDot);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    // Get all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .hover-btn-new, input, textarea, select, [role="button"], .navbar-nav .nav-link, .dropdown-item');

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor with smooth following
    function animateCursor() {
        // Smooth follow for main cursor (slower, more lag)
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        // Smooth follow for cursor dot (faster, less lag)
        dotX += (mouseX - dotX) * 0.3;
        dotY += (mouseY - dotY) * 0.3;

        // Update positions
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        requestAnimationFrame(animateCursor);
    }

    // Start animation loop
    animateCursor();

    // Add hover effects to interactive elements
    interactiveElements.forEach(element => {
        // Mouse enter - scale up cursor
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorDot.classList.add('cursor-dot-hover');
        });

        // Mouse leave - scale down cursor
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorDot.classList.remove('cursor-dot-hover');
        });
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });

    // Show cursor when mouse enters window
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });

    // Initialize cursor visibility
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
})();

