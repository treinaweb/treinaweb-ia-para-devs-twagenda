import { DashboardLayout } from "@/components/dashboard-layout"

export default async function DashboardPage() {
  return (
    <DashboardLayout currentPath="/dashboard">
      <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">
            Dashboard em Desenvolvimento
          </h2>
          <p className="text-gray-500">
            Esta é uma página placeholder para validar o fluxo de autenticação.
          </p>
          <p className="text-gray-500 mt-2">
            Futuras funcionalidades serão implementadas aqui.
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}
