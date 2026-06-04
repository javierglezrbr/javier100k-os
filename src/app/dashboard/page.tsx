import { supabase } from "../lib/supabase";

export default async function Dashboard() { 
    const { data: ventas } = await supabase
  .from("ventas")
  .select("*");

const { data: prospectos } = await supabase
  .from("prospectos")
  .select("*"); 
  const totalProspectos = prospectos?.length || 0;
const totalVentas = ventas?.length || 0;
  return (
    
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-4">
<div className="bg-zinc-900 p-6 rounded-3xl">
  <p className="text-zinc-400">
    Prospectos Totales
  </p>

  <h2 className="text-4xl font-bold text-blue-400">
    {totalProspectos}
  </h2>
</div>

<div className="bg-zinc-900 p-6 rounded-3xl">
  <p className="text-zinc-400">
    Ventas Cerradas
  </p>

  <h2 className="text-4xl font-bold text-yellow-400">
    {totalVentas}
  </h2>
</div>
        <div className="bg-zinc-900 p-6 rounded-3xl">
          <p className="text-zinc-400">
            Meta Mensual
          </p>

          <h2 className="text-4xl font-bold">
            $100,000
          </h2>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          <p className="text-zinc-400">
            Comisión Cobrada
          </p>

          <h2 className="text-4xl font-bold text-green-400">
            $0
          </h2>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          <p className="text-zinc-400">
            Avance
          </p>

          <h2 className="text-4xl font-bold">
            0%
          </h2>
        </div>

      </div>

    </div>
  );
}