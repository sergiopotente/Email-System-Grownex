export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">
          🚀 Cold Email Outreach Platform
        </h1>
        <p className="text-xl mb-8">MVP funcional - En construcción</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-2">✅ API</h2>
            <p>NestJS REST API con OpenAPI</p>
            <a 
              href="http://localhost:3001/api/docs" 
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              Ver documentación →
            </a>
          </div>
          
          <div className="border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-2">⚙️ Workers</h2>
            <p>BullMQ workers para procesamiento async</p>
          </div>
          
          <div className="border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-2">🤖 AI Agents</h2>
            <p>SPEAR, Quality Gate, Classifier, Setter</p>
          </div>
          
          <div className="border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-2">📊 Dashboard</h2>
            <p>Panel de operación (próximamente)</p>
          </div>
        </div>
      </div>
    </main>
  );
}

