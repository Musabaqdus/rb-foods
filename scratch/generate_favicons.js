const sharp = require('sharp');
const fs = require('fs');

async function generateFavicons() {
  const source = 'public/logos/rbfoods-icon-color.png';

  // 1. 32x32 PNG for app/icon.png & public
  await sharp(source)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('app/icon.png');
  console.log('Created app/icon.png');

  // Copy to public/favicon-32x32.png
  await sharp(source)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/favicon-32x32.png');
  console.log('Created public/favicon-32x32.png');

  // 2. 16x16 PNG for public/favicon-16x16.png
  await sharp(source)
    .resize(16, 16, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/favicon-16x16.png');
  console.log('Created public/favicon-16x16.png');

  // 3. 180x180 for Apple touch icon
  await sharp(source)
    .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('app/apple-icon.png');
  console.log('Created app/apple-icon.png');

  await sharp(source)
    .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/apple-touch-icon.png');
  console.log('Created public/apple-touch-icon.png');

  // 4. Create standard 48x48 PNG and save as favicon.ico
  // Most modern browsers and Next.js handle 32x32/48x48 PNG as favicon.ico or icon
  const icoBuffer32 = await sharp(source)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  fs.writeFileSync('public/favicon.ico', icoBuffer32);
  fs.writeFileSync('app/favicon.ico', icoBuffer32);
  console.log('Created public/favicon.ico and app/favicon.ico');
}

generateFavicons().catch(console.error);
