let isRunning = false;
let intervalId = null;
let hasClickedView = false;

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'start') {
        startAutoClicking();
        sendResponse({success: true, message: 'Auto clicking started'});
    } else if (request.action === 'stop') {
        stopAutoClicking();
        sendResponse({success: true, message: 'Auto clicking stopped'});
    } else if (request.action === 'getStatus') {
        sendResponse({running: isRunning});
    }
});

function startAutoClicking() {
    if (isRunning) {
        return;
    }
    
    isRunning = true;
    hasClickedView = false;
    
    console.log('Auto clicking started');
    
    // First, try to find and click the View button
    if (!hasClickedView) {
        const viewButton = findViewButton();
        if (viewButton) {
            console.log('Found View button:', viewButton);
            console.log('Button text:', viewButton.textContent);
            
            // Click the View button
            viewButton.click();
            
            // Also trigger ng-click if it's an Angular app
            const clickEvent = new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                view: window
            });
            viewButton.dispatchEvent(clickEvent);
            
            hasClickedView = true;
            
            // Wait longer for modal to appear since it's opening a modal
            setTimeout(() => {
                if (isRunning) {
                    startApplyButtonClicking();
                }
            }, 2000); // Increased to 2 seconds for modal to load
        } else {
            console.log('View button not found, starting Apply button clicking directly');
            startApplyButtonClicking();
        }
    } else {
        startApplyButtonClicking();
    }
}

function startApplyButtonClicking() {
    if (!isRunning) return;
    
    // First immediate click
    clickApplyButton();
    
    // Then set up interval for every 10 seconds
    intervalId = setInterval(() => {
        if (!isRunning) {
            clearInterval(intervalId);
            return;
        }
        
        const applyButton = findApplyButton();
        if (!applyButton) {
            console.log('Apply button disappeared, stopping auto clicking');
            stopAutoClicking();
        } else {
            clickApplyButton();
        }
    }, 10000); // 10 seconds
}

function stopAutoClicking() {
    isRunning = false;
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    console.log('Auto clicking stopped');
}

function findViewButton() {
    // First, try to find by specific ID
    let button = document.getElementById('interested-btn');
    if (button) {
        return button;
    }
    
    // Then look for button containing "view" (case insensitive)
    const buttons = document.querySelectorAll('button, input[type="button"], input[type="submit"], a');
    
    for (let button of buttons) {
        const text = button.textContent || button.value || button.innerText || '';
        // Check for "view" with or without the » symbol
        if (text.toLowerCase().includes('view') || text.includes('View »')) {
            // Check if button is visible and not disabled
            const style = window.getComputedStyle(button);
            const isVisible = style.display !== 'none' && 
                             style.visibility !== 'hidden' && 
                             style.opacity !== '0';
            const isEnabled = !button.disabled;
            
            if (isVisible && isEnabled) {
                return button;
            }
        }
    }
    
    return null;
}

function findApplyButton() {
    // Look for button containing "apply" (case insensitive)
    // Also check for common variations like "Apply Now", "Submit Application", etc.
    const buttons = document.querySelectorAll('button, input[type="button"], input[type="submit"], a');
    
    for (let button of buttons) {
        const text = button.textContent || button.value || button.innerText || '';
        const lowerText = text.toLowerCase().trim();
        
        // Check for various apply button variations
        if (lowerText.includes('apply') || 
            lowerText.includes('submit') && lowerText.includes('application') ||
            lowerText === 'apply now' ||
            lowerText === 'submit') {
            
            // Check if button is visible and not disabled
            const style = window.getComputedStyle(button);
            const isVisible = style.display !== 'none' && 
                             style.visibility !== 'hidden' && 
                             style.opacity !== '0' &&
                             button.offsetWidth > 0 && 
                             button.offsetHeight > 0;
            const isEnabled = !button.disabled && !button.classList.contains('disabled');
            
            if (isVisible && isEnabled) {
                return button;
            }
        }
    }
    
    return null;
}

function clickApplyButton() {
    const applyButton = findApplyButton();
    if (applyButton) {
        console.log('Clicking Apply button');
        
        // Try multiple click methods to ensure compatibility
        applyButton.click();
        
        // Dispatch mouse events as backup
        const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window
        });
        applyButton.dispatchEvent(clickEvent);
        
        return true;
    } else {
        console.log('Apply button not found or not clickable');
        return false;
    }
}

// Auto-start functionality (optional - remove if not needed)
// This will automatically start the process when the page loads
/*
window.addEventListener('load', function() {
    setTimeout(() => {
        startAutoClicking();
    }, 2000); // Wait 2 seconds after page load
});
*/