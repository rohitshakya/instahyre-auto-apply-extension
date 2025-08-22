# instahyre-auto-apply-extension

A powerful Chrome extension that automatically finds and clicks specific buttons on web pages. Perfect for automating repetitive tasks like clicking "View" buttons followed by repeatedly clicking "Apply" buttons until they disappear.

## 🚀 Features

- **Smart Button Detection**: Automatically finds buttons by text content or specific IDs
- **Sequential Clicking**: First clicks "View" button, then continuously clicks "Apply" button
- **Configurable Intervals**: 10-second intervals between Apply button clicks
- **Auto-Stop Functionality**: Stops automatically when Apply button disappears
- **Angular Support**: Handles Angular applications with ng-click events
- **Visual Status Indicator**: Real-time status display showing running/stopped state
- **Manual Control**: Start and stop automation with easy-to-use interface
- **Universal Compatibility**: Works on all websites

## 📸 Screenshots

![Extension Popup](https://via.placeholder.com/300x250/4CAF50/white?text=Auto+Button+Clicker+UI)
*Extension popup interface with start/stop controls*

## 🛠️ Installation

### Option 1: Install from Chrome Web Store
*Coming soon - Extension pending review*

### Option 2: Manual Installation (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone https://github.com/yourusername/instahyre-auto-apply-extension.git
   cd instahyre-auto-apply-extension
   ```

2. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top right corner)
   - Click **Load unpacked**
   - Select the extension folder
   - The Auto Button Clicker icon will appear in your toolbar

## 🎯 How to Use

### Basic Usage
1. Navigate to the webpage where you want to automate button clicking
2. Click the **Auto Button Clicker** extension icon in your toolbar
3. Click **"Start Auto Clicking"** to begin the automation
4. The extension will:
   - Find and click the first button containing "View" text
   - Wait for any modal or content to load
   - Find and click the "Apply" button immediately
   - Continue clicking "Apply" every 10 seconds
   - Stop automatically when the Apply button disappears
5. Use **"Stop Auto Clicking"** to manually stop the process

### Target Button Examples
The extension will automatically detect these button types:

**View Buttons:**
- `<button id="interested-btn">View »</button>`
- `<button>View Details</button>`
- `<a href="#">View More</a>`

**Apply Buttons:**
- `<button>Apply</button>`
- `<button>Apply Now</button>`
- `<input type="submit" value="Submit Application">`

## 📁 File Structure

```
auto-button-clicker-extension/
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup interface
├── popup.js               # Popup functionality and controls
├── content.js             # Main automation logic
└── README.md              # This file
```

## 🔧 Technical Details

### How It Works
1. **View Button Detection**: Looks for `id="interested-btn"` first, then any button containing "view"
2. **Click Triggering**: Uses both `.click()` and `MouseEvent` for compatibility with Angular apps
3. **Apply Button Loop**: Sets up 10-second interval to continuously click Apply button
4. **Visibility Checks**: Only clicks visible and enabled buttons
5. **Auto-Stop**: Monitors Apply button presence and stops when it disappears

### Permissions
- `activeTab` - Access to the current active tab
- `scripting` - Ability to inject scripts into web pages

### Browser Compatibility
- Chrome 88+
- Chromium-based browsers (Edge, Opera, etc.)

### Technology Stack
- **Manifest V3** - Latest Chrome extension standard
- **Vanilla JavaScript** - No external dependencies
- **Chrome Extension APIs** - Native browser integration

## 🚦 Usage Examples

### Job Application Sites
- Click "View" to open job details
- Automatically apply by clicking "Apply" repeatedly until process completes

### E-commerce Platforms
- View product details
- Keep clicking "Add to Cart" or "Apply Discount" until action completes

### Form Submissions
- Open form modals with "View"
- Submit forms repeatedly until successful

### Booking Systems
- View availability
- Keep trying to book/apply until slots are secured

## 🛡️ Privacy & Security

- **No Data Collection** - Extension doesn't collect or store any personal data
- **Local Processing** - All operations happen locally in your browser
- **No External Requests** - No communication with external servers
- **Read-Only Access** - Only reads button elements and clicks them
- **User Controlled** - Manual start/stop control prevents unwanted automation

## 🐛 Troubleshooting

### Extension Not Finding Buttons?
1. **Check button text** - Ensure buttons contain "view" or "apply" in their text
2. **Refresh the page** after installing the extension
3. **Wait for page load** - Some buttons are loaded dynamically
4. **Check console** - Open DevTools console for debugging messages

### Clicking Not Working?
1. **Angular/React sites** - Extension handles most frameworks automatically
2. **Hidden buttons** - Extension only clicks visible buttons
3. **Disabled buttons** - Extension skips disabled buttons
4. **Custom events** - Some sites may require specific event handling

### Auto-Stop Too Early?
- The extension stops when it can't find the Apply button
- Check if the button text changes or becomes hidden
- Button might be temporarily disabled during processing

## ⚠️ Important Notes

- **Use Responsibly** - Don't use this extension to spam or abuse websites
- **Rate Limiting** - Some websites may block rapid clicking
- **Terms of Service** - Ensure your usage complies with website terms
- **Manual Monitoring** - Keep an eye on the process to avoid issues

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup
1. Clone the repository
2. Make your changes
3. Test thoroughly on different websites
4. Submit a pull request with a clear description

### Reporting Issues
- Use the [GitHub Issues](https://github.com/yourusername/auto-button-clicker-extension/issues) page
- Include browser version and website URL where the issue occurred
- Provide button HTML structure if possible
- Include console error messages

## 🔄 Version History

### v1.0.0
- Initial release
- Basic View → Apply button automation
- 10-second interval clicking
- Auto-stop when Apply button disappears
- Angular application support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Chrome Extension documentation and community
- Angular framework compatibility research
- All users who provide feedback and suggestions

## 📞 Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/rohitshakya/auto-button-clicker-extension/issues)
- **Email**: rohit.rkshakya@gmail.com

---

### ⭐ If you find this extension helpful, please give it a star on GitHub!

**Made with ❤️ for automation enthusiasts**