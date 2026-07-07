const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk(srcDir);

let count = 0;
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // For Home.jsx and BlogDetail.jsx hero images, use fetchpriority="high"
  if (file.endsWith('Home.jsx')) {
    const oldTag = `<img \n                  src={heroIllustration} `;
    if (content.includes(oldTag)) {
      content = content.replace(oldTag, `<img fetchpriority="high" \n                  src={heroIllustration} `);
      changed = true;
    }
  } else if (file.endsWith('BlogDetail.jsx')) {
    const oldTag = `<img \n            src={post.imgUrl}`;
    if (content.includes(oldTag)) {
      content = content.replace(oldTag, `<img fetchpriority="high" \n            src={post.imgUrl}`);
      changed = true;
    }
  }

  // For all other img tags, add loading="lazy" decoding="async" if not already present
  // A simple regex to catch <img or <img...
  const imgRegex = /<img(?!\s*(?:loading=|fetchpriority=))/g;
  if (imgRegex.test(content)) {
    content = content.replace(imgRegex, '<img loading="lazy" decoding="async"');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    count++;
    console.log(`Updated images in ${path.basename(file)}`);
  }
});

console.log(`Updated ${count} files.`);
