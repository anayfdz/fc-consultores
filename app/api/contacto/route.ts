import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { empresa, ruc, correo, telefono, servicio } = body;

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || `"Contacto Web" <${smtpUser}>`;
    const receiver = process.env.CONTACT_RECEIVER || "equipo@fcconsultores.cc";

    console.log("Datos recibidos del formulario de contacto:", body);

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
      subject: `Nueva Consulta Web: ${empresa || "Contacto"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #0d9488; padding-bottom: 10px; margin-top: 0;">Nueva Consulta de Contacto</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; width: 180px; color: #475569; border-bottom: 1px solid #f1f5f9;">Nombre/Empresa:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${empresa || "-"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">RUC:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${ruc || "-"}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Correo Electrónico:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${correo}" style="color: #0d9488;">${correo}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Teléfono:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${telefono || "-"}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Servicio/Consulta:</td>
              <td style="padding: 10px; color: #0f172a; border-bottom: 1px solid #f1f5f9; white-space: pre-wrap;">${servicio || "-"}</td>
            </tr>
          </table>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 30px; text-align: center;">Este es un correo generado automáticamente desde el sitio web de FC Consultores.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Correo de contacto enviado exitosamente a ${receiver}`);

    return NextResponse.json({ success: true, message: "Correo enviado exitosamente." });
  } catch (error: any) {
    console.error("Error al procesar el formulario de contacto:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Error interno del servidor." },
      { status: 500 }
    );
  }
}
