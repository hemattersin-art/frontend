const fs = require('fs');
const path = require('path');

const dir = 'd:/hematters/littlecare-frontend/src';

function processDir(currentDir) {
  const files = fs.readdirSync(currentDir);
  for (const file of files) {
    const fullPath = path.join(currentDir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/child_age:\s*[^,\n]+,?\s*/g, '');
      content = content.replace(/child_name:\s*[^,\n]+,?\s*/g, '');
      content = content.replace(/childName:\s*[^,\n]+,?\s*/g, '');
      content = content.replace(/childAge:\s*[^,\n]+,?\s*/g, '');

      content = content.replace(/if\s*\(newClientData\.child_age\s*&&\s*newClientData\.child_age\.trim\(\)\s*!==\s*''\)\s*\{[\s\S]*?\}/g, '');
      content = content.replace(/const\s*childAge\s*=\s*parseInt\(newClientData\.child_age\);/g, '');

      content = content.replace(/\{client\.first_name\s*\|\|\s*''\}\s*\{client\.last_name\s*\|\|\s*''\}\s*\{client\.child_name\s*\?\s*`\(Child:\s*\$\{client\.child_name\}\)`\s*:\s*''\}/g, "{client.first_name || ''} {client.last_name || ''}");
      
      content = content.replace(/\{normRel\(selectedSession\.client\)\?\.child_name\s*&&\s*\([\s\S]*?\)\}/g, '');
      content = content.replace(/\{normRel\(selectedSession\.client\)\?\.child_age\s*!=\s*null\s*&&\s*\([\s\S]*?\)\}/g, '');
      content = content.replace(/\{assessment\.client\?\.child_name\s*&&\s*\([\s\S]*?\)\}/g, '');
      content = content.replace(/\{selectedAssessment\.client\?\.child_name\s*&&\s*\([\s\S]*?\)\}/g, '');
      
      content = content.replace(/\{client\?\.child_name\s*&&\s*<div[^>]*>[\s\S]*?<\/div>\}/g, '');
      content = content.replace(/\{client\?\.child_age\s*&&\s*<div[^>]*>[\s\S]*?<\/div>\}/g, '');

      content = content.replace(/\{selectedUser\.role\s*===\s*'client'\s*&&\s*\(selectedUser\.profile\?\.child_name\s*\|\|\s*selectedUser\.profile\?\.child_age\)\s*&&\s*\([\s\S]*?\)\}/g, '');

      content = content.replace(/c\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/client\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/profile\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/profileData\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/refreshedProfile\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/session\.client_id\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/booking\.client\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/group\.client\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/selectedSession\.client\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/client\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/user\.profile\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/selectedUser\.profile\?\.child_name\s*\|\|\s*/g, '');
      content = content.replace(/assessmentToComplete\.client\?\.child_name\s*\|\|\s*/g, '');

      content = content.replace(/if\s*\(client\.child_name\s*&&[\s\S]*?clientName\s*=\s*client\.child_name\.trim\(\);\s*\}/g, '');

      content = content.replace(/const\s*child\s*=\s*\(s\.client\?\.child_name\s*\|\|\s*''\)\.toLowerCase\(\);/g, "const child = '';");
      
      content = content.replace(/const\s*childAge\s*=\s*profile\.child_age[^;]*;/g, "const childAge = '';");
      content = content.replace(/const\s*childAge\s*=\s*profileData\.child_age[^;]*;/g, "const childAge = '';");
      content = content.replace(/const\s*childAge\s*=\s*refreshedProfile\.child_age[^;]*;/g, "const childAge = '';");

      content = content.replace(/if\s*\(profileForm\.child_age\s*!==\s*undefined[^}]+\}/g, '');

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir(dir);
