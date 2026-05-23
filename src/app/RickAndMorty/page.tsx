import Image from "next/image";
import Link from "next/link";
import { Character, ApiResponse } from "@/types/RickAndMorty";

async function getCharacters(): Promise<Character[]> {
    const res = await fetch("https://rickandmortyapi.com/api/character", {
        cache: "force-cache",
    });

    if (!res.ok) {
        throw new Error("Error al obtener los personajes de Rick and Morty");
    }

    const data: ApiResponse = await res.json();
    return data.results;
}

export default async function RickAndMortyDashboard() {
    const characters = await getCharacters();

    return (
        <div className="space-y-12">

            {/* Portal Hero Header */}
            <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-950/40 via-slate-950/60 to-purple-950/40 border border-purple-900/30 p-8 md:p-12 text-center shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent opacity-70 pointer-events-none" />

                {/* Floating portal graphic */}
                <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 via-green-400 to-lime-300 opacity-20 blur-md animate-portal mb-6" />

                <h1 className="font-mono text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
                    PORTAL <span className="text-portal-green neon-text-green">MULTIVERSAL</span>
                </h1>
                <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-sans">
                    Explora y busca personajes de las infinitas dimensiones a través de esta terminal interdimensional integrada con la API de Rick y Morty.
                </p>
            </section>

            {/* Characters List Section */}
            <section className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-900/30 pb-4">
                    <h2 className="font-mono text-2xl font-bold tracking-wide text-neon-blue neon-text-blue">
                        PERSONAJES EN CACHÉ (SSG)
                    </h2>
                    <span className="font-mono text-xs px-3 py-1 bg-green-500/10 text-portal-green border border-portal-green/30 rounded-full">
                        ESTÁTICO (FORCE-CACHE)
                    </span>
                </div>

                {/* Character Card Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {characters.map((char) => {
                        const statusColors = {
                            Alive: "bg-green-500",
                            Dead: "bg-red-500",
                            unknown: "bg-gray-500",
                        };

                        return (
                            <div
                                key={char.id}
                                className="group relative flex flex-col bg-slate-900/40 rounded-2xl border border-purple-900/20 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-portal-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)]"
                            >
                                {/* Lazy-loaded Image */}
                                <div className="relative aspect-square w-full bg-slate-950 overflow-hidden">
                                    <Image
                                        src={char.image}
                                        alt={char.name}
                                        width={300}
                                        height={300}
                                        loading="lazy" // Carga de imágenes bajo demanda (Lazy Loading)
                                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 bg-black/75 backdrop-blur-sm border border-slate-800">
                                        <span className={`w-2 h-2 rounded-full ${statusColors[char.status]}`} />
                                        <span className="text-gray-300 capitalize">{char.status}</span>
                                    </div>
                                </div>

                                {/* Character Info */}
                                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                                    <div className="space-y-2">
                                        <h3 className="font-mono text-lg font-bold text-white group-hover:text-portal-green transition-colors line-clamp-1">
                                            {char.name}
                                        </h3>
                                        <div className="space-y-1 text-sm font-sans text-gray-400">
                                            <p><span className="text-gray-500">Especie:</span> {char.species}</p>
                                            <p><span className="text-gray-500">Género:</span> {char.gender}</p>
                                            <p className="line-clamp-1"><span className="text-gray-500">Origen:</span> {char.origin.name}</p>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/RickAndMorty/character/${char.id}`}
                                        className="w-full text-center py-2.5 rounded-xl font-mono text-xs uppercase font-bold border border-portal-green/20 bg-portal-green/5 text-portal-green hover:bg-portal-green hover:text-black hover:neon-glow-green transition-all duration-300"
                                    >
                                        Ver Registro Completo
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
