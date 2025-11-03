"use client";
import React, { useMemo, useState } from "react";

const JOBS = [
  {
    id: "1",
    title: "Camarero/a de Sala",
    location: "Pozuelo de Alarcón (Madrid)",
    department: "Sala",
    type: "Jornada completa",
    postedAt: "2025-10-20",
    badge: "Incorporación inmediata",
    excerpt:
      "Buscamos profesionales con trato excelente al cliente y experiencia en sala.",
    description:
      "Responsabilidades: atención al cliente, toma de comandas, coordinación con cocina. Requisitos: 1+ año de experiencia, orientación al detalle, disponibilidad fines de semana.",
  },
  {
    id: "2",
    title: "Cocinero/a",
    location: "Pozuelo de Alarcón (Madrid)",
    department: "Cocina",
    type: "Turnos",
    postedAt: "2025-10-17",
    badge: "Turnos flexibles",
    excerpt:
      "Te unirás al equipo de cocina para mantener nuestros estándares de calidad.",
    description:
      "Responsabilidades: preparación y emplatado, control de stock, APPCC. Requisitos: 2+ años, manejo de volumen, higiene alimentaria.",
  },
  {
    id: "3",
    title: "Responsable de Turno",
    location: "Pozuelo de Alarcón (Madrid)",
    department: "Sala",
    type: "Jornada completa",
    postedAt: "2025-10-12",
    badge: "Liderazgo",
    excerpt: "Coordina al equipo de sala en días de alta afluencia.",
    description:
      "Responsabilidades: coordinación de personal, cierre de caja, indicadores de servicio. Requisitos: liderazgo, experiencia previa gestionando equipos.",
  },
];

const DEPARTMENTS = ["Todos", "Sala", "Cocina"] as const;
const TYPES = ["Todos", "Jornada completa", "Turnos"] as const;

