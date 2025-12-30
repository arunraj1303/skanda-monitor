import axios from 'axios';
import { ConfidentialClientApplication } from '@azure/msal-node';
import { createObjectCsvWriter } from 'csv-writer';
import * as fs from 'fs';
import * as path from 'path';
import { generateVUsersEmailTemplate } from '../templates/vusers-email.template';

// MSAL configuration for Microsoft 365
const msalConfig = {
  auth: {
    clientId: process.env.CLIENT_ID || '',
    authority: `https://login.microsoftonline.com/${process.env.TENANT_ID}`,
    clientSecret: process.env.CLIENT_SECRET || '',
  },
};

const cca = new ConfidentialClientApplication(msalConfig);

// Get Access Token from Microsoft Graph API
async function getAccessToken(): Promise<string> {
  const tokenResponse = await cca.acquireTokenByClientCredential({
    scopes: ['https://graph.microsoft.com/.default'],
  });
  return tokenResponse!.accessToken;
}

// Send email using Microsoft Graph API
async function sendGraphEmail(to: string | string[], subject: string, htmlContent: string, attachments?: any[]): Promise<any> {
  const token = await getAccessToken();

  // Handle multiple recipients
  const recipients = Array.isArray(to) ? to : to.split(',').map(email => email.trim());
  
  const message: any = {
    message: {
      subject: subject,
      body: {
        contentType: 'HTML',
        content: htmlContent,
      },
      toRecipients: recipients.map(email => ({
        emailAddress: {
          address: email,
        },
      })),
    },
  };

  // Add attachments if provided
  if (attachments && attachments.length > 0) {
    message.message.attachments = attachments.map((att) => ({
      '@odata.type': '#microsoft.graph.fileAttachment',
      name: att.filename,
      contentType: att.contentType || 'text/csv',
      contentBytes: att.contentBytes,
    }));
  }

  const response = await axios.post(
    `https://graph.microsoft.com/v1.0/users/${process.env.EMAIL_USER}/sendMail`,
    message,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response;
}

// Convert v_users data to CSV and send email
export const sendVUsersEmail = async (data: any[]) => {
  try {
    // Create temp directory if it doesn't exist
    const tempDir = path.join(process.cwd(), 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const csvFilePath = path.join(tempDir, `v_users_${timestamp}.csv`);

    // Create CSV writer
    const csvWriter = createObjectCsvWriter({
      path: csvFilePath,
      header: [
        { id: 'user_name', title: 'Name' },
        { id: 'name', title: 'Mobile' },
         { id: 'address', title: 'Address' },
        { id: 'city_village', title: 'City/Village' },
        { id: 'taluk', title: 'Taluk' },
        { id: 'district', title: 'District' },
        { id: 'created_date', title: 'Created Date' },
        { id: 'is_user', title: 'Is User' },
        { id: 'roles', title: 'Roles' },
       
       
      ],
    });

    // Map data to CSV format
    const csvData = data.map((user: any) => ({
      user_name: user.details?.name || '',
      name: user.username || '',
      address: user.details?.address || '',
      city_village: user.details?.city_village || '',
      taluk: user.details?.taluk || '',
      district: user.details?.district || '',
      created_date: user.created_date ? new Date(user.created_date).toISOString() : '',
      is_user: user.is_user ? 'Yes' : 'No',
      roles: user.roles || '',
  }));

    // Write CSV file
    await csvWriter.writeRecords(csvData);

    // Read CSV file as base64 for attachment
    const csvBuffer = fs.readFileSync(csvFilePath);
    const csvBase64 = csvBuffer.toString('base64');

    // Generate HTML content for email
    const htmlContent = generateVUsersEmailTemplate(data);

    // Prepare attachment
    const attachments = [
      {
        filename: `v_users_${timestamp}.csv`,
        contentType: 'text/csv',
        contentBytes: csvBase64,
      },
    ];

    // Send email using Microsoft Graph API
    const recipients = process.env.EMAIL_TO || 'marunrajava@gmail.com';
    await sendGraphEmail(
      recipients,
      `V_Users Report - ${new Date().toLocaleDateString('en-IN')}`,
      htmlContent,
      attachments
    );

    console.log(`✓ Email sent successfully to: ${recipients}`);

    // Delete temp CSV file after sending
    fs.unlinkSync(csvFilePath);
    console.log(`✓ Temporary CSV file deleted`);

    return {
      success: true,
      recordCount: data.length,
    };
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Test email configuration
export const testEmailConnection = async () => {
  try {
    await getAccessToken();
    console.log('✓ Microsoft Graph API authentication successful');
    console.log('✓ Email service is ready to send messages');
    return true;
  } catch (error) {
    console.error('✗ Microsoft Graph API authentication failed:', error);
    return false;
  }
};
