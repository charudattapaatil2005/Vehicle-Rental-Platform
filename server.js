
// const express = require('express');
// const nodemailer = require('nodemailer');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const mysql = require('mysql2');

// const app = express();
// const port = 3000;

// // Middleware
// app.use(cors());
// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(bodyParser.json());

// // MySQL Database connection
// const db = mysql.createConnection({
//     host: '127.0.0.1',
//     user: 'root',
//     password: 'patil18$2@@5',
//     database: 'vehicalrent'
// });

// db.connect((err) => {
//     if (err) {
//         console.error('MySQL connection error:', err);
//     } else {
//         console.log('Connected to MySQL database');
//     }
// });

// // GET: Fetch booked dates for a specific bike
// app.get('/booked-dates/:bikeName', (req, res) => {
//     const bikeName = req.params.bikeName;

//     const sql = 'SELECT booking_date FROM bookings WHERE bike_name = ?';
//     db.query(sql, [bikeName], (err, results) => {
//         if (err) {
//             console.error('Error fetching booked dates:', err);
//             return res.status(500).json({ error: 'Database error' });
//         }

//         const dates = results.map(row => row.booking_date.toISOString().split('T')[0]);
//         res.json({ bookedDates: dates });
//     });
// });

// // GET: Fetch all bookings (for owner dashboard)
// app.get('/all-bookings', (req, res) => {
//     const sql = 'SELECT * FROM bookings ORDER BY booking_date DESC';
//     db.query(sql, (err, results) => {
//         if (err) {
//             console.error('Error fetching bookings:', err);
//             return res.status(500).json({ error: 'Database error' });
//         }
//         res.json(results);
//     });
// });

// // POST: Submit booking with duplicate date check
// app.post('/submit', async (req, res) => {
//     const {
//         name, email, phone, payment,
//         location, date, 'car-type': bikeType
//     } = req.body;

//     const checkSql = 'SELECT * FROM bookings WHERE bike_name = ? AND booking_date = ?';
//     db.query(checkSql, [bikeType, date], async (err, results) => {
//         if (err) {
//             console.error('Error checking existing booking:', err);
//             return res.status(500).send('Database error during booking check');
//         }

//         if (results.length > 0) {
//             return res.status(400).send('This bike is already booked on the selected date. Please choose another.');
//         }

//         const insertSql = `
//             INSERT INTO bookings (bike_name, booking_date, user_name, user_email, user_phone, payment_method, location)
//             VALUES (?, ?, ?, ?, ?, ?, ?)
//         `;
//         const values = [bikeType, date, name, email, phone, payment, location];

//         db.query(insertSql, values, async (err, result) => {
//             if (err) {
//                 console.error('Error inserting booking:', err);
//                 return res.status(500).send('Database error while saving booking');
//             }

//             const receiptMessage = `
//                 <h3>Bike Rental Receipt</h3>
//                 <p><strong>Name:</strong> ${name}</p>
//                 <p><strong>Email:</strong> ${email}</p>
//                 <p><strong>Phone:</strong> ${phone}</p>
//                 <p><strong>Payment Method:</strong> ${payment}</p>
//                 <p><strong>Location:</strong> ${location}</p>
//                 <p><strong>Bike:</strong> ${bikeType}</p>
//                 <p><strong>Date:</strong> ${date}</p>
//             `;

//             const transporter = nodemailer.createTransport({
//                 service: 'gmail',
//                 auth: {
//                     user: 'pavanpatilrp18@gmail.com',
//                     pass: 'dwks yfqc wfqf gzmx'
//                 }
//             });

//             const mailOptionsUser = {
//                 from: 'pavanpatilrp18@gmail.com',
//                 to: email,
//                 subject: 'Bike Rental Receipt - MetroRide',
//                 html: receiptMessage
//             };

//             const mailOptionsOwner = {
//                 from: 'pavanpatilrp18@gmail.com',
//                 to: 'pavanrajrp18@gmail.com',
//                 subject: `New Bike Rental Booking from ${name}`,
//                 html: receiptMessage
//             };

//             try {
//                 await transporter.sendMail(mailOptionsUser);
//                 await transporter.sendMail(mailOptionsOwner);
//                 console.log('Emails sent to user and owner');
//                 res.status(200).send('Booking completed successfully.');
//             } catch (emailError) {
//                 console.error('Error sending email:', emailError);
//                 res.status(500).send('Booking saved, but failed to send email.');
//             }
//         });
//     });
// });

// // POST: Cancel a booking by ID (Owner action)
// app.post('/cancel-booking', (req, res) => {
//     const { bookingId } = req.body;

//     const sql = 'DELETE FROM bookings WHERE id = ?';
//     db.query(sql, [bookingId], (err, result) => {
//         if (err) {
//             console.error('Error cancelling booking:', err);
//             return res.status(500).send({ success: false, message: 'Database error during cancellation' });
//         }

//         if (result.affectedRows === 0) {
//             return res.status(404).send({ success: false, message: 'Booking ID not found' });
//         }

//         res.send({ success: true, message: 'Booking cancelled successfully' });
//     });
// });

// // Start server
// app.listen(port, () => {
//     console.log(`Server running on http://localhost:${port}`);
// });









