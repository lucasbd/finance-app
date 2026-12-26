import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};


function responder(corpo: object, status: number) {
  return Response.json(corpo, { status, headers: corsHeaders });
}


// Lê a chave mestra, no nome antigo ou no novo
function lerChaveMestra(): string | undefined {

  const antiga = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (antiga) {
    return antiga;
  }

  const nova = Deno.env.get("SUPABASE_SECRET_KEYS");

  if (!nova) {
    return undefined;
  }

  try {
    return JSON.parse(nova).default;
  } catch {
    return undefined;
  }

}


Deno.serve(async (req) => {

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return responder({ error: "Método não permitido" }, 405);
  }

  try {

    // 1. Pega o "crachá" (token) enviado no cabeçalho
    const authHeader = req.headers.get("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return responder({ error: "Não autenticado" }, 401);
    }

    const token = authHeader.replace("Bearer ", "");

    // 2. Monta o cliente com a chave mestra
    const url = Deno.env.get("SUPABASE_URL");
    const chaveMestra = lerChaveMestra();

    if (!url || !chaveMestra) {
      console.error("Variáveis do Supabase ausentes na função");
      return responder({ error: "Erro interno" }, 500);
    }

    const admin = createClient(url, chaveMestra, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    // 3. Descobre QUEM é o dono do crachá
    const { data, error } = await admin.auth.getUser(token);

    if (error || !data.user) {
      return responder({ error: "Sessão inválida" }, 401);
    }

    // 4. Apaga esse usuário (o banco apaga os dados dele em cascata)
    const { error: erroExclusao } =
      await admin.auth.admin.deleteUser(data.user.id);

    if (erroExclusao) {
      console.error("Erro ao excluir usuário:", erroExclusao.message);
      return responder({ error: "Não foi possível excluir a conta" }, 500);
    }

    return responder({ ok: true }, 200);

  } catch (error) {

    console.error("Erro na função delete-account:", error);

    return responder({ error: "Erro interno" }, 500);

  }

});