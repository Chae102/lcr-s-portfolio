type PageHeaderProps = {
  title: string;
  command: string;
};

export function PageHeader({ title, command }: PageHeaderProps) {
  return (
    <header className="page-header fade-up">
      <div className="dashed-rule" aria-hidden="true" />
      <h1 className="page-header__title">&gt; {title}</h1>
      <div className="dashed-rule" aria-hidden="true" />
      <p className="page-header__command">$ {command}</p>
    </header>
  );
}
