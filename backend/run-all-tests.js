// Complete Test Suite Runner
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║     WebRTC SDK - Complete Testing Suite                   ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

const testResults = {
    timestamp: new Date().toISOString(),
    tests: [],
    summary: {
        total: 0,
        passed: 0,
        failed: 0,
        skipped: 0
    }
};

function addTestResult(name, status, details) {
    testResults.tests.push({ name, status, details });
    testResults.summary.total++;
    testResults.summary[status]++;
}

// Test 1: Check if server is running
console.log('📋 Test 1: Server Status Check');
console.log('─'.repeat(60));
try {
    const http = require('http');
    const options = {
        hostname: 'localhost',
        port: 4009,
        path: '/api/health',
        method: 'GET',
        timeout: 3000
    };

    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            if (res.statusCode === 200) {
                console.log('✅ Server is running and responding');
                console.log(`   Response: ${data}`);
                addTestResult('Server Health Check', 'passed', data);
            } else {
                console.log(`❌ Server returned status ${res.statusCode}`);
                addTestResult('Server Health Check', 'failed', `Status: ${res.statusCode}`);
            }
        });
    });

    req.on('error', (error) => {
        console.log(`❌ Server is not running: ${error.message}`);
        addTestResult('Server Health Check', 'failed', error.message);
    });

    req.on('timeout', () => {
        console.log('❌ Server request timeout');
        req.destroy();
        addTestResult('Server Health Check', 'failed', 'Timeout');
    });

    req.end();
} catch (error) {
    console.log(`❌ Error: ${error.message}`);
    addTestResult('Server Health Check', 'failed', error.message);
}

// Wait a bit for async test
setTimeout(() => {
    // Test 2: Check SDK packages
    console.log('\n📋 Test 2: SDK Package Verification');
    console.log('─'.repeat(60));
    
    const packages = [
        '@webrtc-calling/server',
        '@webrtc-calling/web',
        '@webrtc-calling/mobile'
    ];

    packages.forEach(pkg => {
        try {
            const pkgPath = path.join(__dirname, 'node_modules', pkg, 'package.json');
            if (fs.existsSync(pkgPath)) {
                const pkgInfo = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
                console.log(`✅ ${pkg} v${pkgInfo.version} - Installed`);
                addTestResult(`Package: ${pkg}`, 'passed', `Version: ${pkgInfo.version}`);
            } else {
                console.log(`❌ ${pkg} - Not found`);
                addTestResult(`Package: ${pkg}`, 'failed', 'Package not found');
            }
        } catch (error) {
            console.log(`❌ ${pkg} - Error: ${error.message}`);
            addTestResult(`Package: ${pkg}`, 'failed', error.message);
        }
    });

    // Test 3: Check test files
    console.log('\n📋 Test 3: Test Files Verification');
    console.log('─'.repeat(60));
    
    const testFiles = [
        'test-sdk.js',
        'test-complete.js',
        'test-client.html',
        'test-react-app.html',
        'server.js',
        'App.jsx'
    ];

    testFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            console.log(`✅ ${file} - ${(stats.size / 1024).toFixed(2)} KB`);
            addTestResult(`File: ${file}`, 'passed', `Size: ${stats.size} bytes`);
        } else {
            console.log(`❌ ${file} - Not found`);
            addTestResult(`File: ${file}`, 'failed', 'File not found');
        }
    });

    // Test 4: Check Node.js modules
    console.log('\n📋 Test 4: Required Node Modules');
    console.log('─'.repeat(60));
    
    const requiredModules = ['express', 'ws'];
    
    requiredModules.forEach(mod => {
        try {
            require.resolve(mod);
            console.log(`✅ ${mod} - Available`);
            addTestResult(`Module: ${mod}`, 'passed', 'Module available');
        } catch (error) {
            console.log(`❌ ${mod} - Not installed`);
            addTestResult(`Module: ${mod}`, 'failed', 'Module not found');
        }
    });

    // Test 5: SDK Import Test
    console.log('\n📋 Test 5: SDK Import Test');
    console.log('─'.repeat(60));
    
    try {
        const { WebRTCServer } = require('@webrtc-calling/server');
        console.log('✅ @webrtc-calling/server - Imports successfully');
        console.log(`   WebRTCServer type: ${typeof WebRTCServer}`);
        addTestResult('SDK Import: Server', 'passed', `Type: ${typeof WebRTCServer}`);
    } catch (error) {
        console.log(`❌ @webrtc-calling/server - Import failed: ${error.message}`);
        addTestResult('SDK Import: Server', 'failed', error.message);
    }

    // Generate Report
    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║                    TEST SUMMARY                            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log(`\n📊 Total Tests: ${testResults.summary.total}`);
    console.log(`✅ Passed: ${testResults.summary.passed}`);
    console.log(`❌ Failed: ${testResults.summary.failed}`);
    console.log(`⏭️  Skipped: ${testResults.summary.skipped}`);
    
    const successRate = ((testResults.summary.passed / testResults.summary.total) * 100).toFixed(1);
    console.log(`\n📈 Success Rate: ${successRate}%`);

    // Save report
    const reportPath = path.join(__dirname, 'test-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(testResults, null, 2));
    console.log(`\n💾 Detailed report saved to: test-report.json`);

    // Print instructions
    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║                  TESTING INSTRUCTIONS                      ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('\n📝 Available Test Methods:\n');
    console.log('1. 🖥️  Command Line Tests:');
    console.log('   node test-sdk.js          - Basic SDK test');
    console.log('   node test-complete.js     - Complete automated test\n');
    
    console.log('2. 🌐 Browser Tests:');
    console.log('   Open test-client.html     - WebSocket test client');
    console.log('   Open test-react-app.html  - React SDK test app\n');
    
    console.log('3. 🔧 Manual Testing:');
    console.log('   - Server is running on http://localhost:4009');
    console.log('   - Health endpoint: http://localhost:4009/api/health');
    console.log('   - WebSocket endpoint: ws://localhost:4009\n');
    
    console.log('4. 📱 Integration Testing:');
    console.log('   - Use App.jsx in your React application');
    console.log('   - Import SDK: import { useWebRTC } from "@webrtc-calling/web"\n');

    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                    NEXT STEPS                              ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
    
    if (testResults.summary.failed > 0) {
        console.log('⚠️  Some tests failed. Please check:');
        console.log('   1. Is the server running? (node server.js)');
        console.log('   2. Are all dependencies installed? (npm install)');
        console.log('   3. Check the test-report.json for details\n');
    } else {
        console.log('🎉 All tests passed! Your SDK is ready to use.\n');
        console.log('💡 Try opening test-client.html in your browser for');
        console.log('   interactive testing with WebSocket connections.\n');
    }

}, 2000);
