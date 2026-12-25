import "@supabase/functions-js/edge-runtime.d.ts";


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};


// Tamanho máximo de cada campo (em caracteres)
const LIMITES = {
  name: 100,
  email: 254,
  phone: 30,
  subject: 150,
  message: 5000,
};


// Troca caracteres especiais de HTML por texto seguro
function escapeHtml(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


// Garante que o valor é texto e remove espaços das pontas
function texto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}


function responder(corpo: object, status: number) {
  return Response.json(corpo, { status, headers: corsHeaders });
}


Deno.serve(async (req) => {


  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }


  if (req.method !== "POST") {
    return responder({ error: "Método não permitido" }, 405);
  }


  try {


    let dados: Record<string, unknown>;

    try {
      dados = await req.json();
    } catch {
      return responder({ error: "Corpo da requisição inválido" }, 400);
    }

    // Honeypot: campo escondido que só robôs preenchem.
    // Responde "ok" de propósito, mas não envia nada.
    if (texto(dados.website) !== "") {
      console.warn("Honeypot acionado: mensagem descartada");
      return responder({ ok: true }, 200);
    }

    const name = texto(dados.name);
    const email = texto(dados.email);
    const phone = texto(dados.phone);
    // Assunto em uma linha só
    const subject = texto(dados.subject).replace(/[\r\n]+/g, " ");
    const message = texto(dados.message);


    // Campos obrigatórios
    if (!email || !subject || !message) {
      return responder({ error: "Preencha e-mail, assunto e mensagem" }, 400);
    }


    // Formato básico de e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return responder({ error: "E-mail inválido" }, 400);
    }


    // Tamanho máximo
    if (
      name.length > LIMITES.name ||
      email.length > LIMITES.email ||
      phone.length > LIMITES.phone ||
      subject.length > LIMITES.subject ||
      message.length > LIMITES.message
    ) {
      return responder({ error: "Algum campo excede o tamanho permitido" }, 400);
    }


    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const contactToEmail = Deno.env.get("CONTACT_TO_EMAIL");


    if (!resendApiKey || !contactToEmail) {
      console.error("Secrets RESEND_API_KEY ou CONTACT_TO_EMAIL ausentes");
      return responder({ error: "Configuração de e-mail ausente" }, 500);
    }


    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",

      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        from: "onboarding@resend.dev",

        to: contactToEmail,

        subject: `[Finance App] ${subject}`,

        html: `
          <h2>Nova mensagem recebida</h2>

          <p>
            <strong>Nome:</strong>
            ${escapeHtml(name) || "-"}
          </p>

          <p>
            <strong>E-mail:</strong>
            ${escapeHtml(email)}
          </p>

          <p>
            <strong>WhatsApp:</strong>
            ${escapeHtml(phone) || "-"}
          </p>

          <p>
            <strong>Assunto:</strong>
            ${escapeHtml(subject)}
          </p>

          <hr />

          <p>
            ${escapeHtml(message).replace(/\n/g, "<br />")}
          </p>
        `,
      }),
    });


    // Se o Resend recusar o envio, avisa quem chamou
    if (!response.ok) {
      console.error("Resend recusou o envio. Status:", response.status);
      return responder({ error: "Não foi possível enviar a mensagem" }, 502);
    }


    return responder({ ok: true }, 200);


  } catch (error) {

    // O detalhe fica só no log do Supabase, não vai para quem chamou
    console.error("Erro na função send-contact-email:", error);

    return responder({ error: "Erro interno" }, 500);

  }


});