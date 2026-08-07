import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, error: "El correo es requerido." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || `"Contacto Web" <${smtpUser}>`;
    const receiver = process.env.CONTACT_RECEIVER || "equipo@fcconsultores.cc";

    console.log("Nueva suscripción al boletín:", email);

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.warn("SMTP no configurado en variables de entorno. Imprimiendo correo en logs...");
      return NextResponse.json({
        success: true,
        message: "Datos recibidos (Modo de desarrollo sin SMTP activo)."
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: smtpFrom,
      to: receiver,
      subject: `Nueva Suscripción al Boletín: ${email}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #0d9488; padding-bottom: 10px; margin-top: 0;">Nueva Suscripción al Boletín Informativo</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; width: 180px; color: #475569; border-bottom: 1px solid #f1f5f9;">Correo Electrónico:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${email}" style="color: #0d9488;">${email}</a></td>
            </tr>
          </table>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 30px; text-align: center;">Este es un correo generado automáticamente desde el sitio web de FC Consultores.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Suscripción al boletín enviada exitosamente a ${receiver}`);

    return NextResponse.json({ success: true, message: "Correo enviado exitosamente." });
  } catch (error: unknown) {
    console.error("Error al procesar la suscripción al boletín:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Error interno del servidor." },
      { status: 500 }
    );
  }
}
