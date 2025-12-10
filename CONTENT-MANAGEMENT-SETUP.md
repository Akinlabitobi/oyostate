# Website Content Management System - Setup Guide

## Overview
The Content Management System (CMS) allows admins to edit all website content directly from the admin dashboard without touching code. Changes reflect immediately on the live website.

---

## ✅ STEP 1: Database Setup

### Run the SQL Script in Supabase

1. **Open your Supabase Dashboard**
   - Go to https://supabase.com
   - Select your project

2. **Navigate to SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Copy and Paste the SQL Script**
   - Open the file: `add-content-table.sql` (in your project root)
   - Copy ALL the content
   - Paste it into the Supabase SQL Editor

4. **Execute the Script**
   - Click "Run" or press `Ctrl+Enter`
   - You should see: "Success. No rows returned"

### What This Does:
- Creates a new `Content` table in your database
- Adds indexes for fast queries
- Pre-populates with your current leadership profiles:
  - State Commander
  - DMC Admin & Logistics
  - State Provost
  - AC Welfare and Medical Service
  - Chief of Staff

---

## ✅ STEP 2: Verify Installation

### Check if Content Table Exists

1. In Supabase, go to **Table Editor**
2. Look for a table named **"Content"**
3. Click on it to view the pre-populated leadership data

You should see 5 rows with leadership information already loaded.

---

## ✅ STEP 3: Access Content Management

### Login to Admin Dashboard

1. **Start your development server** (if not running):
   ```bash
   npm run dev
   ```

2. **Navigate to Admin Dashboard**:
   - Go to: `http://localhost:3000/admin`
   - Login with your super admin credentials:
     - Email: `superadmin@mow.com`
     - Password: `admin123`

3. **Find the "Website Content" Tab**:
   - Look for the sidebar menu
   - Click on **"Website Content"** (icon: pencil/edit)

---

## 📝 How to Use the Content Management System

### Understanding Content Sections

The CMS organizes content into 5 sections:

| Section | Description | Examples |
|---------|-------------|----------|
| **Leadership** | All leadership profiles | State Commander, Provost, Chief of Staff |
| **Hero** | Homepage hero/banner content | Main headline, tagline, background images |
| **About** | About page content | Mission, vision, history |
| **Footer** | Footer information | Address, contact, social media |
| **Contact** | Contact page details | Office location, phone, email |

---

### Editing Leadership Profiles

#### Current Leadership Format:
Each profile uses this format:
```
Title: STATE COMMANDER
Value: The State Commander is the highest-ranking officer...
Image: /image/yeeken.jpg
```

#### For Profiles with Subtitles (like DMC Admin):
Use the `||` separator:
```
Value: DSC ADMIN AND LOGISTICS||Overseeing administrative operations...
```
- Part before `||` = Subtitle (in blue)
- Part after `||` = Full description

#### Steps to Edit:
1. Click the **"Leadership"** filter button
2. Find the profile you want to edit
3. Click **"Edit"** button on the card
4. Modify:
   - **Title**: Main heading (e.g., "STATE COMMANDER")
   - **Value**: Description (use `||` for subtitle)
   - **Image URL**: Path to image (e.g., `/image/commander.jpg`)
   - **Display Order**: Number to control position (1, 2, 3...)
5. Click **"Update Content"**
6. Check the homepage - changes appear immediately!

---

### Adding New Leadership Members

1. Click **"Add leadership Content"** button
2. Fill in the form:
   - **Key**: Unique identifier (auto-formats to lowercase with underscores)
     - Example: `deputy_commander` or `training_officer`
   - **Title**: Display name
     - Example: "DEPUTY STATE COMMANDER"
   - **Content Type**: Select "Profile (with subtitle)"
   - **Content Value**: 
     - Format: `Position||Description`
     - Example: `Deputy State Commander||Assists the State Commander in...`
   - **Image URL**: `/image/deputy.jpg`
   - **Display Order**: 6 (for next position)
   - **Active**: ✓ (checked to show on website)
3. Click **"Add Content"**

---

### Managing Content

#### Actions Available:
- **Edit**: Modify title, description, image, order
- **Activate/Deactivate**: Show/hide on website without deleting
- **Delete**: Permanently remove (use with caution!)

#### Tips:
- Use **Display Order** to arrange how profiles appear (1 = first, 2 = second, etc.)
- **Deactivate** instead of delete if you want to temporarily hide content
- Keep **Keys** unique and descriptive for easy management

---

## 🎨 Content Types Explained

