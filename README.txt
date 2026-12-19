StaloZaidimaiLT — starter website

To preview on Windows:
1. Extract the ZIP file.
2. Open the StaloZaidimaiLT folder.
3. Double-click index.html. It should open in your browser.

The website opens in Lithuanian by default. Use LT / EN in the top-right corner to change the interface language. Game names stay in their original language and card abilities remain translated into Lithuanian.

Project files:
- index.html: page structure
- styles.css: appearance and mobile layout
- app.js: search, filters, language switch, and page behaviour
- data/games.js: game and translation content

Adding another game later:
Open data/games.js and add another game object to the GAMES array. Include title, descriptionLt, descriptionEn, editions, and entries. Each entry needs name (original name), edition (matching an edition id), and translation (Lithuanian).

This is a local starter version, not yet published on the internet. The translations are working drafts and have not been independently verified against the physical cards.
