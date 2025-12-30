# Email Configuration Guide

## Gmail Setup

To send emails from Gmail, you need to create an App Password:

1. Go to your Google Account: https://myaccount.google.com/
2. Select **Security**
3. Under "Signing in to Google," select **2-Step Verification** (enable it if not already)
4. At the bottom, select **App passwords**
5. Select app: **Mail**
6. Select device: **Other (Custom name)** → Enter "Skanda Monitor"
7. Click **Generate**
8. Copy the 16-character password
9. Update `.env` file with:
   ```
   EMAIL_PASSWORD=your_16_character_app_password
   ```

## Environment Variables

Update these in your `.env` file:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=marunrajava@gmail.com
EMAIL_PASSWORD=your_app_password_here
EMAIL_FROM=marunrajava@gmail.com
EMAIL_TO=marunraj1303@gmail.com
```

## CSV Format

The email will contain a CSV file with these columns:
- Name (username)
- Created Date
- Is User
- Roles

## Schedule

The email will be sent automatically at **12:15 PM IST** daily with data from the last 24 hours.
