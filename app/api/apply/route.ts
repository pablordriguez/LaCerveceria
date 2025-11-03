import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { nombre, email, cv, mensaje, puesto } = data;

    // Crear transportador SMTP usando Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Contenido del correo
    const mailOptions = {
      from: `"Portal de Empleo" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `📩 Nueva candidatura para ${puesto}`,
      html: `
        <h2>Nueva Candidatura Recibida</h2>
        <p><b>Puesto:</b> ${puesto}</p>
        <p><b>Nombre:</b> ${nombre}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>CV:</b> ${cv || "(no indicado)"}</p>
        <p><b>Mensaje:</b><br>${mensaje || "(sin mensaje)"}</p>
        <hr>
        <p>Este correo fue enviado automáticamente desde el portal de empleo.</p>
      `,
    };

    // Enviar el correo
    await transporter.sendMail(mailOptions);

    console.log("✅ Candidatura enviada correctamente a tu correo");
    return NextResponse.json(
      { success: true, message: "Candidatura enviada correctamente" },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error al enviar el correo:", error);
    return NextResponse.json(
      { success: false, message: "Error al enviar el correo" },
      { status: 500 }
    );
  }
}
