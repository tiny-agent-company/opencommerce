# README visuals

Re-records the hero on the front page from a real run of chat.opencommerce.sh. Nothing is bought: the run stops when the agent asks for a delivery address.

```bash
npm i --no-save playwright@1.49.1 && npx playwright install chromium
ASK="Adidas Samba OG in white, size W 11 / M 10 at adidas.com" STORE=adidas.com PRICE='$110.00' node record.mjs
node compose.mjs light && node compose.mjs dark
for t in light dark; do img2webp -loop 0 -min_size -lossy -q 90 -m 6 -d 67 hero-$t/*.png -o ../../.github/assets/hero-$t.webp; done
```

Live runs differ. Check the frames, then set the segment times in `SEG` in `compose.mjs` to the new run's marks (printed by `record.mjs`).
