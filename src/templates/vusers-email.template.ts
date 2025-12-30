export const generateVUsersEmailTemplate = (data: any[]): string => {
  const recordCount = data.length;
  const currentDate = new Date().toLocaleDateString('en-IN', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });
  const currentTime = new Date().toLocaleTimeString('en-IN', { 
    timeZone: 'Asia/Kolkata', 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
          margin: 0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }
        .header {
          background-color: #667eea;
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0 0 10px 0;
          font-size: 28px;
          color: white;
          font-weight: bold;
        }
        .header p {
          margin: 0;
          font-size: 16px;
          color: white;
          font-weight: normal;
        }
        .content {
          padding: 25px;
        }
        .stats {
          width: 100%;
          margin-bottom: 25px;
        }
        .stat-box {
          text-align: center;
          padding: 15px;
          background: #f093fb;
          color: white;
          border-radius: 8px;
          width: 30%;
          display: inline-block;
          margin: 0 1.5%;
          vertical-align: top;
        }
        .stat-box.blue {
          background: #4facfe;
        }
        .stat-box.green {
          background: #43e97b;
        }
        .stat-label {
          font-size: 12px;
          opacity: 0.9;
        }
        .stat-value {
          font-size: 22px;
          font-weight: bold;
          margin-top: 5px;
        }
        .info-box {
          background: #f5f7fa;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
          border-left: 4px solid #667eea;
        }
        .info-box h3 {
          margin: 0 0 15px 0;
          color: #667eea;
          font-size: 16px;
        }
        .info-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .info-box li {
          padding: 8px 0;
          border-bottom: 1px solid #ddd;
          color: #333;
        }
        .info-box li:last-child {
          border-bottom: none;
        }
        .info-box li:before {
          content: "✓ ";
          color: #4caf50;
          font-weight: bold;
          margin-right: 8px;
        }
        .attachment-box {
          background: #fff3e0;
          border: 2px solid #ff9800;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          margin: 20px 0;
        }
        .attachment-box .icon {
          font-size: 36px;
          margin-bottom: 5px;
        }
        .attachment-box p {
          margin: 0;
          color: #e65100;
          font-weight: 600;
        }
        .footer {
          background: #37474f;
          color: white;
          padding: 20px;
          text-align: center;
          font-size: 13px;
        }
        .footer strong {
          display: block;
          margin-bottom: 5px;
        }
        .no-reply {
          background: #fff3cd;
          border: 1px solid #ffc107;
          color: #856404;
          padding: 12px;
          border-radius: 6px;
          margin-top: 15px;
          text-align: center;
          font-size: 13px;
        }
        .no-reply .icon {
          margin-right: 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Velaan Register</h1>
          <p>New User Registration Report</p>
        </div>
        
        <div class="content">
          <div class="stats">
            <div class="stat-box blue">
              <div class="stat-label">📅 Date</div>
              <div class="stat-value">${currentDate}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">⏰ Time</div>
              <div class="stat-value">${currentTime}</div>
            </div>
            <div class="stat-box green">
              <div class="stat-label">👥 Users</div>
              <div class="stat-value">${recordCount}</div>
            </div>
          </div>

          <div class="info-box">
            <h3>📋 CSV File Details:</h3>
            <ul>
              <li>Name (from v_user_details)</li>
              <li>Mobile (Username)</li>
              <li>Address</li>
              <li>City/Village</li>
              <li>Taluk</li>
              <li>District</li>
              <li>Created Date</li>
              <li>Is User</li>
              <li>Roles</li>
            </ul>
          </div>

          <div class="attachment-box">
            <div class="icon">📎</div>
            <p>CSV file attached with complete user details</p>
          </div>

          <div class="no-reply">
            <span class="icon">⚠️</span>
            <strong>Please do not reply to this email.</strong> This is an automated message sent from an unmonitored mailbox.
          </div>
        </div>

        <div class="footer">
          <strong>Skanda Monitor System</strong>
          Automated Reporting • Generated on ${currentDate} at ${currentTime}
        </div>
      </div>
    </body>
    </html>
  `;
};