| Type | When to Use | Format Example |
|------|-------------|----------------|
| **Text** | Simple paragraphs | Plain text |
| **Profile** | Leadership with subtitle | `Subtitle||Description` |
| **HTML** | Rich formatting needed | `<b>Bold</b> text` |
| **Image Only** | Just an image | Value can be empty |
| **JSON** | Complex data structures | `{"key": "value"}` |

---

## 🔄 How Changes Appear on Website

### Immediate Reflection
When you edit content in the admin dashboard:

1. **Save** the content
2. **Refresh** the homepage (`http://localhost:3000`)
3. Changes appear **immediately** - no code deployment needed!

### What Gets Updated:
- ✅ Leadership profiles on homepage
- ✅ Profile names and titles
- ✅ Descriptions and subtitles  
- ✅ Images
- ✅ Order of appearance

---

## 🚀 Future Content Sections (Ready to Add)

The system is ready for you to add content for:

### Hero Section
- Main homepage banner text
- Tagline
- Background images
- Call-to-action buttons

### About Page
- Mission statement
- Vision statement
- Organization history
- Core values

### Footer
- Office address
- Contact information
- Social media links
- Quick links

### Contact Page
- Office locations
- Phone numbers
- Email addresses
- Office hours

**To add these**: Just create new content entries with `section` set to `hero`, `about`, `footer`, or `contact`.

---

## 📂 File Structure

```
/app
  /api
    /content
      route.ts          # API for content CRUD operations
  /admin
    page.tsx           # Admin dashboard with Content tab
  page.tsx             # Homepage (fetches leadership content)

/prisma
  schema.prisma        # Content model definition

add-content-table.sql  # Database setup script
```

---

## 🛠️ Troubleshooting

### Content Not Showing on Homepage?
1. Check if content is marked as **Active** (green badge)
2. Verify **Section** is set to "leadership"
3. Hard refresh the page (Ctrl+F5)

### Can't See Content Tab in Admin?
1. Make sure you're logged in as admin
2. Check if the SQL script ran successfully in Supabase
3. Restart your dev server

### Images Not Loading?
1. Verify image path starts with `/image/`
2. Check if image file exists in `/public/image/` folder
3. Image filenames are case-sensitive

### Getting API Errors?
1. Check browser console for error details
2. Verify Supabase connection is working
3. Make sure `Content` table exists in database

---

## 🎯 Quick Start Checklist

- [ ] Run SQL script in Supabase (`add-content-table.sql`)
- [ ] Verify Content table exists in Supabase
- [ ] Login to admin dashboard
- [ ] Navigate to "Website Content" tab
- [ ] Click "Leadership" section
- [ ] See 5 pre-loaded leadership profiles
- [ ] Click "Edit" on any profile
- [ ] Make a change and save
- [ ] Refresh homepage to see changes
- [ ] Success! 🎉

---

## 📞 Need Help?

Common operations:

**Change State Commander Photo:**
1. Upload new image to `/public/image/` folder
2. Admin → Website Content → Leadership
3. Edit "STATE COMMANDER" profile
4. Change Image URL to new path
5. Save

**Reorder Leadership:**
1. Edit each profile
2. Change Display Order numbers
3. Save all profiles
4. Lower numbers appear first

**Hide a Leader Temporarily:**
1. Find the profile
2. Click "Deactivate" button
3. Profile hidden from website but not deleted

**Add More Leaders:**
1. Click "Add leadership Content"
2. Fill in all fields
3. Use next sequential Display Order number
4. Save and check homepage

---

## 🔐 Security Notes

- Only **SUPER_ADMIN** and **ADMIN** roles can access Content Management
- All changes are logged with timestamps
- Database handles validation and prevents duplicates
- Always test changes on staging before production

---

## 📈 What's Next?

Once you're comfortable managing leadership content, you can expand to:
1. Add hero section content
2. Manage about page sections
3. Update footer information
4. Create contact page entries
5. Build completely custom content types

The system is fully extensible - you can add any content type for any section of your website!

---

## ✨ Benefits

✅ **No Code Required** - Admins can update content without developers  
✅ **Instant Updates** - Changes reflect immediately on the website  
✅ **Safe Management** - Deactivate instead of delete  
✅ **Organized** - Content grouped by sections  
✅ **Flexible** - Supports text, images, HTML, and JSON  
✅ **Trackable** - All changes timestamped  
✅ **Scalable** - Easy to add new sections and types  

---

**Congratulations!** 🎊 Your website now has a professional Content Management System!
