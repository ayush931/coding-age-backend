import nodemailer from "nodemailer";

const sendMail = async function (to, email, subject) {
    const port = Number(process.env.SMTP_PORT);

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465, // 465 needs TLS from the start, 587 upgrades with STARTTLS
        connectionTimeout: 10000, // fail fast instead of hanging the request
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        html: email,
    });
};

export default sendMail;