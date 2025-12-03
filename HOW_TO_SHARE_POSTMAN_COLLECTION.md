# How to Share/Deliver Postman Collection

## Option 1: Include in GitHub Repository (Recommended)

**Status:** ✅ Already included!

The Postman collection is already in your repository at:
```
postman/notification-preferences.postman_collection.json
```

**How to share:**
1. Push your code to GitHub
2. Share the repository URL
3. Instruct evaluators to download the collection from:
   ```
   https://github.com/your-username/your-repo/blob/main/postman/notification-preferences.postman_collection.json
   ```
4. They can click "Download" or "Raw" to get the file

---

## Option 2: Postman Public API Network

### Steps to Publish:

1. **Open Postman**
2. **Import the collection:**
   - Click "Import"
   - Select `postman/notification-preferences.postman_collection.json`
   - Click "Import"

3. **Publish to Public API Network:**
   - Click on the collection name
   - Click the "..." (three dots) menu
   - Select "Publish"
   - Choose "Public API Network"
   - Fill in details:
     - Collection name: "Notification Preferences API"
     - Description: "Backend service for managing user notification preferences"
     - Version: "1.0.0"
   - Click "Publish"

4. **Get the Public URL:**
   - After publishing, you'll get a public URL like:
     ```
     https://www.postman.com/your-workspace/collection/xxxxx
     ```
   - Share this URL with evaluators

---

## Option 3: Postman Workspace Sharing

1. **Create a Postman Workspace:**
   - Open Postman
   - Click "Workspaces" → "Create Workspace"
   - Name it (e.g., "Notification Preferences Assignment")
   - Set visibility to "Public" or "Team"

2. **Add Collection to Workspace:**
   - Import the collection into this workspace

3. **Share Workspace URL:**
   - Copy the workspace URL
   - Share with evaluators

---

## Option 4: Direct File Sharing

### Via GitHub (Best Option):
1. Upload to GitHub repository
2. Share the raw file URL:
   ```
   https://raw.githubusercontent.com/your-username/your-repo/main/postman/notification-preferences.postman_collection.json
   ```
3. Evaluators can:
   - Click the URL to view
   - Right-click → "Save As" to download
   - Or import directly in Postman using the URL

### Via File Sharing Services:
- Upload to Google Drive / Dropbox / OneDrive
- Share the download link
- Make sure link is accessible

---

## Option 5: Postman Collection Link (Recommended for Assignment)

### Create a Shareable Link:

1. **In Postman:**
   - Open the collection
   - Click "Share" button
   - Select "Get Public Link"
   - Copy the link (e.g., `https://www.postman.com/collections/xxxxx`)

2. **Add to README.md:**
   Add this section to your README:

   ```markdown
   ## Postman Collection
   
   You can import the Postman collection in two ways:
   
   1. **Download from repository:**
      - File: `postman/notification-preferences.postman_collection.json`
   
   2. **Import via URL:**
      - [Postman Collection Link](https://www.postman.com/collections/your-collection-id)
   ```

---

## Recommended Approach for Assignment

### Best Option: Include in GitHub + Add Instructions

1. ✅ **Already Done:** Collection is in `postman/` folder
2. **Add to README.md:**
   Add a section explaining how to import:

   ```markdown
   ## Testing with Postman
   
   ### Import Collection
   
   1. Open Postman
   2. Click "Import"
   3. Select "Upload Files"
   4. Choose `postman/notification-preferences.postman_collection.json`
   5. Click "Import"
   
   ### Set Environment Variable
   
   The collection uses a `baseUrl` variable:
   - Default: `http://localhost:3000`
   - Update if your server runs on a different port
   
   ### Run Tests
   
   Run requests in this order:
   1. Health Check
   2. Organizations → Create Organization
   3. Users → Create Admin User, Create Customer User
   4. Groups → Create Groups
   5. Topics → Create Topics
   6. Preferences → Set Preferences
   7. Decision Logic → Run all 5 decision tests
   ```

---

## Quick Summary

**For Assignment Submission:**

✅ **Already Complete:**
- Collection file is in repository: `postman/notification-preferences.postman_collection.json`
- README mentions the collection
- cURL commands are also provided as alternative

**What to Mention in Submission:**
- "Postman collection is included in the repository at `postman/notification-preferences.postman_collection.json`"
- "Import this file into Postman to test all endpoints"
- "Alternatively, use cURL commands from `CURL_COMMANDS.md`"

**Optional Enhancement:**
- Publish to Postman Public API Network for a shareable URL
- Add import instructions to README

---

## Current Status

✅ Collection file: `postman/notification-preferences.postman_collection.json`  
✅ Ready for GitHub upload  
✅ Can be imported directly into Postman  
✅ All required tests included (5+ decision tests)

**You're all set!** The collection is ready to be shared via GitHub repository.

