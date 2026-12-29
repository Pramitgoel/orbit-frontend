# Sidewalk Assignment 2 JSFiddle

This is the self-contained browser demo for the Sidewalk assignment. It has no build step and uses static sample data so it can be pasted directly into JSFiddle.

1. Paste only `<div id="app"></div>` into the HTML panel. The full `index.html` is a standalone browser wrapper and links the other two local files.
2. Paste `styles.css` into the CSS panel.
3. Paste `script.js` into the JavaScript panel.

The demo includes Home, Explore, profile details, saved profiles, account, and create/edit profile views. It also includes the required email check: logging in with an email that already has a saved profile goes directly to Explore; a new email goes to Create Profile with that email pre-filled. Logging out clears only the current session, so the same email can reuse its saved profile later. Profile records are stored in the browser's local storage for this standalone demo. Navigation uses the URL hash, so it works without a server or external framework.

The updated JSFiddle flow is:

1. Open **Account** and enter an email.
2. Click **Log in**.
3. Existing email → Explore. New email → Create Profile.
4. Save the profile, log out, and log back in with the same email to verify reuse.
