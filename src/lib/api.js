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
        category_id
      )
    `);

  if (error) {
    console.error("Error cargando datos:", error);
    return [];
  }

  return data;
}

// ✅ PASO 2.2 — Función para votar (CORREGIDA)
export async function voteCandidate({ candidate_id, category_id, user_id }) {
  const { data, error } = await supabase
    .from("votes")
    .insert([
      {
        candidate_id,
        category_id,
        user_id
      }
    ])
    .select(); // 🔥 ESTA LÍNEA SOLUCIONA EL PROBLEMA

  if (error) {
    console.error("Error al votar:", error.message);
    return null;
  }

  return data;
}

// ✅ PASO 3.1 — Helper para generar/obtener user_id
export function getUserId() {
  let userId = localStorage.getItem("user_id");

  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem("user_id", userId);
  }

  return userId;
}

// ✅ PASO 4 — Obtener votos de hoy POR CATEGORÍA
export async function getTodayVotesByCategory(user_id, category_id) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from("votes")
    .select("*")
    .eq("user_id", user_id)
    .eq("category_id", category_id) // 🔥 CLAVE
    .gte("created_at", today.toISOString());

  if (error) {
    console.error("Error obteniendo votos:", error);
    return [];
  }

  return data || [];
}

// ✅ PASO C.1 — Obtener conteo de votos por candidato
export async function getVotesCountByCategory(category_id) {
  const { data, error } = await supabase
    .from("votes")
    .select("candidate_id")
    .eq("category_id", category_id);

  if (error) {
    console.error("Error obteniendo conteo:", error);
    return {};
  }

  // 🔥 Agrupar manualmente
  const counts = {};

  data.forEach(vote => {
    const cid = vote.candidate_id;
    counts[cid] = (counts[cid] || 0) + 1;
  });

  return counts;
}