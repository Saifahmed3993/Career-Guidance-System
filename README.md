# 🚀 Career Guidance System

A comprehensive career guidance web application with AI-powered assistance, interactive features, and a modern user interface.

**Note:** User registration and login are now handled locally (using localStorage). There is no backend authentication or database integration. All authentication features are simulated for demo purposes.

## 📁 Project Structure

```
project/
├── src/                     # React frontend source code
│   ├── pages/               # React pages (Login, SignUp, Dashboard, Chat, Quiz, Roadmap, Opportunities, etc.)
│   ├── components/          # Reusable React components
│   ├── services/            # Frontend service functions (apiService.js)
│   ├── assets/              # Images and icons
│   └── ...                  # Other frontend files
├── top-web/                 # Laravel backend (currently not used for authentication)
│   ├── app/                 # Laravel app files
│   ├── routes/              # Laravel routes
│   ├── database/            # Laravel migrations
│   └── ...                  # Other backend files
├── README.md                # Project documentation
├── QUICK_START.md           # Quick start guide
└── LICENSE                  # Project license
```

## 🌟 Features

### 🤖 AI-Powered Career Assistant
- **Multi-API Support**: Gemini, OpenAI, Preplexity AI, DeepSeek
- **Natural Conversations**: Friendly, conversational responses with emojis
- **Personalized Experience**: Remembers user names and preferences
- **Fallback System**: Works even when external APIs are unavailable

### 📊 Interactive Dashboard
- **Progress Tracking**: Visual progress indicators
- **Recent Activity**: User activity history
- **Quick Access**: Direct links to all features
- **Statistics**: Usage analytics and insights

### 🧠 Career Assessment Quiz
- **10 Interactive Questions**: Personality and skill-based assessment
- **Career Recommendations**: Personalized career suggestions
- **Progress Tracking**: Save and review quiz results
- **Detailed Analysis**: Comprehensive career insights

### 🗺️ Learning Roadmap
- **4 Career Paths**: Web Development, Data Science, UI/UX Design, Digital Marketing
- **Interactive Modules**: Step-by-step learning paths
- **Resource Links**: Courses, books, videos, projects
- **Progress Tracking**: Visual progress indicators

### 💼 Job Opportunities
- **Comprehensive Listings**: Diverse job opportunities
- **Advanced Filtering**: Filter by category, experience, location
- **Search Functionality**: Smart job search
- **Application Tracking**: Save and track applications

### 💬 AI Chat Interface
- **Natural Conversations**: Friendly, human-like responses
- **Topic Recognition**: Automatically identifies conversation topics
- **Personal Memory**: Remembers user names and preferences
- **Multi-language Support**: Arabic and English

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm (comes with Node.js)

### Installation
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai_chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the React development server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Main page: `http://localhost:3000`
   - All authentication is handled locally (no backend required)

## 🤖 AI Integration

### Supported APIs
1. **Gemini** ✅ (Primary - Working)
2. **OpenAI** ❌ (Invalid API key)
3. **Preplexity AI** ❌ (Invalid model)
4. **DeepSeek** ❌ (Insufficient balance)

### Fallback System
- **Intelligent Responses**: Context-aware fallback responses
- **Topic Recognition**: Automatically identifies conversation topics
- **Personal Memory**: Remembers user preferences
- **Natural Language**: Friendly, conversational responses

## 🎯 Usage Examples

### Chat with AI Assistant
```
User: "hi"
AI: "Hello! I'm here to help you with career guidance! 🎯"

User: "my name is saif"
AI: "Hey saif! 👋 Nice to meet you! I'm your AI Career Assistant..."

User: "how can I improve my resume?"
AI: "Hey! Let me help you make your resume stand out! 🎯..."
```

### Career Assessment
- Take the interactive quiz
- Get personalized career recommendations
- Review detailed analysis
- Save results for future reference

### Learning Roadmap
- Choose from 4 career paths
- Follow step-by-step modules
- Track your progress
- Access learning resources

## 🔧 Configuration

### Environment Variables
- No backend configuration required for authentication.
- API keys for Gemini and other AI services (if used) are set in frontend service files.

### Customization
- Modify AI responses in `src/pages/Chat.js`
- Update styling in `src/App.css` and `src/index.css`
- Add new features in `src/pages/`

## 🧪 Testing

### Run Tests
```bash
# Run React unit tests
npm test
```

## 📝 Documentation

- **Quick Start**: `QUICK_START.md`
- **API Documentation**: (see Gemini/OpenAI integration in `src/services/`)
- **User Guide**: `QUICK_START.md`
- **Developer Guide**: `README.md`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.

## 🆘 Support

- **Issues**: Create an issue on GitHub
- **Documentation**: See `README.md` and `QUICK_START.md`
- **Quick Help**: `QUICK_START.md`

---

**🎉 Ready to start your career journey? Visit `http://localhost:3000` and let's get started!**
