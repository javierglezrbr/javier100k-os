"use client";

import { useEffect, useState } from "react";

import { supabase } from "../lib/supabase";

export default function Prospectos() {

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [proyecto, setProyecto] = useState("");
  const [presupuesto, setPresupuesto] = useState("");
const [prospectos, setProspectos] = useState<any[]>([]);

async function cargarProspectos() {
  const { data } = await supabase
    .from("prospectos")
    .select("*")
    .order("created_at", { ascending: false });

  setProspectos(data || []);
}

useEffect(() => {
  cargarProspectos();
}, []);
  async function guardarProspecto() {

    const { error } = await supabase
      .from("prospectos")
      .insert([
        {
          nombre,
          telefono,
          proyecto,
          presupuesto: Number(presupuesto),
          estatus: "Cliente"
        }
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Prospecto guardado");
cargarProspectos();
    setNombre("");
    setTelefono("");
    setProyecto("");
    setPresupuesto("");
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Prospectos
      </h1>

      <div className="bg-zinc-900 p-6 rounded-3xl">

        <h2 className="text-xl font-bold mb-4">
          Nuevo Prospecto
        </h2>

        <div className="grid gap-4">

          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre"
            className="bg-zinc-800 p-3 rounded-xl"
          />

          <input
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Teléfono"
            className="bg-zinc-800 p-3 rounded-xl"
          />

          <input
            value={proyecto}
            onChange={(e) => setProyecto(e.target.value)}
            placeholder="Proyecto"
            className="bg-zinc-800 p-3 rounded-xl"
          />

          <input
            value={presupuesto}
            onChange={(e) => setPresupuesto(e.target.value)}
            placeholder="Presupuesto"
            className="bg-zinc-800 p-3 rounded-xl"
          />

          <button
            onClick={guardarProspecto}
            className="bg-green-600 hover:bg-green-700 p-3 rounded-xl font-bold"
          >
            Guardar Prospecto
          </button>

        </div>

      </div>
<div className="space-y-4">

  <h2 className="text-xl font-bold">
    Prospectos Registrados
  </h2>

  {prospectos.map((prospecto) => (

    <div
      key={prospecto.id}
      className="bg-zinc-900 p-4 rounded-2xl"
    >
      <h3 className="font-bold text-lg">
        {prospecto.nombre}
      </h3>

      <p>
        📞 {prospecto.telefono}
      </p>

      <p>
        🏠 {prospecto.proyecto || "Sin proyecto"}
      </p>

      <p>
        💰 ${prospecto.presupuesto || 0}
      </p>

      <p>
        📋 {prospecto.estatus || "Sin estatus"}
      </p>

    </div>

  ))}

</div>
    </div>
  );
}