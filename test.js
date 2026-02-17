const request = require('request');
const app = require('./index');

// Test script for the Bank AI Assistant
const BASE_URL = 'http://localhost:3000';

// Test cases
const testCases = [
  {
    name: 'General greeting',
    message: 'مرحباً، كيف حالك؟',
    expectedIntent: 'general'
  },
  {
    name: 'Balance inquiry',
    message: 'ما رصيدي الحالي؟',
    expectedIntent: 'balance'
  },
  {
    name: 'Transfer request',
    message: 'كيف أبلغ عن تحويل مالي؟',
    expectedIntent: 'transfer'
  },
  {
    name: 'Card issue',
    message: 'بطاقتي معطلة ماذا أفعل؟',
    expectedIntent: 'card_issue'
  },
  {
    name: 'Loan inquiry',
    message: 'أريد الحصول على قرض',
    expectedIntent: 'loan'
  }
];

// Function to test a single case
function testCase(testCase) {
  return new Promise((resolve, reject) => {
    const options = {
      url: `${BASE_URL}/chat`,
      method: 'POST',
      json: {
        message: testCase.message,
        customerId: 'test-customer-123'
      }
    };

    request(options, (error, response, body) => {
      if (error) {
        reject(error);
        return;
      }

      if (response.statusCode !== 200) {
        reject(`HTTP ${response.statusCode}: ${body.error}`);
        return;
      }

      const result = {
        ...testCase,
        success: body.success,
        actualIntent: body.intent,
        response: body.response,
        passed: body.intent === testCase.expectedIntent
      };

      resolve(result);
    });
  });
}

// Run all tests
async function runTests() {
  console.log('🧪 Running Bank AI Assistant Tests...\n');

  try {
    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 2000));

    const results = [];

    for (const testCase of testCases) {
      console.log(`Testing: ${testCase.name}`);
      try {
        const result = await testCase(testCase);
        results.push(result);
        
        if (result.passed) {
          console.log(`✅ PASSED: ${testCase.name}`);
          console.log(`   Intent: ${result.actualIntent}`);
        } else {
          console.log(`❌ FAILED: ${testCase.name}`);
          console.log(`   Expected: ${testCase.expectedIntent}`);
          console.log(`   Actual: ${result.actualIntent}`);
        }
        
        console.log(`   Response: ${result.response.substring(0, 100)}...\n`);
        
      } catch (error) {
        console.log(`❌ ERROR: ${testCase.name}`);
        console.log(`   Error: ${error.message}\n`);
      }
    }

    // Summary
    const passed = results.filter(r => r.passed).length;
    const total = results.length;
    
    console.log('📊 Test Summary:');
    console.log(`Passed: ${passed}/${total}`);
    console.log(`Success Rate: ${((passed/total) * 100).toFixed(1)}%`);

    if (passed === total) {
      console.log('🎉 All tests passed!');
    } else {
      console.log('⚠️ Some tests failed. Check the results above.');
    }

  } catch (error) {
    console.error('Test suite failed:', error.message);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}