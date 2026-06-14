import { PlanManager } from "./modules/PlanManager";

function App() {
  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm mb-6">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        </div>
      </header>

      <PlanManager />
    </main>
  );
}

export default App;
