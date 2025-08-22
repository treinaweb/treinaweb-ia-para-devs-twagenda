import { DashboardLayout } from "@/components/dashboard-layout"
import ConfigForm from "@/components/config/config-form"

export default function ConfigPage() {
  return (
    <DashboardLayout 
      title="Configurações" 
      subtitle="Gerencie suas informações pessoais e do negócio"
      currentPath="/dashboard/config"
    >
      <ConfigForm />
    </DashboardLayout>
  )
}
