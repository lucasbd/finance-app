import "@supabase/functions-js/edge-runtime.d.ts";


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};


Deno.serve(async (req) => {


  if (req.method === "OPTIONS") {


    return new Response(
      "ok",
      {
        headers: corsHeaders,
      }
    );


  }


  try {


    const {
      name,
      email,
      phone,
      subject,
      message,
    } = await req.json();


    const resendApiKey =
      Deno.env.get(
        "RESEND_API_KEY"
      );


    const contactToEmail = Deno.env.get("CONTACT_TO_EMAIL");


    if (!resendApiKey || !contactToEmail) {
      return Response.json(
        { error: "Configuração de e-mail ausente" },
        { status: 500, headers: corsHeaders }
      );
    }


    const response =
      await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",


          headers: {
            Authorization:
              `Bearer ${resendApiKey}`,


            "Content-Type":
              "application/json",
          },


          body: JSON.stringify({
            from:
              "onboarding@resend.dev",


            to: contactToEmail,


            subject:
              `[Finance App] ${subject}`,


            html: `
              <h2>Nova mensagem recebida</h2>


              <p>
                <strong>Nome:</strong>
                ${name || "-"}
              </p>


              <p>
                <strong>E-mail:</strong>
                ${email}
              </p>


              <p>
                <strong>WhatsApp:</strong>
                ${phone || "-"}
              </p>


              <p>
                <strong>Assunto:</strong>
                ${subject}
              </p>


              <hr />


              <p>
                ${message}
              </p>
            `,
          }),
        }
      );


    const result =
      await response.json();


    return Response.json(
      result,
      {
        status: 200,
        headers:
          corsHeaders,
      }
    );


  } catch (error) {


    return Response.json(
      {
        error:
          String(error),
      },
      {
        status: 500,
        headers:
          corsHeaders,
      }
    );


  }


});