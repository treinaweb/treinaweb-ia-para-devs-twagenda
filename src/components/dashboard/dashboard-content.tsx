"use client"

import { useDashboardSummary } from "@/hooks/use-dashboard-summary"
import { PublicUrlCard } from "./public-url-card"
import { AppointmentStatsCard } from "./appointment-stats-card"
import { DashboardSkeleton } from "./dashboard-skeleton"
import { Button } from "@/components/ui/button"
import { RefreshCw, AlertCircle } from "lucide-react"

export function DashboardContent() {
  const { data, loading, error, refetch } = useDashboardSummary()

  if (loading) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-12">
        <div className="flex items-center space-x-2 text-red-600">
          <AlertCircle className="h-8 w-8" />
          <span className="font-medium text-lg">Erro ao carregar dashboard</span>
        </div>
        <p className="text-gray-600 text-center max-w-md">{error}</p>
        <Button onClick={refetch} variant="outline" className="flex items-center space-x-2">
          <RefreshCw className="h-4 w-4" />
          <span>Tentar novamente</span>
        </Button>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Nenhum dado encontrado</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Button onClick={refetch} variant="outline" size="sm" className="flex items-center space-x-2">
          <RefreshCw className="h-4 w-4" />
          <span>Atualizar</span>
        </Button>
      </div>

      {/* Card do Link Público */}
      <PublicUrlCard publicUrl={data.publicUrl} />

      {/* Card das Estatísticas */}
      <AppointmentStatsCard stats={data.stats} />
    </div>
  )
}
