import cron from 'node-cron';
import axios from 'axios';
import { sendVUsersEmail } from './email.service';
import config from '../config/app.config';

const API_BASE_URL = process.env.API_BASE_URL || `http://${config.server.host}:${config.server.port}`;
const API_PREFIX = process.env.API_PREFIX || config.app.apiPrefix;

// Cron job to call v_users API at 12:15 PM daily
export const startCronJobs = (): void => {
  // Schedule: Run at 12:15 PM every day
  // Format: minute hour day month weekday
  // 15 12 * * * means: At 12:15 PM every day
  cron.schedule('57 16 * * *', async () => {
    try {
      console.log('\n' + '='.repeat(60));
      console.log(`[${new Date().toISOString()}] Running scheduled v_users API call...`);
      console.log('='.repeat(60));
      
      const response = await axios.get(`${API_BASE_URL}${API_PREFIX}/v-users/last-24-hours`);
      
      console.log(`\n✓ API call successful!`);
      console.log(`✓ Total records retrieved: ${response.data.count}`);
      console.log('\n📊 Data from v_users (Last 24 hours):');
      console.log('='.repeat(60));
      console.log(JSON.stringify(response.data.data, null, 2));
      console.log('='.repeat(60) + '\n');
      
      // Send email with CSV attachment
      if (response.data.count > 0) {
        console.log('📧 Sending email with CSV attachment...');
        await sendVUsersEmail(response.data.data);
        console.log(`✓ Email sent to ${process.env.EMAIL_TO}`);
       
      } else {
        console.log('ℹ No records found in last 24 hours. Email not sent.');
      }
      
    } catch (error: any) {
      console.error('\n' + '='.repeat(60));
      console.error('✗ Error in scheduled job:', error.message);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      console.error('='.repeat(60) + '\n');
    }
  }, {
    timezone: "Asia/Kolkata" // Indian Standard Time
  });

  console.log('✓ Cron job scheduled: v_users API will run daily at 12:15 PM IST');
  console.log(`✓ Email will be sent from ${process.env.EMAIL_FROM} to ${process.env.EMAIL_TO}`);
};