//server.js
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// MySQL Database connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: 'patil18$2@@5',
    database: 'vehicalrent'
});

db.connect((err) => {
    if (err) {
        console.error('MySQL connection error:', err);
    } else {
        console.log('Connected to MySQL database');
    }
});

// GET: Fetch booked dates for a specific bike
app.get('/booked-dates/:bikeName', (req, res) => {
    const bikeName = req.params.bikeName;
    const sql = 'SELECT booking_date FROM bookings WHERE bike_name = ?';

    db.query(sql, [bikeName], (err, results) => {
        if (err) {
            console.error('Error fetching booked dates:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        const dates = results.map(row => row.booking_date.toISOString().split('T')[0]);
        res.json({ bookedDates: dates });
    });
});

// GET: Fetch all bookings (for owner dashboard)
app.get('/all-bookings', (req, res) => {
    const sql = 'SELECT * FROM bookings ORDER BY booking_date DESC';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching bookings:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// POST: Submit booking with duplicate date check
app.post('/submit', async (req, res) => {
    const {
        name, email, phone, payment,
        location, date, 'car-type': bikeType
    } = req.body;

    const checkSql = 'SELECT * FROM bookings WHERE bike_name = ? AND booking_date = ?';
    db.query(checkSql, [bikeType, date], async (err, results) => {
        if (err) {
            console.error('Error checking existing booking:', err);
            return res.status(500).send('Database error during booking check');
        }

        if (results.length > 0) {
            return res.status(400).send('This bike is already booked on the selected date. Please choose another.');
        }

        const insertSql = `
            INSERT INTO bookings (bike_name, booking_date, user_name, user_email, user_phone, payment_method, location)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [bikeType, date, name, email, phone, payment, location];

        db.query(insertSql, values, async (err, result) => {
            if (err) {
                console.error('Error inserting booking:', err);
                return res.status(500).send('Database error while saving booking');
            }

            const receiptMessage = `
                <h3>Bike Rental Receipt</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Payment Method:</strong> ${payment}</p>
                <p><strong>Location:</strong> ${location}</p>
                <p><strong>Bike:</strong> ${bikeType}</p>
                <p><strong>Date:</strong> ${date}</p>
            `;

            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: 'pavanpatilrp18@gmail.com',
                    pass: 'dwks yfqc wfqf gzmx'
                }
            });

            const mailOptionsUser = {
                from: 'pavanpatilrp18@gmail.com',
                to: email,
                subject: 'Bike Rental Receipt - MetroRide',
                html: receiptMessage
            };

            const mailOptionsOwner = {
                from: 'pavanpatilrp18@gmail.com',
                to: 'pavanrajrp18@gmail.com',
                subject: `New Bike Rental Booking from ${name}`,
                html: receiptMessage
            };

            try {
                await transporter.sendMail(mailOptionsUser);
                await transporter.sendMail(mailOptionsOwner);
                console.log('Emails sent to user and owner');
                res.status(200).send('Booking completed successfully.');
            } catch (emailError) {
                console.error('Error sending email:', emailError);
                res.status(500).send('Booking saved, but failed to send email.');
            }
        });
    });
});

// POST: Cancel a booking by ID (Owner action with email notification)
app.post('/cancel-booking', (req, res) => {
    const { bookingId } = req.body;

    const fetchSql = 'SELECT * FROM bookings WHERE id = ?';
    db.query(fetchSql, [bookingId], (fetchErr, results) => {
        if (fetchErr || results.length === 0) {
            console.error('Error fetching booking:', fetchErr);
            return res.status(500).send({ success: false, message: 'Failed to retrieve booking' });
        }

        const booking = results[0];

        const deleteSql = 'DELETE FROM bookings WHERE id = ?';
        db.query(deleteSql, [bookingId], async (deleteErr, deleteResult) => {
            if (deleteErr) {
                console.error('Error cancelling booking:', deleteErr);
                return res.status(500).send({ success: false, message: 'Database error during cancellation' });
            }

            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: 'pavanpatilrp18@gmail.com',
                    pass: 'dwks yfqc wfqf gzmx'
                }
            });

            const cancellationMessage = `
                <h3>Booking Cancellation Notice</h3>
                <p>Dear ${booking.user_name || 'User'},</p>
                <p>Your booking for <strong>${booking.bike_name}</strong> on <strong>${booking.booking_date.toISOString().split('T')[0]}</strong> has been cancelled by the owner.</p>
                <p>If you have any questions or need to rebook, please contact our support team.</p>
                <br/>
                <p>Thanks,<br/>MetroRide Team</p>
            `;

            const mailOptions = {
                from: 'pavanpatilrp18@gmail.com',
                to: booking.user_email,
                subject: 'Booking Cancelled - MetroRide',
                html: cancellationMessage
            };

            try {
                await transporter.sendMail(mailOptions);
                console.log('Cancellation email sent to user');
                res.send({ success: true, message: 'Booking cancelled and user notified by email' });
            } catch (emailError) {
                console.error('Error sending cancellation email:', emailError);
                res.status(200).send({ success: true, message: 'Booking cancelled but failed to send email' });
            }
        });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});







