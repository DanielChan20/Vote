import { supabase } from "./supabase";

export async function getCategoriesWithCandidates() {
  const { data, error } = await supabase
    .from("categories")
    .select(`
      id,
      title_es,
      title_en,
      description_es,
      description_en,
      candidates (
        id,
        name_es,
        name_en,
        image,
        category_id,
        is_finalist
      )
    `);

  if (error) {
    console.error("Error cargando datos:", error);
    return [];
  }

  return data;
}

// ✅ Función para votar usando RPC con límite en base de datos
export async function voteCandidate({ candidate_id, category_id, user_id }) {
  const { data, error } = await supabase.rpc("vote_with_limit", {
    p_candidate_id: candidate_id,
    p_category_id: category_id,
    p_user_id: user_id
  });

console.log("RPC DATA:", data);
console.log("RPC ERROR:", error);

  // ❌ Error RPC
  if (error) {
    console.error("Error RPC:", error);
    return null;
  }

  // ❌ Error devuelto desde PostgreSQL
  if (data?.error) {
    console.error("Error SQL:", data.error);

    if (data.error === "LIMIT_REACHED_IP") {
      return { limit: true };
    }

    return null;
  }

  // ✅ Éxito real
  return { success: true };
}

// ✅ Helper para generar/obtener user_id anónimo
export function getUserId() {
  let userId = localStorage.getItem("user_id");

  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem("user_id", userId);
  }

  return userId;
}

// ✅ Obtener votos de hoy por categoría
export async function getTodayVotesByCategory(user_id, category_id) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from("votes")
    .select("*")
    .eq("user_id", user_id)
    .eq("category_id", category_id)
    .gte("created_at", today.toISOString());

  if (error) {
    console.error("Error obteniendo votos:", error);
    return [];
  }

  return data || [];
}

// ✅ Obtener conteo de votos por candidato (con logs + FIX)
export async function getVotesCountByCategory(category_id) {
  const { data, error } = await supabase
    .rpc("count_votes_by_category", { cat_id: category_id });

  // 👇 DEBUG
  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) {
    console.error("Error obteniendo conteo:", error);
    return {};
  }

  const counts = {};

  data.forEach(row => {
    // ✅ FIX IMPORTANTE
    counts[Number(row.candidate_id)] = Number(row.total);
  });

  // 👇 DEBUG EXTRA
  console.log("COUNTS:", counts);

  return counts;
}