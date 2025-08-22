document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('startButton');
    const stopButton = document.getElementById('stopButton');
    const statusDiv = document.getElementById('status');
    
    // Get current tab and check status
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'getStatus'}, function(response) {
            if (response && response.running) {
                updateUI(true);
            }
        });
    });
    
    startButton.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {action: 'start'}, function(response) {
                if (response && response.success) {
                    updateUI(true);
                } else {
                    statusDiv.textContent = response ? response.message : 'Failed to start';
                    statusDiv.className = 'status stopped';
                }
            });
        });
    });
    
    stopButton.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {action: 'stop'}, function(response) {
                updateUI(false);
            });
        });
    });
    
    function updateUI(running) {
        if (running) {
            statusDiv.textContent = 'Auto clicking is running...';
            statusDiv.className = 'status running';
        } else {
            statusDiv.textContent = 'Auto clicking stopped';
            statusDiv.className = 'status stopped';
        }
    }
});