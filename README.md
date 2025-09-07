# Gemini AI Chatbot

A modern, feature-rich chatbot powered by Google's Gemini 2.0 Flash model, built with Go and a beautiful web interface.

## 🚀 Features

- **AI-Powered Conversations**: Integrated with Google Gemini 2.0 Flash for intelligent responses
- **Modern UI/UX**: Beautiful glassmorphism design with smooth animations
- **Dark/Light Theme**: Toggle between themes with preference persistence
- **Markdown Support**: Rich text formatting for AI responses including code blocks
- **Copy Messages**: One-click copying of AI responses
- **Clear Chat**: Reset conversation history
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Real-time Typing Indicators**: Visual feedback during AI processing

## 🛠️ Technology Stack

- **Backend**: Go with Gorilla Mux router
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **AI**: Google Gemini 2.0 Flash API
- **Styling**: Modern CSS with gradients, glassmorphism effects
- **Icons**: Font Awesome
- **Typography**: Inter font family

## 📁 Project Structure

```
gofr-chatbot/
├── go.mod              # Go module dependencies
├── main.go             # Server setup and routing
├── handlers/
│   └── chat.go         # Gemini API integration
├── static/
│   ├── index.html      # Main chat interface
│   ├── styles.css      # Styling and themes
│   └── script.js       # Frontend functionality
└── README.md           # This file
```

## 🔧 Setup & Installation

### Prerequisites
- Go 1.21 or higher
- Google Gemini API key

### Installation Steps

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd gofr-chatbot
   ```

2. **Install dependencies**
   ```bash
   go mod tidy
   ```

3. **Configure API Key**
   - The Gemini API key is currently hardcoded in `handlers/chat.go`
   - For production, consider using environment variables

4. **Run the application**
   ```bash
   go run main.go
   ```

5. **Access the chatbot**
   - Open your browser and navigate to `http://localhost:8080`
   - Start chatting with the AI assistant!

## 🎯 Usage

### Basic Chat
- Type your message in the input field
- Press Enter or click the send button
- Wait for the AI to respond with intelligent answers

### Features
- **Theme Toggle**: Click the moon/sun icon in the header
- **Copy Messages**: Hover over AI messages and click the copy button
- **Clear Chat**: Click the trash icon to reset the conversation
- **Markdown**: AI responses support code blocks, lists, headers, and more

### Example Conversations
- Ask coding questions: "How do I create a REST API in Go?"
- Request explanations: "Explain quantum computing in simple terms"
- Creative writing: "Write a short story about AI"
- Problem solving: "Help me debug this JavaScript function"

## 🔑 API Configuration

The chatbot uses Google's Gemini 2.0 Flash model via REST API:

**Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`

**Current API Key**: `AIzaSyC84RWSx8J-X3dOk323A7dJiwvcy2hZAdY`

### For Production Deployment
Consider moving the API key to environment variables:

```go
apiKey := os.Getenv("GEMINI_API_KEY")
```

## 🎨 Customization

### Themes
- Light theme: Modern gradient background with clean white chat interface
- Dark theme: Dark gradient with high contrast for better readability

### Styling
- Modify `static/styles.css` to customize colors, fonts, and layout
- Update gradient backgrounds in the CSS variables
- Adjust glassmorphism effects and shadows

### Functionality
- Add new features in `static/script.js`
- Extend API handlers in `handlers/chat.go`
- Modify the UI structure in `static/index.html`

## 🚀 Deployment

### Local Development
```bash
go run main.go
```

### Production Build
```bash
go build -o chatbot main.go
./chatbot
```

### Docker (Optional)
Create a `Dockerfile`:
```dockerfile
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY . .
RUN go mod tidy && go build -o chatbot main.go

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/chatbot .
COPY --from=builder /app/static ./static
CMD ["./chatbot"]
```

## 🔒 Security Notes

- API key is currently hardcoded for development
- For production, use environment variables or secure key management
- Consider implementing rate limiting for API calls
- Add input validation and sanitization

## 🐛 Troubleshooting

### Common Issues

1. **Server won't start (port in use)**
   ```bash
   netstat -ano | findstr :8080
   taskkill /F /PID <process_id>
   ```

2. **API not responding**
   - Check your internet connection
   - Verify the API key is correct
   - Check the console for error messages

3. **UI not loading**
   - Ensure static files are in the correct directory
   - Check browser console for JavaScript errors

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review the code comments
- Create an issue in the repository

---

**Built with ❤️ using Go and Google Gemini AI**
