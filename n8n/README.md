# Bank AI Assistant with n8n Integration

مساعد بنك ذكي يعمل باستخدام OpenAI ويمكن دمجه مع n8n لأتمتة خدمات العملاء.

## 🚀 الميزات

- **فهم النية**: يحدد ما يحتاجه العميل بدقة
- **ردود مخصصة**: إجابات محلية بالعربي والإنجليزي
- **n8n Integration**: nodes جاهزة للتكامل
- **سهل التكامل**: يمكن دمجه مع أي نظام بنكي

## 📦 التثبيت

### 1. تثبيت n8n
```bash
# تثبيت n8n (مثبت مسبقًا)
npm install -g n8n
```

### 2. تثبيت البنك AI Assistant
```bash
cd bank-ai-assistant
npm install
```

### 3. بدء الخدمات
```bash
# بدء البنك AI Assistant
npm start

# في نافذة أخرى، ابدأ n8n
n8n start
```

## 🔧 n8n Workflow

### 1. إضافة Bank AI Assistant Node
- افتح n8n
- أنشئ workflow جديد
- أضف "Bank AI Assistant" node

### 2. إعداد الـ Node
- **API URL**: `http://localhost:3000`
- **API Key**: (اختياري)
- **Action**: `Send Message`
- **Message**: رسالة العميل
- **Customer ID**: معرف العميل

### 3. إنشاء Workflow كامل

#### **Workflow 1: ردود آلية على WhatsApp**
1. Trigger: WhatsApp Webhook
2. Bank AI Assistant: تحليل النية
3. Conditional: إذا كان معقدًا، ترقية للإنسان
4. WhatsApp: إرسال الرد

#### **Workflow 2: خدمة 24/7**
1. Trigger: Scheduled (كل ساعة)
2. Bank AI Assistant: فحص صحة النظام
3. Slack: إرسال تقرير الحالة

## 🧪 التشغيل والاختبار

### 1. بدء الخدمات
```bash
# في النافذة 1: البنك AI Assistant
npm start

# في النافذة 2: n8n
n8n start
```

### 2. اختبار n8n
1. افتح n8n في المتصفح
2. أنشئ workflow جديد
3. أضف Bank AI Assistant node
4. اختبار مع رسالة: "ما رصيدي الحالي؟"

## 📊 الاستخدامات المدعومة

| النية | الرد النموذجي |
|-------|---------------|
| balance | "يمكنك التحقق من رصيدك عبر تطبيق البنك..." |
| transfer | "التحويلات متاحة عبر تطبيق البنك..." |
| card_issue | "لإبلاغ عن فقدان البطاقة، اتصل على 80012345" |
| loan | "للحصول على معلومات عن القروض، يرجى زيارة فرع البنك" |
| general | "مرحباً! كيف يمكنني مساعدتك اليوم؟" |

## 🔒 الأمان

- لا يخزن بيانات العملاء
- لا يتصل بنظام البنك المالي
- JWT support متاحة
- جميع الاتصالات آمنة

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