ANANSE MATHS: HOW TO LAUNCH IT

This folder is the whole app. It needs a web address of its own that starts with https.
There is no database and no monthly server to pay for.

1. PUT IT ONLINE (free)
   GitHub Pages: create a free GitHub account, make a public repository, upload every file in
   this folder, then open Settings > Pages and choose the main branch. GitHub gives you a link.
   Any host for plain web files works the same way (Netlify, Cloudflare Pages, Railway).

2. PUT IT ON A PHONE
   iPhone or iPad: open the link in Safari, tap Share, then "Add to Home Screen".
   Android: open the link in Chrome, tap the three dots, then "Add to Home screen" or "Install app".
   Open it once while online. After that it also works without data.

3. SHARE IT
   Send the link on WhatsApp, or turn it into a QR code for a school notice board.

4. CHANGE IT LATER
   Upload the changed files, and raise the number in the first line of code in sw.js
   (ananse-maths-v1 becomes ananse-maths-v2) so phones fetch the new version.

5. APP STORES (optional, later)
   Google Play charges 25 US dollars once. Apple charges 99 US dollars every year.
   Both have extra rules for children's apps: read them, and prepare a privacy policy, first.

FILES
   index.html   page and styles        games.js   the 18 games
   app.js       screens and progress   sw.js      makes it work offline
   manifest.json, icon-*.png           name and icon on the phone
   baloo-*.woff2                       Baloo 2 font, free to use (see font-licence.txt)
