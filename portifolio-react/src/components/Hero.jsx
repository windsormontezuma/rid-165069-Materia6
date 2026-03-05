import { useEffect, useState } from 'react'

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className={`hero ${isVisible ? 'fade-in' : ''}`}>
      <div className="hero-content">
        <h1>Olá, eu sou Windsor <br /> Desenvolvedor Full-stack</h1>
        <p className="tagline">Sou estudante de Engenharia de Software apaixonado por arquitetura de sistemas e desenvolvimento web moderno. Trabalho com JavaScript, React, Node.js e bancos de dados relacionais e não relacionais, sempre buscando escrever código limpo, escalável e bem estruturado.</p>
        <button className="cta-button">Download resumo</button>
      </div>
    </section>
  )
}
