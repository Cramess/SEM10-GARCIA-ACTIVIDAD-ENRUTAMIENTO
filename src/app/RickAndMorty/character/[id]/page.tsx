import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Character, Episode } from "@/types/RickAndMorty";

// Revalidación de datos cada 10 días
export const revalidate = 864000;

// Obtener detalles de un personaje
async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }
    throw new Error(`Error al obtener los detalles del personaje con ID: ${id}`);
  }
  return res.json();
}

// Obtener detalles de los episodios 
async function getEpisodes(episodeUrls: string[]): Promise<Episode[]> {
  if (!episodeUrls || episodeUrls.length === 0) return [];

  // Extraer los IDs de las URLs de episodios
  const ids = episodeUrls.map((url) => url.split("/").pop()).join(",");
  const res = await fetch(`https://rickandmortyapi.com/api/episode/${ids}`);

  if (!res.ok) { return []; }
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

// Pre-renderizar de forma estática (SSG) los primeros 20 personajes para evitar límites de tasa (rate limits) de la API pública
export async function generateStaticParams() {
  return Array.from({ length: 20 }, (_, i) => ({
    id: (i + 1).toString(),
  }));
}

// Generación de Metadata Dinámica
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const char = await getCharacter(id);
    return {
      title: `${char.name} - Registro Interdimensional`,
      description: `Expediente interdimensional completo sobre ${char.name} (${char.species})`,
    };
  } catch { return { title: "Expediente no encontrado", }; }
}

export default async function CharacterDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const character = await getCharacter(id);
  const episodes = await getEpisodes(character.episode);

  const statusColors: Record<string, string> = {
    Alive: "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]",
    Dead: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]",
    unknown: "bg-gray-500 shadow-[0_0_10px_rgba(107,114,128,0.6)]",
  };

  const statusBorderColors: Record<string, string> = {
    Alive: "border-green-500/50 hover:border-green-500",
    Dead: "border-red-500/50 hover:border-red-500",
    unknown: "border-gray-500/50 hover:border-gray-500",
  };

  return (
    <div className="space-y-8">

      {/* Botón Volver */}
      <div>
        <Link
          href="/RickAndMorty"
          className="inline-flex items-center gap-2 font-mono text-sm text-gray-400 hover:text-portal-green hover:neon-text-green transition-all duration-300 group"
        >
          <span className="transform transition-transform group-hover:-translate-x-1.5 font-bold">←</span>
          <span>VOLVER AL TABLERO MULTIVERSAL</span>
        </Link>
      </div>

      {/* Tarjeta de Detalle del Personaje */}
      <div className="bg-slate-900/40 rounded-3xl border border-purple-900/20 overflow-hidden backdrop-blur-md shadow-2xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Columna Izquierda: Imagen */}
          <div className="flex-shrink-0 w-full lg:w-80 flex flex-col items-center space-y-4">
            <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 transition-all duration-500 ${statusBorderColors[character.status]} shadow-xl`}>
              <Image
                src={character.image}
                alt={character.name}
                fill
                priority
                className="object-cover w-full h-full"
              />
            </div>

            {/* Estado */}
            <div className="px-5 py-2 rounded-full text-sm font-mono font-semibold flex items-center gap-2 bg-black/60 border border-slate-800">
              <span className={`w-3 h-3 rounded-full ${statusColors[character.status]}`} />
              <span className="text-gray-200 capitalize">Estado: {character.status === "unknown" ? "Desconocido" : character.status}</span>
            </div>
          </div>

          {/* Columna Derecha: Expediente Completo */}
          <div className="flex-grow space-y-6">

            {/* Título */}
            <div className="border-b border-purple-900/30 pb-4">
              <span className="font-mono text-xs font-bold text-portal-green uppercase tracking-widest neon-text-green">
                REGISTRO #{character.id}
              </span>
              <h1 className="font-mono text-3xl md:text-5xl font-extrabold text-white mt-1">
                {character.name}
              </h1>
            </div>

            {/* Campos del Expediente */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Especie */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Especie</span>
                <span className="text-base text-gray-200 font-medium">{character.species || "No especificada"}</span>
              </div>

              {/* Tipo */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Tipo/Sub-especie</span>
                <span className="text-base text-gray-200 font-medium">{character.type || "Común / Estándar"}</span>
              </div>

              {/* Género */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Género</span>
                <span className="text-base text-gray-200 font-medium">{character.gender || "Desconocido"}</span>
              </div>

              {/* Fecha de Creación */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Registro del Portal</span>
                <span className="text-base text-gray-200 font-medium">
                  {new Date(character.created).toLocaleDateString("es-ES", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>

              {/* Ubicación de Origen */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10 md:col-span-2">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Dimensión / Origen</span>
                <span className="text-base text-portal-green font-medium neon-text-green">{character.origin.name}</span>
              </div>

              {/* Ubicación Actual */}
              <div className="bg-slate-950/60 rounded-xl p-4 border border-purple-900/10 md:col-span-2">
                <span className="font-mono text-xs text-gray-500 block uppercase mb-1">Ubicación de Último Avistamiento</span>
                <span className="text-base text-neon-blue font-medium neon-text-blue">{character.location.name}</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Historial de Apariciones */}
      <div className="space-y-4">
        <h2 className="font-mono text-xl font-bold tracking-wide text-neon-blue neon-text-blue border-b border-purple-900/30 pb-3">
          EXPEDIENTE DE APARICIONES EN EPISODIOS ({episodes.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {episodes.map((ep) => (
            <div
              key={ep.id}
              className="bg-slate-900/30 rounded-2xl border border-purple-900/10 p-5 flex flex-col justify-between space-y-3 hover:border-purple-900/40 hover:shadow-lg transition-all"
            >
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-portal-green/10 text-portal-green border border-portal-green/20">
                  {ep.episode}
                </span>
                <h3 className="font-mono font-semibold text-white line-clamp-1">
                  {ep.name}
                </h3>
              </div>
              <div className="text-xs text-gray-500 font-sans flex items-center justify-between border-t border-purple-900/10 pt-2">
                <span>Emisión:</span>
                <span className="text-gray-400">{ep.air_date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
