"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Character, ApiResponse } from "@/types/RickAndMorty";

export default function RickAndMortySearch() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");
  const [type, setType] = useState("");
  const [debouncedName, setDebouncedName] = useState("");
  const [debouncedType, setDebouncedType] = useState("");
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const nameHandler = setTimeout(() => {
      setDebouncedName(name);
    }, 400);

    return () => {
      clearTimeout(nameHandler);
    };
  }, [name]);

  useEffect(() => {
    const typeHandler = setTimeout(() => {
      setDebouncedType(type);
    }, 400);

    return () => {
      clearTimeout(typeHandler);
    };
  }, [type]);
  useEffect(() => {
    async function searchCharacters() {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      if (debouncedName) params.append("name", debouncedName);
      if (status) params.append("status", status);
      if (gender) params.append("gender", gender);
      if (debouncedType) params.append("type", debouncedType);

      const url = `https://rickandmortyapi.com/api/character/?${params.toString()}`;

      try {
        const res = await fetch(url);
        if (!res.ok) {
          if (res.status === 404) {
            setCharacters([]);
            return;
          }
          throw new Error("No se pudo obtener información interdimensional");
        }
        const data: ApiResponse = await res.json();
        setCharacters(data.results || []);
      } catch (err: any) {
        setError(err.message || "Error al realizar la consulta");
      } finally {
        setLoading(false);
      }
    }

    searchCharacters();
  }, [debouncedName, status, gender, debouncedType]);

  const statusColors = {
    Alive: "bg-green-500",
    Dead: "bg-red-500",
    unknown: "bg-gray-500",
  };

  return (
    <div className="space-y-12">

      {/* Futuristic Search Panel */}
      <section className="p-6 md:p-8 bg-slate-900/30 border border-purple-900/20 rounded-2xl backdrop-blur-md shadow-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Filter by Name */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs font-bold uppercase tracking-wider text-neon-blue">
              Identidad (Nombre)
            </label>
            <input
              type="text"
              placeholder="Ej. Rick, Morty, Summer..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950/80 border border-purple-900/40 focus:border-neon-blue rounded-xl px-4 py-3 text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-neon-blue/40 transition-all duration-300"
            />
          </div>

          {/* Filter by Type */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs font-bold uppercase tracking-wider text-neon-blue">
              Estructura (Tipo)
            </label>
            <input
              type="text"
              placeholder="Ej. Clone, Parasite, Alien..."
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-950/80 border border-purple-900/40 focus:border-neon-blue rounded-xl px-4 py-3 text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-neon-blue/40 transition-all duration-300"
            />
          </div>

          {/* Filter by Status */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs font-bold uppercase tracking-wider text-neon-blue">
              Condición Física (Status)
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-slate-950/80 border border-purple-900/40 focus:border-neon-blue rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:ring-1 focus:ring-neon-blue/40 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="" className="bg-slate-950">Cualquier Estado</option>
              <option value="alive" className="bg-slate-950">Con Vida (Alive)</option>
              <option value="dead" className="bg-slate-950">Eliminado (Dead)</option>
              <option value="unknown" className="bg-slate-950">Desconocido (Unknown)</option>
            </select>
          </div>

          {/* Filter by Gender */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs font-bold uppercase tracking-wider text-neon-blue">
              Espectro (Género)
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full bg-slate-950/80 border border-purple-900/40 focus:border-neon-blue rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:ring-1 focus:ring-neon-blue/40 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="" className="bg-slate-950">Cualquier Género</option>
              <option value="male" className="bg-slate-950">Masculino (Male)</option>
              <option value="female" className="bg-slate-950">Femenino (Female)</option>
              <option value="genderless" className="bg-slate-950">Sin Género (Genderless)</option>
              <option value="unknown" className="bg-slate-950">Desconocido (Unknown)</option>
            </select>
          </div>

        </div>
      </section>

      {/* Grid of Results */}
      <section className="space-y-6">

        {/* Results title bar */}
        <div className="flex items-center justify-between border-b border-purple-900/30 pb-4">
          <h2 className="font-mono text-xl font-bold tracking-wide text-portal-green neon-text-green">
            SEÑAL DETECTADA: {characters.length} REGISTROS
          </h2>
          {loading && (
            <span className="font-mono text-xs text-neon-blue animate-pulse flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neon-blue animate-ping" />
              Sincronizando portal...
            </span>
          )}
        </div>

        {error && (
          <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
            <p className="font-mono text-red-400">⚠️ Error dimensional: {error}</p>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && characters.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-slate-900/20 border border-purple-900/10 rounded-2xl h-80 animate-pulse flex flex-col justify-between p-5"
              >
                <div className="w-full aspect-square bg-slate-950 rounded-xl mb-4" />
                <div className="h-4 bg-slate-800 rounded w-2/3 mb-2" />
                <div className="h-3 bg-slate-800 rounded w-1/2" />
                <div className="h-8 bg-slate-800 rounded-xl mt-4 w-full" />
              </div>
            ))}
          </div>
        )}

        {/* No characters found */}
        {!loading && characters.length === 0 && !error && (
          <div className="p-12 text-center bg-slate-950/40 border border-purple-900/10 rounded-2xl space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full border border-dashed border-purple-950 flex items-center justify-center text-gray-700 font-mono text-3xl">
              ?
            </div>
            <p className="font-mono text-gray-500 text-lg">
              Ninguna señal coincide con los parámetros ingresados.
            </p>
            <p className="text-xs text-gray-600">
              Prueba modificando la identidad o los filtros de búsqueda interdimensional.
            </p>
          </div>
        )}

        {/* Characters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.map((char) => (
            <div
              key={char.id}
              className="group relative flex flex-col bg-slate-900/40 rounded-2xl border border-purple-900/20 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-portal-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)]"
            >
              {/* Image */}
              <div className="relative aspect-square w-full bg-slate-950 overflow-hidden">
                <Image
                  src={char.image}
                  alt={char.name}
                  width={300}
                  height={300}
                  loading="lazy"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 bg-black/75 backdrop-blur-sm border border-slate-800">
                  <span className={`w-2 h-2 rounded-full ${statusColors[char.status] || "bg-gray-500"}`} />
                  <span className="text-gray-300 capitalize">{char.status}</span>
                </div>
              </div>

              {/* Character Details */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-mono text-lg font-bold text-white group-hover:text-portal-green transition-colors line-clamp-1">
                    {char.name}
                  </h3>
                  <div className="space-y-1 text-sm font-sans text-gray-400">
                    <p><span className="text-gray-500">Especie:</span> {char.species}</p>
                    <p><span className="text-gray-500">Tipo:</span> {char.type || "Común"}</p>
                    <p><span className="text-gray-500">Género:</span> {char.gender}</p>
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
          ))}
        </div>
      </section>
    </div>
  );
}
