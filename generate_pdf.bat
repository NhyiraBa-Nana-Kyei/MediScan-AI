@echo off
echo ========================================
echo Pharmaceutical Assistant PDF Generator
echo ========================================
echo.

echo Installing dependencies...
npm install puppeteer

echo.
echo Generating PDF report...
node generate_pdf.js

echo.
echo PDF generation complete!
echo Check for: PHARMACEUTICAL_ASSISTANT_REPORT.pdf
echo.
pause 