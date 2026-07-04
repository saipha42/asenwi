import React from 'react'

function SectionHeading({
  title,
  subtitle,
  as: Tag = 'h1',
  className = 'row text-center',
  titleClassName = 'display-3 fw-bold',
  lineClassName = 'headling-line',
  subtitleClassName = 'lead',
}) {
  return (
    <div className={className}>
      <Tag className={titleClassName}>{title}</Tag>
      <div className={lineClassName}></div>
      {subtitle && <p className={subtitleClassName}>{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
