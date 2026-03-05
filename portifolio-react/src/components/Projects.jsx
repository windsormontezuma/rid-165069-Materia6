export function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Sistema de Gerenciamento de Usuários',
      description: 'API REST desenvolvida com Node.js e Express para cadastro, autenticação e gerenciamento de usuários. Implementa autenticação com JWT, validação de dados e integração com banco de dados MongoDB.',
      image: '/IdUm.jpg',
    },
    {
      id: 2,
      title: 'Dashboard Financeiro com React',
      description:'Aplicação web desenvolvida com React para visualização de dados financeiros em tempo real, utilizando gráficos interativos e consumo de API externa.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=246&h=180&fit=crop',
    },
    {
      id: 3,
      title: 'Plataforma Web Full-Stack com Autenticação',
      description:'Aplicação completa utilizando React no front-end e Node.js no back-end, com autenticação JWT, controle de acesso e integração com banco de dados relacional.',
      image: '/IdTres.jpg',
    },
  ]

  return (
    <section id="projetos" className="projects">
      <h2>Projetos</h2>
      <div className="projects-list">
        {projects.map((project, index) => (
          <article key={project.id} className="project-entry">
            <div className="project-entry-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-entry-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
