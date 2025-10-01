import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Auravia - Más Citas para tu Salón o Clínica Estética | Automatización con IA</title>
        <meta name="description" content="Genera más citas automáticamente para tu salón o clínica estética con nuestras campañas en redes sociales + IA conversacional. ROI garantizado. Primer mes gratis si no cumplimos." />
        <meta name="keywords" content="marketing salones, clínicas estéticas, captación clientes, IA conversacional, campañas redes sociales" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* Header */}
      <header className="header">
        <nav className="nav container">
          <div className="nav-brand">
            <img src="https://cdn.abacus.ai/images/1411c682-d8fd-4049-8564-3eb7061cbc9b.png" alt="Auravia" className="logo" />
          </div>
          <ul className="nav-menu" id="nav-menu">
            <li className="nav-item">
              <a href="#servicios" className="nav-link">Servicios</a>
            </li>
            <li className="nav-item">
              <a href="#precios" className="nav-link">Precios</a>
            </li>
            <li className="nav-item">
              <a href="#garantia" className="nav-link">Garantía</a>
            </li>
            <li className="nav-item">
              <a href="#contacto" className="nav-link">Contacto</a>
            </li>
          </ul>
          <div className="nav-toggle" id="nav-toggle">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <img src="https://cdn.abacus.ai/images/ac53e14b-ba6e-4bcd-ba91-f554d37ecfc5.png" alt="Salón de belleza moderno" className="hero-bg-img" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Llena tu Salón o Clínica Estética con <span className="highlight">Más Citas Automáticas</span></h1>
            <p className="hero-subtitle">Captamos clientes potenciales mediante campañas en redes sociales + IA conversacional que convierte las 24h. Menos trabajo operativo, más resultados garantizados.</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">+200%</span>
                <span className="stat-text">Más citas mensuales</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-text">IA conversacional</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-text">Gestión externa</span>
              </div>
            </div>
            <div className="hero-cta">
              <a href="#contacto" className="btn btn-primary btn-large">Quiero Más Citas Ahora</a>
              <p className="hero-guarantee">⭐ Garantía Premium: 1er mes gratis si no cumplimos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Valor */}
      <section className="value-section" id="servicios">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">¿Cómo Multiplicamos tus Citas?</h2>
            <p className="section-subtitle">Nuestra metodología probada combina campañas inteligentes + automatización con IA</p>
          </div>
          
          <div className="value-grid">
            <div className="value-item">
              <div className="value-icon">
                <img src="https://cdn.abacus.ai/images/105c2629-ad7a-45d6-9fb5-d979e0167573.png" alt="IA Conversacional" />
              </div>
              <h3 className="value-title">Más Citas Automáticas con IA</h3>
              <p className="value-description">Nuestra IA conversacional habla con tus clientes potenciales 24/7, responde dudas, agenda citas y cualifica leads mientras duermes.</p>
              <ul className="value-features">
                <li>✓ Respuestas automáticas personalizadas</li>
                <li>✓ Agendamiento directo en tu calendario</li>
                <li>✓ Seguimiento de leads perdidos</li>
              </ul>
            </div>

            <div className="value-item">
              <div className="value-icon">
                <img src="https://cdn.abacus.ai/images/9a09124f-cd25-40d5-af13-378c000bed58.png" alt="Gestión Externa" />
              </div>
              <h3 className="value-title">Menos Trabajo Operativo</h3>
              <p className="value-description">Nos encargamos de todo: estrategia, creación de campañas, optimización, seguimiento. Tú solo recibes citas cualificadas.</p>
              <ul className="value-features">
                <li>✓ Gestión 100% externalizada</li>
                <li>✓ Campañas optimizadas automáticamente</li>
                <li>✓ Sin necesidad de equipo interno</li>
              </ul>
            </div>

            <div className="value-item">
              <div className="value-icon">
                <img src="https://cdn.abacus.ai/images/d1038aa4-473f-4fda-b61d-e13b40146bc1.png" alt="ROI Garantizado" />
              </div>
              <h3 className="value-title">ROI Medible y Garantizado</h3>
              <p className="value-description">Tracking completo de cada euro invertido. Dashboard en tiempo real con métricas claras y garantía de resultados en plan Premium.</p>
              <ul className="value-features">
                <li>✓ Dashboard con métricas en tiempo real</li>
                <li>✓ ROI transparente y medible</li>
                <li>✓ Garantía de resultados o reembolso</li>
              </ul>
            </div>
          </div>
          
          <div className="results-showcase">
            <div className="results-content">
              <h3>Resultados Reales de Nuestros Clientes</h3>
              <p>Dashboard en vivo mostrando el crecimiento de citas y ROI</p>
            </div>
            <div className="results-visual">
              <img src="https://cdn.abacus.ai/images/0882a1ee-f105-4e67-ada9-4feb8ebbe057.png" alt="Dashboard de resultados" className="dashboard-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="precios">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Planes Adaptados a tu Negocio</h2>
            <p className="section-subtitle">Desde salones boutique hasta clínicas multi-servicio</p>
          </div>
          
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-header">
                <h3 className="pricing-title">Basic</h3>
                <div className="pricing-price">
                  <span className="price">500€</span>
                  <span className="period">/mes</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Campañas en Instagram y Facebook</li>
                <li>✓ IA básica para respuestas automáticas</li>
                <li>✓ Hasta 100 leads/mes</li>
                <li>✓ Reportes mensuales</li>
                <li>✓ Soporte por email</li>
              </ul>
              <div className="pricing-cta">
                <a href="#contacto" className="btn btn-outline">Empezar con Basic</a>
              </div>
            </div>

            <div className="pricing-card pricing-popular">
              <div className="pricing-badge">Más Popular</div>
              <div className="pricing-header">
                <h3 className="pricing-title">Growth</h3>
                <div className="pricing-price">
                  <span className="price">600€</span>
                  <span className="period">/mes</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Campañas en Instagram, Facebook y Google</li>
                <li>✓ IA avanzada + llamadas automáticas</li>
                <li>✓ Hasta 250 leads/mes</li>
                <li>✓ Dashboard en tiempo real</li>
                <li>✓ Soporte prioritario por WhatsApp</li>
                <li>✓ Optimización semanal</li>
              </ul>
              <div className="pricing-cta">
                <a href="#contacto" className="btn btn-primary">Elegir Growth</a>
              </div>
            </div>

            <div className="pricing-card">
              <div className="pricing-header">
                <h3 className="pricing-title">Premium</h3>
                <div className="pricing-price">
                  <span className="price">700€</span>
                  <span className="period">/mes</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Todo lo de Growth +</li>
                <li>✓ Campañas multicanal completas</li>
                <li>✓ IA personalizada para tu sector</li>
                <li>✓ Leads ilimitados</li>
                <li>✓ Account Manager dedicado</li>
                <li>✓ <strong>Garantía total o 1er mes gratis</strong></li>
              </ul>
              <div className="pricing-cta">
                <a href="#contacto" className="btn btn-outline">Quiero Premium</a>
              </div>
            </div>
          </div>
          
          <div className="guarantee-section" id="garantia">
            <div className="guarantee-content">
              <div className="guarantee-badge">
                <span className="guarantee-icon">🛡️</span>
                <span className="guarantee-text">Garantía Premium</span>
              </div>
              <h3>Si no entregamos los leads prometidos en tu primer mes, te devolvemos el 100% o trabajamos gratis hasta cumplir</h3>
              <p><small>*Aplica solo para plan Premium. Sujeto a condiciones de implementación correcta y colaboración del cliente.</small></p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="contact-section" id="contacto">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <div className="professional-image">
                <img src="https://cdn.abacus.ai/images/430b31b5-2f25-4487-9b85-027eee038ed0.png" alt="Profesional del sector estético" className="professional-img" />
              </div>
              <h2>¿Listo para Multiplicar tus Citas?</h2>
              <p>Cuéntanos sobre tu salón o clínica y te preparamos una propuesta personalizada en menos de 24h.</p>
              
              <div className="contact-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">⚡</span>
                  <span>Respuesta en menos de 24h</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🎯</span>
                  <span>Estrategia personalizada</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">📊</span>
                  <span>Análisis gratuito de tu competencia</span>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" id="contact-form">
                <div className="form-group">
                  <label htmlFor="nombre" className="form-label">Nombre completo *</label>
                  <input type="text" id="nombre" name="nombre" className="form-input" required />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="telefono" className="form-label">Teléfono *</label>
                    <input type="tel" id="telefono" name="telefono" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email *</label>
                    <input type="email" id="email" name="email" className="form-input" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="ciudad" className="form-label">Ciudad *</label>
                    <input type="text" id="ciudad" name="ciudad" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="servicio" className="form-label">Tipo de negocio *</label>
                    <select id="servicio" name="servicio" className="form-select" required>
                      <option value="">Selecciona una opción</option>
                      <option value="salon-belleza">Salón de belleza</option>
                      <option value="clinica-estetica">Clínica estética</option>
                      <option value="centro-bienestar">Centro de bienestar</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <div className="checkbox-wrapper">
                    <input type="checkbox" id="rgpd" name="rgpd" className="form-checkbox" required />
                    <label htmlFor="rgpd" className="checkbox-label">
                      Acepto la <a href="#" target="_blank">Política de Privacidad</a> y el tratamiento de mis datos personales para recibir información comercial de Auravia. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a info@auravia.es
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <div className="checkbox-wrapper">
                    <input type="checkbox" id="marketing" name="marketing" className="form-checkbox" />
                    <label htmlFor="marketing" className="checkbox-label">
                      Quiero recibir consejos de marketing y promociones exclusivas por email
                    </label>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-large btn-full">
                  Solicitar Propuesta Gratuita
                </button>
                
                <p className="form-note">Sin compromiso. Cancelable en cualquier momento.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src="https://cdn.abacus.ai/images/1411c682-d8fd-4049-8564-3eb7061cbc9b.png" alt="Auravia" className="footer-logo" />
              <p className="footer-description">Especialistas en captación de clientes para salones y clínicas estéticas mediante IA y campañas en redes sociales.</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4 className="footer-title">Servicios</h4>
                <ul className="footer-list">
                  <li><a href="#servicios">Campañas en Redes</a></li>
                  <li><a href="#servicios">IA Conversacional</a></li>
                  <li><a href="#servicios">Automatización</a></li>
                  <li><a href="#precios">Planes y Precios</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4 className="footer-title">Empresa</h4>
                <ul className="footer-list">
                  <li><a href="#garantia">Garantía</a></li>
                  <li><a href="#">Casos de Éxito</a></li>
                  <li><a href="#">Blog</a></li>
                  <li><a href="#contacto">Contacto</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4 className="footer-title">Legal</h4>
                <ul className="footer-list">
                  <li><a href="#">Aviso Legal</a></li>
                  <li><a href="#">Política de Privacidad</a></li>
                  <li><a href="#">Términos y Condiciones</a></li>
                  <li><a href="#">Política de Cookies</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4 className="footer-title">Contacto</h4>
                <div className="contact-details">
                  <p>📧 info@auravia.es</p>
                  <p>📱 +34 XXX XXX XXX</p>
                  <p>📍 Madrid, España</p>
                </div>
                <div className="social-links">
                  <a href="#" className="social-link">LinkedIn</a>
                  <a href="#" className="social-link">Instagram</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 Auravia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
