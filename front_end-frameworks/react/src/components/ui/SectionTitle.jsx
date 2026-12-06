export default function SectionTitle({
  title,
  subtitle,
  id,
  as: Heading = 'h2',
  className,
  subtitleClassName = 'mt-2 block text-violet-300',
}) {
  return (
    <Heading className={className} id={id}>
      {title}
      <span className={subtitleClassName}>{subtitle}</span>
    </Heading>
  )
}