function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="section-header" data-aos="fade-up">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeader;
