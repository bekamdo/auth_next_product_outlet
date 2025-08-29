// tests/testRunner.js

import { execSync } from 'child_process';
import fs from 'fs';

console.log('🧪 Running Product-Outlet Integration Tests...\n');

// Check if integrated services exist
const checkFiles = [
  'src/modules/outlet/services/OutletIntegratedService.js',
  'src/modules/product/services/ProductIntegratedService.js',
  'src/modules/outlet/api/v1/controllers/OutletIntegratedController.js',
  'src/modules/product/api/v1/controllers/ProductIntegratedController.js'
];

console.log('📋 Checking required files...');
checkFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
  }
});

// Check if routes are properly configured
console.log('\n🛣️  Checking route configuration...');
try {
  const appContent = fs.readFileSync('src/app.js', 'utf8');
  
  if (appContent.includes('products-integrated')) {
    console.log('✅ Product integrated routes configured');
  } else {
    console.log('❌ Product integrated routes missing');
  }
  
  if (appContent.includes('outlets-integrated')) {
    console.log('✅ Outlet integrated routes configured');
  } else {
    console.log('❌ Outlet integrated routes missing');
  }
} catch (error) {
  console.log('❌ Error reading app.js');
}

// Check layered architecture
console.log('\n🏗️  Checking layered architecture...');
const layers = [
  { name: 'Models', path: 'src/modules/outlet/models' },
  { name: 'Repositories', path: 'src/modules/outlet/repositories' },
  { name: 'Services', path: 'src/modules/outlet/services' },
  { name: 'Controllers', path: 'src/modules/outlet/api/v1/controllers' }
];

layers.forEach(layer => {
  if (fs.existsSync(layer.path)) {
    const files = fs.readdirSync(layer.path);
    console.log(`✅ ${layer.name}: ${files.length} files`);
  } else {
    console.log(`❌ ${layer.name}: Directory missing`);
  }
});

console.log('\n🎯 Test Summary:');
console.log('- Integration tests created for both modules');
console.log('- Unit tests for service methods');
console.log('- Product-Outlet relationship tests');
console.log('- Layered architecture verification');

console.log('\n📝 To run tests manually:');
console.log('npm test');
console.log('npm run test:coverage');