export default function CareersPage() {
  const [q, setQ] = useState("");
  const [dep, setDep] = useState<typeof DEPARTMENTS[number]>("Todos");
  const [typ, setTyp] = useState<typeof TYPES[number]>("Todos");
  const [activeJob, setActiveJob] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return JOBS.filter((j) => {
      const text = (j.title + j.location + j.department + j.type).toLowerCase();
      const matchesQ = q ? text.includes(q.toLowerCase()) : true;
      const matchesDep = dep === "Todos" || j.department === dep;
      const matchesTyp = typ === "Todos" || j.type === typ;
      return matchesQ && matchesDep && matchesTyp;
    });
  }, [q, dep, typ]);

  const toggleJob = (jobId: string) => {
    setActiveJob((v) => (v === jobId ? null : jobId));
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white font-bold">
            LC
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-semibold leading-tight">
              La Cervecería de Pozuelo · Empleo
            </h1>
            <p className="text-sm text-neutral-500">
              Únete a un equipo con buen ambiente y vocación por el servicio.
            </p>
          </div>
          <a
            href="#ofertas"
            className="px-3 py-2 rounded-xl text-sm font-medium border border-neutral-300 hover:bg-neutral-100"
          >
            Ver ofertas
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 grid gap-8">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Crece con nosotros en{" "}
              <span className="text-amber-600">Pozuelo</span>
            </h2>
            <p className="mt-3 text-neutral-600">
              Buscamos personas cercanas, responsables y con ganas de aprender.
              Ofrecemos turnos compatibles, formación continua y un equipo que
              se apoya.
            </p>
            <ul className="mt-4 text-sm text-neutral-700 list-disc pl-5 space-y-1">
              <li>Contratos estables y turnos bien planificados</li>
              <li>Propinas compartidas y beneficios en comida</li>
              <li>Posibilidades reales de crecimiento</li>
            </ul>
          </div>
          <div className="h-56 md:h-72 rounded-2xl bg-[radial-gradient(50%_60%_at_60%_40%,#f59e0b33,transparent),conic-gradient(from_180deg_at_50%_50%,#111_0deg,#f59e0b_120deg,#111_240deg,#111_360deg)] border border-neutral-200 shadow-sm" />
        </section>

        {/* Filtros */}
        <section
          id="ofertas"
          className="rounded-2xl border border-neutral-200 bg-white p-4 md:p-6 shadow-sm"
        >
          <div className="grid md:grid-cols-4 gap-3 items-center">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-neutral-500">
                Buscar
              </label>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Puesto, ubicación, departamento…"
                className="w-full mt-1 rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-500">
                Departamento
              </label>
              <select
                value={dep}
                onChange={(e) => setDep(e.target.value as any)}
                className="w-full mt-1 rounded-xl border border-neutral-300 px-3 py-2"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-500">
                Tipo
              </label>
              <select
                value={typ}
                onChange={(e) => setTyp(e.target.value as any)}
                className="w-full mt-1 rounded-xl border border-neutral-300 px-3 py-2"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Lista */}
          <div className="mt-4 divide-y divide-neutral-200">
            {filtered.length === 0 && (
              <div className="py-10 text-center text-neutral-500">
                No hay ofertas que coincidan.
              </div>
            )}
            {filtered.map((job) => (
              <article key={job.id} className="py-4">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <p className="text-sm text-neutral-600">
                      {job.location} · {job.department} · {job.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1">
                      {job.badge}
                    </span>
                    <button
                      onClick={() => toggleJob(job.id)}
                      className="px-3 py-2 rounded-xl text-sm font-medium border border-neutral-300 hover:bg-neutral-100"
                    >
                      {activeJob === job.id ? "Cerrar" : "Aplicar"}
                    </button>
                  </div>
                </div>

                

                {activeJob === job.id && (
                  <div
                    id={`job-${job.id}`}
                    className="mt-3 grid gap-2 text-sm text-neutral-700"
                  >
                    <p className="text-neutral-600">{job.excerpt}</p>
                    <p>{job.description}</p>

                    <form
                      className="mt-2 grid gap-3 md:grid-cols-2"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const data = {
                          nombre: formData.get("nombre"),
                          email: formData.get("email"),
                          cv: formData.get("cv"),
                          mensaje: formData.get("mensaje"),
                          puesto: job.title,
                        };

                        const res = await fetch("/api/apply", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(data),
                        });

                        if (res.ok) {
                          alert("✅ Candidatura enviada correctamente");
                          e.currentTarget.reset();
                        } else {
                          alert("❌ Error al enviar la candidatura");
                        }
                      }}
                    >
                      <input
                        name="nombre"
                        required
                        className="rounded-xl border border-neutral-300 px-3 py-2"
                        placeholder="Nombre y apellidos"
                      />
                      <input
                        name="email"
                        required
                        type="email"
                        className="rounded-xl border border-neutral-300 px-3 py-2"
                        placeholder="Email"
                      />
                      <input
                        name="cv"
                        className="md:col-span-2 rounded-xl border border-neutral-300 px-3 py-2"
                        placeholder="Enlace a CV (Drive/LinkedIn)"
                      />
                      <textarea
                        name="mensaje"
                        className="md:col-span-2 rounded-xl border border-neutral-300 px-3 py-2"
                        placeholder="Mensaje"
                      ></textarea>
                      <button className="md:col-span-2 mt-1 rounded-xl bg-amber-600 text-white font-semibold px-4 py-2 hover:bg-amber-700">
                        Enviar candidatura
                      </button>
                    </form>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
        {/* FAQs / Footer */}
            <section className="grid md:grid-cols-3 gap-4 text-sm text-neutral-700">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <h4 className="font-semibold">Proceso de selección</h4>
            <p className="mt-1">Revisión de CV, entrevista corta, prueba en servicio y decisión en 48–72h.</p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <h4 className="font-semibold">¿No ves tu puesto?</h4>
            <p className="mt-1">Envíanos tu candidatura espontánea. Guardamos talento para futuras vacantes.</p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <h4 className="font-semibold">Contacto</h4>
            <p className="mt-1">gerodimu@gmail.com · +34 687 536 441</p>
            </div>
            </section>


            <footer className="py-8 text-center text-xs text-neutral-500">
            © {new Date().getFullYear()} La Cervecería de Pozuelo · Política de privacidad · Aviso legal
            </footer>
            </main>
            </div>
  );
}
