import { supabase } from "./lib/supabase";

export default async function Home() {

 const { data: prospectos, error } = await supabase
  .from("prospectos")
  .select("*")
  .order("created_at", { ascending: false });

console.log(prospectos);
console.log(error);
if (error) {
  return <div>Error: {error.message}</div>;
}
  return (
    <main className="min-h-screen bg-black text-white p-6">

      <h1 className="text-4xl font-bold mb-8">
        Javier100K OS
      </h1>

      <div className="bg-zinc-900 rounded-3xl p-4 mb-6">
        <h2 className="text-xl font-bold">
          CRM Prospectos
        </h2>
       
      </div>

      <div className="space-y-4">

        {prospectos?.map((prospecto) => (

          <div
            key={prospecto.id}
            className="bg-zinc-900 rounded-3xl p-4"
          >

            <h3 className="text-xl font-bold">
              {prospecto.nombre}
            </h3>

            <p>
              📞 {prospecto.telefono}
            </p>

            <p>
              🏡 {prospecto.proyecto || "Sin proyecto"}
            </p>

            <p>
              📈 {prospecto.estatus || "Sin estatus"}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}