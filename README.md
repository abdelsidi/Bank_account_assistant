# Bank AI Assistant

مساعد بنك ذكي يعمل باستخدام OpenAI لفهم استفسارات العملاء وتقديم الردود المناسبة.

## 🚀 الميزات

- **فهم النية**: يحدد ما يحتاجه العميل بدقة
- **ردود مخصصة**: إجابات محلية بالعربي والإنجليزي
- **سهل التكامل**: يمكن دمجه مع أي نظام بنكي
- **آمن**: لا يتصل بنظام البنك المالي مباشرة

## 📦 التثبيت

### 1. تثبيت المتطلبات
```bash
# Node.js (مثبت مسبقًا)
node --v  # يجب أن يكون v18 أو أحدث

# التبعيات
npm install
```

### 2. إعداد المتغيرات البيئية
```bash
cp .env.example .env
# املأ ملف .env بمفتاح OpenAI API الخاص بك
```

### 3. بدء الخدمة
```bash
npm start
```

## 🧪 التشغيل والاختبار

### 1. بدء الخدمة
```bash
npm start
```

### 2. التحقق من الخدمة
```bash
curl http://localhost:3000/health
```

### 3. اختبار الدردشة
```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "ما رصيدي الحالي؟", "customerId": "123"}'
```

### 4. تشغيل الاختبارات الكاملة
```bash
node test.js
```

## 🔧 API Reference

### POST /chat
```json
{
  "message": "مرحباً، كيف حالك؟",
  "customerId": "customer-123"
}
```

### Response
```json
{
  "success": true,
  "response": "مرحباً! أنا مساعد البنك الذكي. كيف يمكنني مساعدتك اليوم؟",
  "intent": "general",
  "timestamp": "2024-02-17T09:30:00.000Z"
}
```

## 🎯 الاستخدامات المدعومة

| النية | الكلمات المفتاحية | الرد النموذجي |
|-------|-----------------|---------------|
| balance | رصيد، balance، money | إرشادات لفحص الرصيد |
| transfer | تحويل، transfer، send | إرشادات للتحويلات |
| card_issue | بطاقة، card، فقدان | إرشادات للبطاقات |
| loan | قرض، loan، تمويل | إرشادات للقروض |
| general | مرحبا، hello، مساعدة | ترحيب عام |

## 🔒 الأمان

- لا يخزن بيانات العملاء
- لا يتصل بنظام البنك المالي
- يستخدم JWT للتحقق (يمكن إضافته لاحقًا)
- جميع الاتصالات آمنة

## 📊 التكامل مع n8n

1. أضف node "Webhook" في n8n
2. اربطه بـ `http://localhost:3000/chat`
3. أضف node "Code" لمعالجة الاستجابة
4. أضف node "Telegram" أو "WhatsApp" لإرسال الرد

## 🚀 التطوير

### إضافة نية جديدة
1. أضف entry في `knowledgeBase` في `index.js`
2. أضف keywords للتعرف على النية
3. احفظ الرد المناسب

### تعديل الردود
- قم بتعديل الردود في `knowledgeBase`
- يمكن جعلها ديناميكية باستخدام OpenAI

## 📞 الدعم

- البريد: abdelsidi@example.com
- المشروع: https://github.com/abdelsidi/bank-ai-assistant

## 📄 الترخيص

MIT License - انظر ملف LICENSE لمزيد من التفاصيل.