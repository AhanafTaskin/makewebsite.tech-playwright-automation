# makewebsite.tech Playwright Automation
## Description
A Playwright end-to-end test for the product order journey on a makewebsite.tech test shop. The test covers:
1. Opening the shop.
2. Adding a product to the cart.
3. Entering the customer's name, phone number and address.
4. Placing the order and verifying the confirmation.
## Technologies Used
1. JavaScript
2. Node.js
3. Playwright
## How to Run
Clone the repository
```bash
git clone https://github.com/AhanafTaskin/makewebsite.tech-playwright-automation.git
```
Move to the project folder
```bash
cd makewebsite.tech-playwright-automation
```
Install dependencies
```bash
npm install
```
Install Playwright browsers
```bash
npx playwright install
```
Run the order test in headed mode
```bash
npx playwright test productorder.spec.js --headed
```
Run it only on Chromium, in headed mode
```bash
npx playwright test productorder.spec.js --project=chromium --headed
```
## Notes
1. Install Node.js before running the script