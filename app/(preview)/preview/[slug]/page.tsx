import { notFound } from 'next/navigation'
import Preview from '@/components/Preview'
import { findComponent } from '@/data'

type Props = {
  params: { slug: string }
  searchParams: { card?: string }
}

export default function PreviewPage({ params, searchParams }: Props) {
  const found = findComponent(params.slug)
  if (!found) notFound()

  return (
    <>
      {searchParams.card && <style>{'body{overflow:hidden}'}</style>}
      <Preview component={found.component} card={!!searchParams.card} />
    </>
  )
}
