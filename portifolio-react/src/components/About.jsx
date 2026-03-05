export function About() {
  const posts = [
    {
      title: 'Como funciona o Event Loop no Node.js na prática',
      date: '4 Mar 2026',
      tags: 'JavaScript, Backend',
      description:
        'Entenda de forma simples e prática como o Event Loop do Node.js funciona, como ele lida com operações assíncronas e por que isso é essencial para aplicações escaláveis.',
    },
    {
      title: 'Boas práticas para organizar projetos React',
      date: '4 Mar 2026',
      tags: 'React, Front-end',
      description:
        'Organização de pastas, separação de responsabilidades, componentização e padrões que deixam seu projeto React mais escalável e profissional.',
    },
  ]

  return (
    <section id="blog" className="blog">
      <h2>Blog</h2>
      <div className="blog-grid">
        {posts.map((post, index) => (
          <article key={index} className="blog-card">
            <h3 className="blog-card-title">{post.title}</h3>
            <div className="blog-card-meta">
              <span className="blog-card-date">{post.date}</span>
              <span className="blog-card-tags">{post.tags}</span>
            </div>
            <p className="blog-card-description">{post.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
