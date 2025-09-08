// src/lib/mailer.ts
import nodemailer from 'nodemailer';
import { mailerConfig } from './config';

export class MailerService {
    private transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: mailerConfig.host,
            port: mailerConfig.port,
            secure: mailerConfig.port === 465, // TLS kalau port 465
            auth: mailerConfig.auth,
        });
    }

    async sendMail(to: string, subject: string, html: string) {
        await this.transporter.sendMail({
            from: mailerConfig.from,
            to,
            subject,
            html,
        });
    }

    /**
     * Email untuk user baru (auto-register ketika daftar course)
     */
    async sendWelcomeEmail(to: string, name: string, password: string) {
        const loginUrl = `${process.env.APP_URL}/login`;
        const html = `
      <h2>Hi ${name},</h2>
      <p>Selamat! Anda berhasil mendaftar kelas.</p>
      <p>Gunakan akun berikut untuk login ke dashboard:</p>
      <ul>
        <li><b>Email:</b> ${to}</li>
        <li><b>Password:</b> ${password}</li>
      </ul>
      <p><a href="${loginUrl}">Klik di sini untuk login</a></p>
      <br>
      <p>Terima kasih,</p>
      <p>Tim LMS</p>
    `;
        await this.sendMail(to, 'Akun LMS Anda', html);
    }

    /**
     * Email untuk notifikasi perubahan status enrollment
     * Misalnya: APPROVED / REJECTED
     */
    async sendEnrollmentStatusEmail(to: string, name: string, courseTitle: string, status: 'APPROVED' | 'REJECTED') {
        const html = `
      <h2>Hi ${name},</h2>
      <p>Status pendaftaran Anda untuk course <b>${courseTitle}</b> telah diperbarui.</p>
      <p>Status saat ini: <b>${status}</b></p>
      ${status === 'APPROVED'
            ? `<p>Selamat! Anda bisa mulai mengikuti kelas dengan login ke dashboard.</p>`
            : `<p>Mohon maaf, Anda belum lolos seleksi untuk kelas ini. Jangan khawatir, Anda tetap bisa mendaftar ke kelas lainnya.</p>`
        }
      <br>
      <p>Terima kasih,</p>
      <p>Tim LMS</p>
    `;
        await this.sendMail(to, `Status Pendaftaran Course: ${courseTitle}`, html);
    }
}
