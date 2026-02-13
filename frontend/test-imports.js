// Quick test to verify all imports resolve correctly
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pagesToCheck = [
  'Home.jsx',
  'Login.jsx',
  'Register.jsx',
  'Jobs.jsx',
  'JobDetails.jsx',
  'Companies.jsx',
  'CompanyDetails.jsx',
  'MyApplications.jsx',
  'Profile.jsx',
  'Dashboard.jsx',
  'NotFound.jsx'
];

console.log('🔍 Checking page files...\n');

let allExist = true;
pagesToCheck.forEach(page => {
  const path = join(__dirname, 'src', 'pages', page);
  const exists = existsSync(path);
  console.log(`${exists ? '✅' : '❌'} ${page}`);
  if (!exists) allExist = false;
});

console.log('\n' + (allExist ? '✅ All page files exist!' : '❌ Some files are missing!'));
process.exit(allExist ? 0 : 1);
