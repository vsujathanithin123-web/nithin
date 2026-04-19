/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON body parser
  app.use(express.json());

  // API Route for Booking
  app.post("/api/book", (req, res) => {
    const { name, email, phone, service, date, time, requests } = req.body;

    console.log("--- NEW BOOKING RECEIVED ---");
    console.log(`Client: ${name} (${email})`);
    console.log(`Phone: ${phone}`);
    console.log(`Service: ${service}`);
    console.log(`Appointment: ${date} at ${time}`);
    console.log(`Requests: ${requests || 'None'}`);
    console.log("----------------------------");

    // SIMULATED EMAIL SENDING
    const salonInfo = {
      address: "Opposite Ashreya School Building 4, 2nd Cross, JP Nagar 7th Phase, Bengaluru",
      phone: "078995 54532"
    };

    const emailBody = `
      Subject: Booking Confirmation - Shaine Beauty Salon
      
      Dear ${name},
      
      Your booking for "${service}" has been confirmed!
      
      Time: ${date} at ${time}
      
      Salon Details:
      Address: ${salonInfo.address}
      Phone: ${salonInfo.phone}
      
      If you need to reschedule, please contact us at least 24 hours in advance.
      
      We look forward to seeing you,
      The Shaine Team
    `;

    console.log(`[EMAIL] Sending confirmation to client: ${email}...`);
    console.log(emailBody);
    console.log(`--- EMAIL DISPATCH SUCCESS ---`);

    console.log(`[EMAIL] Sending notification to salon: info@shainebeauty.com... SUCCESS`);

    res.json({ 
      success: true, 
      message: "Appointment booked successfully! Confirmation emails sent.",
      bookingId: Math.random().toString(36).substr(2, 9).toUpperCase()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
