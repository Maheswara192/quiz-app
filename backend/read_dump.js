const fs = require('fs');

try {
    const text = fs.readFileSync('pdf_dump.txt', 'utf16le');
    console.log(text.substring(0, 5000));
} catch (err) {
    console.error(err);
}
