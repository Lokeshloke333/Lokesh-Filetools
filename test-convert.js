const fs = require('fs');

async function testConvert() {
  const formData = new FormData();
  
  // Need to create a blob for the file
  const buffer = fs.readFileSync('public/apple-touch-icon.png');
  const blob = new Blob([buffer], { type: 'image/png' });
  formData.append('file', blob, 'test.png');
  formData.append('targetFormat', 'WEBP');
  formData.append('quality', '80');
  formData.append('stripMetadata', 'true');

  try {
    const response = await fetch('http://localhost:3000/api/image/convert', {
      method: 'POST',
      body: formData
    });
    
    console.log('Status:', response.status);
    console.log('Headers:', Object.fromEntries(response.headers.entries()));
    if (!response.ok) {
      const text = await response.text();
      console.log('Error:', text);
    } else {
      console.log('Success! Got blob size:', (await response.blob()).size);
    }
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

testConvert();
