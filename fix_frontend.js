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
      
      // Remove child_name: '', etc.
      content = content.replace(/child_name:\s*[^,\n]+,?\s*/g, '');
      content = content.replace(/child_age:\s*[^,\n]+,?\s*/g, '');
      
      // QuickContactModal
      content = content.replace(/const\s*\[childName,\s*setChildName\]\s*=\s*useState\([^)]*\);/g, '');
      content = content.replace(/setChildName\([^)]*\);/g, '');
      
      // JSX inputs
      // E.g., <input name="child_name" />
      // We'll have to manually patch some via regex
      
      // Profile page
      content = content.replace(/const\s*childName\s*=\s*profile(Data)?\.child_name[^;]*;/g, '');
      content = content.replace(/if\s*\(profileForm\.child_name\s*!==\s*undefined\s*&&\s*profileForm\.child_name\s*!==\s*null\)\s*\{[\s\S]*?\}/g, '');
      
      // UserModal.jsx inputs
      content = content.replace(/<div[^>]*>\s*<label[^>]*>\s*Child Name[\s\S]*?<\/div>/g, (match) => {
          if(match.includes('child_name')) return '';
          return match;
      });

      // QuickContactModal inputs
      content = content.replace(/<div[^>]*>\s*<label[^>]*>\s*Child's Name[\s\S]*?<\/div>/g, (match) => {
        if(match.includes('childName')) return '';
        return match;
      });
      content = content.replace(/<div[^>]*>\s*<label[^>]*>\s*Child Name[\s\S]*?<\/div>/g, (match) => {
        if(match.includes('childName') || match.includes('child_name')) return '';
        return match;
      });
      
      // Any text interpolations
      content = content.replace(/\{session\.client\?\.child_name\s*\|\|\s*'—'\}/g, "{session.client?.first_name || '—'}");
      content = content.replace(/\{session\.client\?\.child_name\s*\|\|\s*"—"\}/g, "{session.client?.first_name || '—'}");
      content = content.replace(/\{session\.client\.child_name\}/g, "");
      content = content.replace(/\{session\.client\?\.child_name\}/g, "");
      content = content.replace(/\{session\.client\.child_age\}/g, "");
      content = content.replace(/\{session\.client\?\.child_age\}/g, "");
      
      content = content.replace(/\{session\.client\?\.child_name\s*&&\s*\([\s\S]*?\)\}/g, "");

      // Messages
      content = content.replace(/\$\{conversation\.client\?\.child_name\s*\|\|\s*'—'\}/g, "${conversation.client?.first_name || '—'}");
      content = content.replace(/\$\{conversation\.client\?\.child_name\}/g, "${conversation.client?.first_name}");

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir(dir);
console.log('Done processing frontend');
