const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Knowledge Base for bank responses
const knowledgeBase = {
  balance: {
    response: "يمكنك التحقق من رصيدك الحالي عبر تطبيق البنك أو زيارة أقرب ATM. إذا كنت تريد معرفة رصيدك الآن، يرجى الاتصال على 80012345.",
    keywords: ['رصيد', 'balance', 'money', 'funds']
  },
  transfer: {
    response: "التحويلات متاحة عبر تطبيق البنك أو الموقع الإلكتروني. للحصول على مساعدة فورية، اتصل على 80012345 أو زور فرع البنك.",
    keywords: ['تحويل', 'transfer', 'send money', 'send']
  },
  card_issue: {
    response: "لإبلاغ عن فقدان أو سرقة البطاقة، اتصل على 80012345 فورًا. يمكننا أيضًا مساعدتك في استبدال البطاقة الجديدة.",
    keywords: ['بطاقة', 'card', 'فقدان', 'سرقة', 'lost', 'stolen']
  },
  loan: {
    response: "للحصول على معلومات عن القروض، يرجى زيارة فرع البنك أو ملء النموذج عبر الموقع الإلكتروني. يمكنك أيضًا الاتصال على 80012345 للاستشارات.",
    keywords: ['قرض', 'loan', 'تمويل', 'financing']
  },
  general: {
    response: "مرحباً! أنا مساعد البنك الذكي. كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن رصيدك، البطاقات، القروض، أو أي استفسار آخر.",
    keywords: ['مرحبا', 'hello', 'مساعدة', 'help', 'استفسار', 'inquiry']
  }
};

// Analyze customer intent
async function analyzeIntent(message) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "أنت مساعد بنك ذكي. حدد نيية العميل من بين هذه الخيارات: balance, transfer, card_issue, loan, general. رد فقط بكلمة واحدة من القائمة."
        },
        {
          role: "user", 
          content: message
        }
      ],
      max_tokens: 10,
      temperature: 0.1
    });
    
    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error analyzing intent:', error);
    return 'general';
  }
}

// Generate response based on intent
function generateResponse(intent, message) {
  const intentInfo = knowledgeBase[intent] || knowledgeBase.general;
  
  // Add some personalization
  const personalizedResponse = `${intentInfo.response}\n\nهل هناك أي شيء آخر يمكنني مساعدتك فيه؟`;
  
  return personalizedResponse;
}

// Main chat endpoint
app.post('/chat', async (req, res) => {
  try {
    const { message, customerId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    // Analyze customer intent
    const intent = await analyzeIntent(message);
    
    // Generate response
    const response = generateResponse(intent, message);
    
    // Log the interaction (in production, save to database)
    console.log(`Customer ${customerId || 'Unknown'}: ${message}`);
    console.log(`Intent: ${intent}`);
    console.log(`Response: ${response}`);
    
    res.json({
      success: true,
      response: response,
      intent: intent,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'حدث خطأ أثناء معالجة طلبك',
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Bank AI Assistant running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
  console.log(`💬 Chat endpoint: http://localhost:${PORT}/chat`);
});

module.exports = app;