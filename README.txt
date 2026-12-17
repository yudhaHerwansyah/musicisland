MIC - Music Island Creation website
====================================

FOLDER
  index.html   page structure and text
  style.css    colors, fonts and layout (colors are at the top, under :root)
  script.js    all the settings you edit + the page behavior
  images/      logo, hero background and team photos   (replace the pictures)
  audio/       your MP3 music samples                  (add your songs)

Keep everything in this one folder. To preview, double-click index.html.


1) CHANGE THE PICTURES  (images/ folder)
-----------------------------------------
Replace a file with your own, using the SAME FILE NAME, and refresh the page.
No code change needed.

  images/logo.png             your logo. Shown in the header, footer and as
                              the browser-tab icon. Square, PNG with a
                              transparent background works best (512x512).
  images/hero-bg.jpg          background of the top section. Wide photo,
                              about 1920x1080. A dark gradient is placed on
                              top so the text stays readable. To make the
                              photo brighter, open style.css, find ".hero"
                              and lower the two numbers 0.72 and 0.92.
  images/team/member-1.jpg    team photos, one per person, square
  ... member-4.jpg            (600x600 is plenty).

Using a different file name or format (for example logo.svg or hero.png)?
  - logo:        change "images/logo.png" in index.html (3 places)
  - hero:        change "images/hero-bg.jpg" in style.css
  - team photo:  change the "photo" line of that person in script.js
Tip: keep each picture under about 500 KB so the site loads fast.


2) PRICES AND DISCOUNTS  (script.js > PACKAGES)
-----------------------------------------------
Each package is one block. The prices in the file are EXAMPLES, replace them.

  name, service, desc, features   the text on the card
  price      regular price, number only, no dots or commas (3500000)
  discount   percent off, e.g. 20. Use 0 for no discount.
  unit       small text under the price, e.g. "per song"
  badge      optional label such as "Best value" (highlights the card)

The site calculates the final price itself. A package with a discount shows
the new price, the old price crossed out and a "-20%" tag. The package the
customer picks, with its final price, is written into the WhatsApp message.

To add a package, copy one block and paste it below. To remove one, delete
its block. Currency: change CURRENCY at the top of PACKAGES, for example
{ symbol: "RM", locale: "en-MY" }.


3) VIDEOS FROM YOUTUBE  (script.js > VIDEOS)
--------------------------------------------
Paste a normal YouTube link into "url". The thumbnail is fetched from
YouTube automatically, nothing to upload. These all work:
  https://www.youtube.com/watch?v=XXXXXXXXXXX
  https://youtu.be/XXXXXXXXXXX
  https://www.youtube.com/shorts/XXXXXXXXXXX

Once the site is online, clicking a thumbnail plays the video inside the
page. When you open index.html straight from your computer, YouTube does not
allow playing inside the page, so the button opens YouTube in a new tab.
That is normal and only affects the local preview.
The video must be Public or Unlisted on YouTube.
To add or remove a video, copy or delete a block in VIDEOS.


4) MUSIC SAMPLES  (audio/ folder)
---------------------------------
Recommended: upload MP3 files into the audio/ folder. The player on the site
then plays them directly, with the progress bar, and Netlify serves them like
any other file.

  1. Export your songs as MP3, 128-192 kbps (about 3-5 MB per song).
  2. Use simple file names without spaces: city-lights.mp3
  3. Copy them into the audio/ folder.
  4. In script.js > TRACKS set "file" to the same path, e.g.
         file: "audio/city-lights.mp3"
     and update title, genre and bpm.

If a file is missing, the track plays a short demo beat and shows a
"Demo preview" tag, so you can spot which files are not uploaded yet.
(YouTube links are used for the video section, not for music samples.)


5) CONTACT DETAILS  (script.js, top)
------------------------------------
  WA_NUMBER   WhatsApp number in international format, no +, e.g. 6281234567890
  SOCIAL      Instagram and website links
  TEAM        names, roles, bios, photo, tags


6) PUT THE SITE ONLINE FOR FREE (Netlify)
-----------------------------------------
  1. Open app.netlify.com/drop and sign in.
  2. Drag the WHOLE folder (the one containing index.html, images and audio)
     onto the page.
  3. Netlify gives you a link. Every time you change something, drag the
     folder onto the same site again ("Deploys" > "Drag and drop" in the
     site's dashboard) to update it.
  GitHub Pages and Cloudflare Pages work the same way.


7) PUBLIC REVIEWS  (free Firebase database)
-------------------------------------------
Reviews are stored in Firebase Firestore, so every visitor sees every review.
Until you finish this setup the Reviews section shows "Reviews are not
connected yet" and nobody can post.

  1. Go to console.firebase.google.com and sign in with a Google account.
     Click "Create a project", give it a name (for example mic-website).
     Google Analytics is optional, you can turn it off.

  2. Left menu: Build > Firestore Database > "Create database".
     Choose a location near your customers (for example asia-southeast1),
     then "Start in production mode".

  3. Open the "Rules" tab, replace everything with the rules below and click
     "Publish". They let anyone read reviews and add a valid one, but nobody
     can edit or delete reviews from the website.

       rules_version = '2';
       service cloud.firestore {
         match /databases/{database}/documents {
           match /reviews/{id} {
             allow read: if true;
             allow create: if request.resource.data.keys().hasOnly(
                 ['name', 'rating', 'service', 'text', 'createdAt'])
               && request.resource.data.name is string
               && request.resource.data.name.size() > 0
               && request.resource.data.name.size() <= 40
               && request.resource.data.rating is int
               && request.resource.data.rating >= 1
               && request.resource.data.rating <= 5
               && request.resource.data.service is string
               && request.resource.data.service.size() <= 40
               && request.resource.data.text is string
               && request.resource.data.text.size() >= 10
               && request.resource.data.text.size() <= 500
               && request.resource.data.createdAt is number;
             allow update, delete: if false;
           }
         }
       }

  4. Click the gear icon > Project settings > General. Under "Your apps"
     click the web icon (</>), register an app (skip Firebase Hosting).
     Firebase shows a firebaseConfig block. Copy each value into
     FIREBASE_CONFIG in script.js.

  5. Open the ONLINE site (not the double-clicked file), send a test review,
     then check Firestore Database > Data > reviews. It appears there and on
     the website for every visitor, on any device.

  If reviews do not show up for other people, check that:
   - the Rules from step 3 are published,
   - every value of FIREBASE_CONFIG is filled in (projectId especially),
   - you are looking at the online link, not an old copy of the site.

Managing reviews: to remove spam or an unwanted review, open Firestore
Database > Data > reviews, click the review and delete it. The apiKey in
FIREBASE_CONFIG is not a secret; the Rules are what protect your data.
