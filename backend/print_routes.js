const fs = require('fs');
const path = require('path');

try {
    const serverPath = path.join(__dirname, 'server.js');
    let content = fs.readFileSync(serverPath, 'utf8');
    
    const debugSnippet = `
    console.log('\\n--- REGISTERED ROUTES ---');
    app._router.stack.forEach(r => {
        if (r.route) {
            console.log(Object.keys(r.route.methods).join(',').toUpperCase() + ' ' + r.route.path);
        }
    });
    console.log('-------------------------\\n');
    app.listen(port`;

    content = content.replace(/app\.listen\(\s*port/, debugSnippet);
    fs.writeFileSync(path.join(__dirname, 'server_debug.js'), content);
    console.log('✅ Created server_debug.js. Execute it to see routes.');
} catch (err) {
    console.error(err);
}
