const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function generatePDF() {
    console.log('Starting PDF generation...');
    
    // Read the markdown content
    const markdownContent = fs.readFileSync('PHARMACEUTICAL_ASSISTANT_REPORT.md', 'utf8');
    
    // Convert markdown to HTML
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Pharmaceutical Assistant - Project Report</title>
        <style>
            body {
                font-family: 'Arial', sans-serif;
                line-height: 1.6;
                margin: 0;
                padding: 20px;
                color: #333;
            }
            
            h1 {
                color: #2c3e50;
                border-bottom: 3px solid #3498db;
                padding-bottom: 10px;
                text-align: center;
            }
            
            h2 {
                color: #34495e;
                border-bottom: 2px solid #ecf0f1;
                padding-bottom: 5px;
                margin-top: 30px;
            }
            
            h3 {
                color: #7f8c8d;
                margin-top: 25px;
            }
            
            h4 {
                color: #95a5a6;
                margin-top: 20px;
            }
            
            .student-info {
                background-color: #ecf0f1;
                padding: 15px;
                border-radius: 5px;
                margin: 20px 0;
                text-align: center;
                font-weight: bold;
            }
            
            .toc {
                background-color: #f8f9fa;
                padding: 20px;
                border-radius: 5px;
                margin: 20px 0;
            }
            
            .toc ul {
                list-style-type: none;
                padding-left: 0;
            }
            
            .toc li {
                margin: 5px 0;
            }
            
            .toc a {
                text-decoration: none;
                color: #3498db;
            }
            
            .toc a:hover {
                text-decoration: underline;
            }
            
            table {
                width: 100%;
                border-collapse: collapse;
                margin: 20px 0;
            }
            
            th, td {
                border: 1px solid #ddd;
                padding: 12px;
                text-align: left;
            }
            
            th {
                background-color: #3498db;
                color: white;
            }
            
            tr:nth-child(even) {
                background-color: #f2f2f2;
            }
            
            code {
                background-color: #f4f4f4;
                padding: 2px 4px;
                border-radius: 3px;
                font-family: 'Courier New', monospace;
            }
            
            pre {
                background-color: #f8f9fa;
                padding: 15px;
                border-radius: 5px;
                overflow-x: auto;
                border-left: 4px solid #3498db;
            }
            
            pre code {
                background-color: transparent;
                padding: 0;
            }
            
            blockquote {
                border-left: 4px solid #3498db;
                margin: 20px 0;
                padding-left: 20px;
                font-style: italic;
                color: #7f8c8d;
            }
            
            img {
                max-width: 100%;
                height: auto;
                display: block;
                margin: 20px auto;
                border: 1px solid #ddd;
                border-radius: 5px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            
            .figure-caption {
                text-align: center;
                font-style: italic;
                color: #7f8c8d;
                margin-top: 10px;
                font-size: 0.9em;
            }
            
            .success-check {
                color: #27ae60;
                font-weight: bold;
            }
            
            .architecture-diagram {
                text-align: center;
                font-family: 'Courier New', monospace;
                background-color: #f8f9fa;
                padding: 20px;
                border-radius: 5px;
                margin: 20px 0;
            }
            
            .page-break {
                page-break-before: always;
            }
            
            @media print {
                body {
                    font-size: 12pt;
                }
                
                h1 {
                    font-size: 18pt;
                }
                
                h2 {
                    font-size: 16pt;
                }
                
                h3 {
                    font-size: 14pt;
                }
                
                .page-break {
                    page-break-before: always;
                }
            }
        </style>
    </head>
    <body>
        ${markdownContent
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/```json\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/```javascript\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/```html\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/```css\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/```bash\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/```\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n- (.*$)/gim, '<li>$1</li>')
            .replace(/\n1\. (.*$)/gim, '<li>$1</li>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/✅/g, '<span class="success-check">✅</span>')
            .replace(/⚠️/g, '⚠️')
            .replace(/🚨/g, '🚨')
            .replace(/💊/g, '💊')
            .replace(/🏥/g, '🏥')
            .replace(/📱/g, '📱')
            .replace(/🌐/g, '🌐')
            .replace(/⚡/g, '⚡')
            .replace(/🔍/g, '🔍')
            .replace(/📋/g, '📋')
            .replace(/⏰/g, '⏰')
            .replace(/🔄/g, '🔄')
            .replace(/🍷/g, '🍷')
            .replace(/🛡️/g, '🛡️')
            .replace(/🤖/g, '🤖')
            .replace(/📝/g, '📝')
            .replace(/💡/g, '💡')
            .replace(/🌿/g, '🌿')
            .replace(/🥗/g, '🥗')
            .replace(/💧/g, '💧')
            .replace(/🍎/g, '🍎')
            .replace(/🚫/g, '🚫')
            .replace(/🏃‍♂️/g, '🏃‍♂️')
            .replace(/⚠️/g, '⚠️')
            .replace(/📏/g, '📏')
            .replace(/📞/g, '📞')
            .replace(/🗺️/g, '🗺️')
            .replace(/🎓/g, '🎓')
            .replace(/🕐/g, '🕐')
            .replace(/🚗/g, '🚗')
            .replace(/🏥/g, '🏥')
            .replace(/⭐/g, '⭐')
            .replace(/📍/g, '📍')
            .replace(/🕒/g, '🕒')
            .replace(/✓/g, '✓')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
            .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1"><div class="figure-caption">$1</div>')
        }
    </body>
    </html>
    `;
    
    // Write HTML to temporary file
    fs.writeFileSync('temp_report.html', htmlContent);
    
    // Launch browser and generate PDF
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Load the HTML file
    await page.goto(`file://${path.resolve('temp_report.html')}`, {
        waitUntil: 'networkidle0'
    });
    
    // Generate PDF
    await page.pdf({
        path: 'PHARMACEUTICAL_ASSISTANT_REPORT.pdf',
        format: 'A4',
        margin: {
            top: '20mm',
            right: '20mm',
            bottom: '20mm',
            left: '20mm'
        },
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div style="font-size: 10px; text-align: center; width: 100%; color: #666;">Pharmaceutical Assistant - Project Report</div>',
        footerTemplate: '<div style="font-size: 10px; text-align: center; width: 100%; color: #666;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>'
    });
    
    await browser.close();
    
    // Clean up temporary file
    fs.unlinkSync('temp_report.html');
    
    console.log('PDF generated successfully: PHARMACEUTICAL_ASSISTANT_REPORT.pdf');
}

// Check if puppeteer is installed
try {
    require('puppeteer');
    generatePDF().catch(console.error);
} catch (error) {
    console.log('Puppeteer not found. Installing...');
    const { execSync } = require('child_process');
    try {
        execSync('npm install puppeteer', { stdio: 'inherit' });
        console.log('Puppeteer installed successfully. Generating PDF...');
        generatePDF().catch(console.error);
    } catch (installError) {
        console.error('Failed to install puppeteer:', installError.message);
        console.log('Please run: npm install puppeteer');
    }
} 