# Redux DevTools evidence

1. Start Contact Manager in development mode and open it in a browser with the Redux DevTools extension.
2. Sign in. Add a contact, edit its city, toggle its favourite flag, and confirm its deletion from the details page. Perform these actions in one tab without refreshing so they appear in one action history.
3. In browser DevTools, select **Redux** and choose **Lab 14 Contact Manager**. Select `contacts/contactRemoved` or `contacts/favoriteToggled` and open the **Diff** tab.
4. Capture the window with the action list and diff visible. Save it as `redux-devtools.png` in this folder and include a copy in `../../screenshots/contacts/`.

Use the history controls to inspect earlier Redux states during the lab demonstration.
