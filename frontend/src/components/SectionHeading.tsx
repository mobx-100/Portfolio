import './SectionHeading.css'

type SectionHeadingProps = {
  id: string
  level?: 2 | 3
  children: React.ReactNode
}

export function SectionHeading({ id, level = 2, children }: SectionHeadingProps) {
  const Tag = level === 2 ? 'h2' : 'h3'
  return (
    <Tag id={id} className={`md-heading md-heading--h${level}`}>
      <span className="md-heading__mark" aria-hidden="true">
        {level === 2 ? '##' : '###'}
      </span>
      {children}
    </Tag>
  )
}
