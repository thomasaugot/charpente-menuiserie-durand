interface InitialTitleProps {
  // The whole title: read in full by screen readers (aria-label)
  text: string
  id: string
  // h1 on the service pages, h2 for the sections
  as?: "h1" | "h2"
  // Colour and spacing of the title
  className?: string
  // Colour of the big first letter. Default: primary-text, the orange that reaches 3:1 on the
  // light brick sections; on a dark section pass text-primary
  initialClassName?: string
}

// A title whose first letter is set large and coloured (the house style of the section
// titles). The two visual pieces are hidden from screen readers, which read `text` whole.
export function InitialTitle({ text, id, as: Tag = "h2", className = "", initialClassName = "text-primary-text" }: InitialTitleProps) {
  return (
    <Tag id={id} aria-label={text} className={`text-section-title ${className}`}>
      <span aria-hidden="true" className={`text-initial ${initialClassName}`}>
        {text.charAt(0)}
      </span>
      <span aria-hidden="true">{text.slice(1)}</span>
    </Tag>
  )
}
