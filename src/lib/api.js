{/*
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

// Función para votar usando RPC con límite en base de datos
export async function voteCandidate({ candidate_id, category_id, user_id }) {
  const { data, error } = await supabase.rpc("vote_with_limit", {
    p_candidate_id: candidate_id,
    p_category_id: category_id,
    p_user_id: user_id
  });

  if (error) {
    console.error("Error al votar:", error.message);
    return null;
  }

  //  Límite diario alcanzado
  if (data?.error === "LIMIT_REACHED_IP") {
    return { limit: true };
  }

  return { success: true };
}

//  Helper para generar/obtener user_id anónimo
export function getUserId() {
  let userId = localStorage.getItem("user_id");

  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem("user_id", userId);
  }

  return userId;
}

//  Obtener votos de hoy por categoría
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

//  Obtener conteo de votos por candidato (sin límite de 1000)
export async function getVotesCountByCategory(category_id) {
  const { data, error } = await supabase
    .rpc("count_votes_by_category", { cat_id: category_id });

  if (error) {
    console.error("Error obteniendo conteo:", error);
    return {};
  }

  const counts = {};

  data.forEach(row => {
    counts[row.candidate_id] = Number(row.total);
  });

  return counts;
}
  */}
import votacionesData from "../data/votaciones";

// Convierte la propiedad "participants" en "candidates" para que Votes.jsx funcione
const transformData = (data) => {
  return data.map(cat => ({
    ...cat,
    candidates: cat.participants.map(p => ({
      ...p,
      is_finalist: p.is_finalist || false   // Asegura que exista la propiedad
    }))
  }));
};

// Devuelve las categorías con candidatos (datos estáticos)
export async function getCategoriesWithCandidates() {
  const transformed = transformData(votacionesData);
  return Promise.resolve(transformed);
}

// Funciones de votación desactivadas
export async function voteCandidate() {
  return null;
}

export function getUserId() {
  return null;
}

export async function getTodayVotesByCategory() {
  return [];
}

// Devuelve los conteos de votos desde los datos locales
export async function getVotesCountByCategory(category_id) {
  const categoria = votacionesData.find(cat => cat.id === category_id);
  if (!categoria) return {};

  const counts = {};
  categoria.participants.forEach(p => {
    counts[p.id] = p.votes;
  });
  return counts;
}