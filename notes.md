# DOCUMENTATION & CHANGES LOG

# 09/11/2026
Gaurav Rana Magar

* Made github kanban board

# 14/11/2026
Abdus Saboor Qudwai



* Added landing page ("index.html") with layout, header, navigation, hero section, project scope, advantage list and team 
* Added note.txt for DOCUMENTATION and developmental steps of the project
* Removed boilerplate text and unlinked text
* Modified "README.md" with complete team roster, project structure and AI credits

* README.md 
    team table, Git handles, Main file mapping and project structure guide

* index.html
    <head> includes metadata, viewport scaling, stylesheet link and analytics tracking tag.
    <header> includes logo container, brand tagline and navigation bar jumping to page sections.
    Hero Section includes main call-to-action button linking to the gameplay interface
    Scope Section includes what treasure hunt game is and who is it for
    Advantage Section include Bullet points highlighting the advantages of playing the game
    Team Section includes the whole roster and their roles
    Marketing Section includes X follow button as well as facebook page link

# 15/11/2026
Gaurav Rana Magar

* Fixed some minor errors on index.html made by Abdus

# 16/11/2026
Abdus Saboor Qudwai

* Did some work on /js api.js
* Updated README.md
* Updated index.html
* Added first entries in api.js

# 16/11/2026
Gaurav Rana Magar

* Added css for general use, hamburger menu when in mobile mode. Made a llittle bit responsive

Gaurav Rana Magar & Sarman Silwal

* Made major changes to index.html
  * Major changes in header, menu, credit and footer
  * Added hamburger menu when in mobile view
  * Added css properties
* Added css file
  * style.css - for general use like header and footer
  * index.css and app.css for specific index.html and app.html respectively
* Added in app.html
  * Call api to get all the available treasure hunts
NISCHAL GAJUREL
    Marketing Plan – Treasure Hunt App

1. Marketing Strategy

Our marketing strategy is to promote the Treasure Hunt app as an enjoyable and interactive activity. We want people to discover the app, try it with friends, and enjoy exploring through questions and challenges.

Our main strategies are:

Promote the app through social media.

Encourage friends and students to try it.

Share demonstrations of how the app works.

Highlight the fun, interactive experience.

Encourage users to recommend it to others.

2. Target Audience

Our main target audience is:

University and college students.

Young people who enjoy games and challenges.

Groups of friends looking for fun activities.

People interested in exploring new places.

We focus on these groups because they may enjoy interactive activities, friendly competition, and solving questions.

3. Social Media Promotion

Social media can help us reach more people without requiring a large advertising budget.

We are focusing to promote our app through:

Instagram: Share screenshots, short videos, and stories.

TikTok: Create short videos showing how the Treasure Hunt works.

Facebook: Share information with student groups and communities.

WhatsApp: Share the app with friends and classmates.

We can also encourage users to share their experiences and invite their friends.

4. Advertising the Treasure Hunt App

Our advertising should clearly explain what the app does and why people should try it.

Possible advertising methods:

Create a simple promotional poster.

Make a short demonstration video.

Show screenshots of the app.

Share a QR code or website link, if available.

Promote the app around the university or through student communities, with permission.

Example advertising message:

"Ready for a challenge? Explore, answer questions, and enjoy the adventure with our Treasure Hunt app. Play with friends and see how far you can go!"

5. My Personal Contribution to the Project

My contribution is to support the development and promotion of the Treasure Hunt application.

My responsibilities include:

Understanding the purpose and features of the application.

Contributing to the question-and-answer system.

Helping test the application and identify problems.

Suggesting ideas for marketing and promotion.

Preparing promotional content to attract potential users.



Abdus Saboor Qudwai

Made major updates to the project structure and documentation

Restructured the project layout and created documentation.txt

Updated README.md with the team roster, Git handles, main file mapping, project structure guide, and AI credits

Built and updated index.html

Added head metadata, viewport scaling, stylesheet link, and analytics tracking tag

Added header with logo container, brand tagline, and navigation links

Added hero section, project scope, advantages list, team section, and marketing links (X follow button and Facebook page link)

Worked on JavaScript and gameplay pages

Started /js/api.js with initial API entries and moved handleQRCode into /js

Updated start.html and app.html across gameplay updates

Connected location.js with question.html and added live score display

Added a progress bar along with bounce and shake animations

Fixed the run-out-of-time bug and moved HTML files in and out of the html/ folder

Improved question.html and button styling on 

Fixed a broken search pattern in showError that stopped the page from loading

Updated number, decimal, and text inputs for mobile (inputmode and enterkeyhint)

Replaced dropdown selection with choice buttons, styled them in CSS, and prevented accidental double-skips by disabling the skip button while skipping





# 23/11/2026
nischal gajurel

* implementing qr features

# 25/11/2026
* Added a rule that every answer gives +10 points
* added live score
* Added progress bar
* Added bounce and shake animations
* Fixed run-out-of-time bug


# 30/11/2026
* Fixed broken search pattern that was stopping question.html form running
* Updated number, decimal, and text inputs for mobile
* Replaced dropdown to MCQ style
* Disabled skip button while skipping so the players cannot double skip

# 30/11/2026
* fixed session handling
* Call API on Leaderboard
* Remove the one player name input from start.html to avoid the unnecessary repetition
* 12/9/2026
* updating css
* fixing error

# 11/12/2026
Nijhum Nicholas

* Added the QR code scanner to question.html using the Instascan library (js/instascan.min.js)
  * Added a "Scan QR code" button that opens the camera preview and closes it again
  * Scanned text is placed into the answer box, and the player still presses Submit
  * Added a button to switch between cameras on phones with front and back cameras
  * Fixed the blank instascan.min.js by replacing it with the full library file
  * Fixed the camera preview not showing by adding autoplay, playsinline and muted to the video element
* Checked js/location.js against question.html
  * Location is sent when the page opens, every 2 minutes, and just before each answer
  * Location updates stop when the hunt finishes or the session expires
* Added a retry button for when a question fails to load
