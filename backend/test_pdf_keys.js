const pdf = require('pdf-parse');
console.log("Keys:", Object.keys(pdf));
if (pdf.default) {
    console.log("Found .default, type:", typeof pdf.default);
} else {
    console.log("No .default");
}
