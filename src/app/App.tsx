import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { CalculatorPage } from '@/pages/CalculatorPage'

function App() {
  return (
    <AppShell header={<PageHeader />}>
      <CalculatorPage />
    </AppShell>
  )
}

export default App
