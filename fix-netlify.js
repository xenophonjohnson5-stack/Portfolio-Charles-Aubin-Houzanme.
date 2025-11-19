// fix-netlify.js - Corrige les chemins pour Netlify
const fs = require('fs');
const path = require('path');

// Liste des fichiers à modifier
const files = [
  'src/components/Hero.jsx',
  'src/components/About.jsx',
  'src/components/Portfolio.jsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remplace les chemins absolus par relatifs
    content = content.replace(/src="\/images\//g, 'src="./images/');
    content = content.replace(/src='\/images\//g, "src='./images/");
    content = content.replace(/src={\"\/images\//g, 'src={"images/');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file} corrigé`);
  }
});

console.log('✅ Tous les chemins d\'images ont été corrigés pour Netlify !');