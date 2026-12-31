import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { LoadingState } from '@/components/feedback/LoadingState'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Slider } from '@/components/ui/Slider'
import { Toggle } from '@/components/ui/Toggle'
import { Tooltip } from '@/components/ui/Tooltip'

type ResultsPreview = 'loading' | 'error' | 'empty'

export function CalculatorPage() {
  const { t } = useTranslation()
  const [employees, setEmployees] = useState('1000')
  const [industry, setIndustry] = useState('software')
  const [reduction, setReduction] = useState(25)
  const [includeSupport, setIncludeSupport] = useState(true)
  const [resultsPreview, setResultsPreview] =
    useState<ResultsPreview>('loading')

  const employeeCount = Number(employees)
  const employeesError =
    employees.trim() === '' || !Number.isInteger(employeeCount) || employeeCount < 1
      ? t('preview.employeesError')
      : undefined

  function renderResultsBody() {
    switch (resultsPreview) {
      case 'error':
        return (
          <ErrorState
            title={t('feedback.error.title')}
            message={t('feedback.error.message')}
            retryLabel={t('feedback.error.retry')}
            onRetry={() => setResultsPreview('loading')}
          />
        )
      case 'empty':
        return (
          <EmptyState
            title={t('feedback.empty.title')}
            description={t('feedback.empty.description')}
          />
        )
      default:
        return <LoadingState message={t('preview.loading')} />
    }
  }

  return (
    <>
      <p className="max-w-2xl text-base text-muted">{t('intro')}</p>
      <p className="mt-3 max-w-2xl text-sm text-muted">{t('disclaimer')}</p>

      <section
        aria-labelledby="calculator-shell-heading"
        className="mt-8 grid gap-4 lg:grid-cols-2"
      >
        <h2 id="calculator-shell-heading" className="sr-only">
          {t('workspace')}
        </h2>
        <Card title={t('inputsTitle')}>
          <div className="flex flex-col gap-5">
            <Field
              id="employee-count"
              label={t('preview.employees')}
              hint={t('preview.employeesHint')}
              error={employeesError}
            >
              <Input
                inputMode="numeric"
                value={employees}
                onChange={(event) => setEmployees(event.target.value)}
              />
            </Field>

            <Field id="industry" label={t('preview.industry')}>
              <Select
                className="w-full"
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
              >
                <option value="software">{t('preview.industrySoftware')}</option>
                <option value="healthcare">
                  {t('preview.industryHealthcare')}
                </option>
                <option value="finance">{t('preview.industryFinance')}</option>
              </Select>
            </Field>

            <Field
              id="process-reduction"
              label={t('preview.reduction')}
              hint={`${t('preview.reductionValue', { value: reduction })}. ${t('preview.reductionHint')}`}
            >
              <Slider
                min={0}
                max={50}
                step={1}
                value={reduction}
                valueText={t('preview.reductionValue', { value: reduction })}
                onChange={(event) => setReduction(Number(event.target.value))}
              />
            </Field>

            <Field
              id="include-support"
              label={t('preview.includeSupport')}
              layout="inline"
            >
              <Toggle
                checked={includeSupport}
                onChange={(event) => setIncludeSupport(event.target.checked)}
              />
            </Field>
          </div>
        </Card>

        <Card title={t('resultsTitle')}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled>{t('preview.copyLink')}</Button>
              <Tooltip content={t('preview.methodologyHint')}>
                <Button variant="secondary">{t('preview.methodology')}</Button>
              </Tooltip>
            </div>
            <Field id="results-preview" label={t('preview.resultsPreview')}>
              <Select
                className="w-full"
                value={resultsPreview}
                onChange={(event) => {
                  const value = event.target.value
                  if (
                    value === 'loading' ||
                    value === 'error' ||
                    value === 'empty'
                  ) {
                    setResultsPreview(value)
                  }
                }}
              >
                <option value="loading">
                  {t('preview.resultsPreviewLoading')}
                </option>
                <option value="error">{t('preview.resultsPreviewError')}</option>
                <option value="empty">{t('preview.resultsPreviewEmpty')}</option>
              </Select>
            </Field>
            {renderResultsBody()}
          </div>
        </Card>
      </section>
    </>
  )
}