// Page Templates
const pageTemplates = {
    inicio: `
        <section class="hero">
            <div class="hero-overlay"></div>
            <div class="container hero-content fade-in">
                <h1>Creamos experiencias que se viven, se sienten y se recuerdan</h1>
                <p>En Eventos Mágicos Kamila somos un emprendimiento familiar dedicado al diseño, decoración de
                    ambientes y alquiler de inmuebles para celebraciones sociales y corporativas. Nuestro compromiso es
                    convertir cada idea en una experiencia mágica, cuidando cada detalle con amor y profesionalismo.</p>
                <a href="#" data-page="servicios" class="btn btn-primary nav-link">Ver nuestros servicios</a>
            </div>
        </section>

        <section class="section testimonials">
            <div class="container">
                <h2 class="section-title fade-in">Testimonios</h2>
                <div class="testimonials-grid">
                    <div class="testimonial-card fade-in">
                        <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
                        <p class="quote-text">"Gracias a Eventos Mágicos Kamila, mi boda fue exactamente como la soñé."</p>
                        <p class="quote-author">— Andrea R.</p>
                    </div>
                    <div class="testimonial-card fade-in delay-1">
                        <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
                        <p class="quote-text">"Excelente organización, decoración hermosa y atención impecable."</p>
                        <p class="quote-author">— Empresa Soluciones Norte</p>
                    </div>
                </div>
            </div>
        </section>
    `,

    'quienes-somos': `
        <section class="section page-header">
            <div class="container">
                <h1 class="page-title fade-in">¿Quiénes Somos?</h1>
                <p class="page-subtitle fade-in">Conoce nuestra historia, misión y valores</p>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="about-text fade-in">
                    <p>Eventos Mágicos Kamila nace con la ilusión de transformar momentos especiales en experiencias
                        inolvidables. Nos destacamos por nuestra creatividad, elegancia, organización y compromiso con
                        cada cliente.</p>
                    <br>
                    <p>Ofrecemos soluciones personalizadas adaptadas a cada necesidad, garantizando calidad en cada
                        servicio y aportando al desarrollo social y económico de nuestra región.</p>
                </div>

                <h2 class="section-title fade-in" style="margin-top: 60px;">¿A Quién Va Dirigido?</h2>
                <div class="target-grid">
                    <div class="target-card fade-in delay-1">
                        <h3>💗 Familias y parejas</h3>
                        <p>Que desean que sus celebraciones como cumpleaños, matrimonios y bautizos se conviertan en
                            recuerdos inolvidables.</p>
                    </div>
                    <div class="target-card fade-in delay-2">
                        <h3>🎉 Grupos de amigos</h3>
                        <p>Que buscan espacios decorados con estilo para hacer de cada encuentro algo único.</p>
                    </div>
                    <div class="target-card fade-in delay-3">
                        <h3>🏢 Empresas y organizaciones</h3>
                        <p>Que requieren soluciones profesionales para reuniones, aniversarios y eventos corporativos.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="mvv-grid">
                    <div class="mvv-card fade-in">
                        <h3>🎯 Misión</h3>
                        <p>En Eventos Mágicos Kamila somos una empresa dedicada a la creación de experiencias memorables
                            a través del diseño, decoración y alquiler de mobiliario para todo tipo de eventos sociales
                            y corporativos. Nos comprometemos a superar las expectativas de nuestros clientes con
                            creatividad, atención al detalle y un servicio totalmente personalizado.</p>
                    </div>
                    <div class="mvv-card fade-in delay-1">
                        <h3>🌟 Visión</h3>
                        <p>Ser la empresa líder en diseño, decoración y alquiler de mobiliario para eventos, reconocida
                            por nuestra innovación, calidad de servicio y capacidad para transformar sueños en
                            realidades mágicas para el año 2028.</p>
                    </div>
                    <div class="mvv-card fade-in delay-2">
                        <h3>💖 Valores</h3>
                        <ul class="values-list">
                            <li>Creatividad</li>
                            <li>Compromiso</li>
                            <li>Excelencia en el servicio</li>
                            <li>Transparencia</li>
                            <li>Pasión</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    `,

    servicios: `
        <section class="section page-header">
            <div class="container">
                <h1 class="page-title fade-in">Nuestros Servicios</h1>
                <p class="page-subtitle fade-in">Soluciones completas para hacer de tu evento algo inolvidable</p>
            </div>
        </section>

        <section class="section services">
            <div class="container">
                <div class="services-grid">
                    <div class="service-card fade-in delay-1">
                        <div class="icon-box">
                            <i class="fas fa-ring"></i>
                        </div>
                        <h3>Eventos Sociales</h3>
                        <ul class="service-list">
                            <li><i class="fas fa-heart"></i> Bodas</li>
                            <li><i class="fas fa-birthday-cake"></i> Cumpleaños</li>
                            <li><i class="fas fa-baby"></i> Bautizos</li>
                            <li><i class="fas fa-glass-cheers"></i> Aniversarios</li>
                        </ul>
                        <p style="margin-top: 15px;">Decoración temática, ambientación completa y acompañamiento total.</p>
                    </div>

                    <div class="service-card fade-in delay-2">
                        <div class="icon-box">
                            <i class="fas fa-building"></i>
                        </div>
                        <h3>Eventos Corporativos</h3>
                        <ul class="service-list">
                            <li><i class="fas fa-handshake"></i> Reuniones empresariales</li>
                            <li><i class="fas fa-rocket"></i> Lanzamientos de marca</li>
                            <li><i class="fas fa-award"></i> Aniversarios empresariales</li>
                        </ul>
                        <p style="margin-top: 15px;">Organización profesional, elegancia y proyección de marca.</p>
                    </div>

                    <div class="service-card fade-in delay-3">
                        <div class="icon-box">
                            <i class="fas fa-chair"></i>
                        </div>
                        <h3>Alquiler de Espacios y Mobiliario</h3>
                        <ul class="service-list">
                            <li><i class="fas fa-home"></i> Salones</li>
                            <li><i class="fas fa-chair"></i> Sillas, mesas</li>
                            <li><i class="fas fa-couch"></i> Decoración y escenografía</li>
                        </ul>
                    </div>
                </div>

                <div class="service-details fade-in" style="margin-top: 60px;">
                    <h2 class="section-title">¿Qué incluyen nuestros servicios?</h2>
                    <div class="details-grid">
                        <div class="detail-item">
                            <i class="fas fa-check-circle"></i>
                            <p>Asesoría personalizada desde el primer contacto</p>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-check-circle"></i>
                            <p>Diseño y decoración acorde a tu estilo</p>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-check-circle"></i>
                            <p>Montaje y desmontaje profesional</p>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-check-circle"></i>
                            <p>Mobiliario de alta calidad</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,

    proceso: `
        <section class="section page-header">
            <div class="container">
                <h1 class="page-title fade-in">Nuestro Proceso de Trabajo</h1>
                <p class="page-subtitle fade-in">Así transformamos tus ideas en realidad</p>
            </div>
        </section>

        <section class="section how-it-works">
            <div class="container">
                <div class="steps-container">
                    <div class="step fade-in delay-1">
                        <div class="step-number">1️⃣</div>
                        <h3>Planificación</h3>
                        <p>Escuchamos tu idea, analizamos tu necesidad y diseñamos el concepto ideal.</p>
                        <ul class="process-details">
                            <li>Reunión inicial</li>
                            <li>Análisis de necesidades</li>
                            <li>Propuesta personalizada</li>
                            <li>Presupuesto detallado</li>
                        </ul>
                    </div>
                    <div class="step-connector fade-in delay-2"></div>
                    <div class="step fade-in delay-2">
                        <div class="step-number">2️⃣</div>
                        <h3>Producción</h3>
                        <p>Coordinamos decoración, logística, mobiliario y ambientación.</p>
                        <ul class="process-details">
                            <li>Selección de materiales</li>
                            <li>Coordinación de proveedores</li>
                            <li>Preparación de elementos</li>
                            <li>Confirmación de detalles</li>
                        </ul>
                    </div>
                    <div class="step-connector fade-in delay-3"></div>
                    <div class="step fade-in delay-3">
                        <div class="step-number">3️⃣</div>
                        <h3>Ejecución</h3>
                        <p>Hacemos realidad tu evento con puntualidad, amor por los detalles y excelencia.</p>
                        <ul class="process-details">
                            <li>Montaje profesional</li>
                            <li>Supervisión durante el evento</li>
                            <li>Atención a imprevistos</li>
                            <li>Desmontaje y limpieza</li>
                        </ul>
                    </div>
                </div>

                <div class="cta-section fade-in" style="margin-top: 80px; text-align: center;">
                    <h2>¿Listo para comenzar?</h2>
                    <p style="margin: 20px 0;">Contáctanos y hagamos realidad tu evento soñado</p>
                    <a href="#" data-page="contacto" class="btn btn-primary nav-link">Contactar ahora</a>
                </div>
            </div>
        </section>
    `,

    contacto: `
        <section class="section page-header">
            <div class="container">
                <h1 class="page-title fade-in">Contáctanos</h1>
                <p class="page-subtitle fade-in">Estamos listos para hacer mágico tu evento</p>
            </div>
        </section>

        <section class="section contact">
            <div class="container">
                <div class="contact-wrapper fade-in">
                    <div class="contact-info">
                        <h2>Hagamos mágico tu evento</h2>
                        <p>Déjanos tus datos y nos pondremos en contacto contigo lo antes posible.</p>
                        <div class="info-item">
                            <i class="fas fa-envelope"></i>
                            <span>contacto@eventosmagicoskamila.com</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-phone"></i>
                            <span>+57 312 370 5366</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Colombia</span>
                        </div>
                        <div class="social-contact">
                            <h3 style="margin-top: 30px; margin-bottom: 15px;">Síguenos en redes</h3>
                            <div class="social-links">
                                <a href="#"><i class="fab fa-facebook-f"></i></a>
                                <a href="#"><i class="fab fa-instagram"></i></a>
                                <a href="#"><i class="fab fa-whatsapp"></i></a>
                            </div>
                        </div>
                    </div>
                    <form class="contact-form" action="https://formspree.io/f/mblvwnwk" method="POST">
                        <div class="form-group">
                            <label for="name">Nombre</label>
                            <input type="text" id="name" name="name" required placeholder="Tu nombre">
                        </div>
                        <div class="form-group">
                            <label for="email">Correo</label>
                            <input type="email" id="email" name="email" required placeholder="tucorreo@ejemplo.com">
                        </div>
                        <div class="form-group">
                            <label for="phone">Teléfono</label>
                            <input type="tel" id="phone" name="phone" placeholder="+57 300 000 0000">
                        </div>
                        <div class="form-group">
                            <label for="event-type">Tipo de evento</label>
                            <select id="event-type" name="event-type" class="form-select">
                                <option value="">Selecciona una opción</option>
                                <option value="boda">Boda</option>
                                <option value="cumpleanos">Cumpleaños</option>
                                <option value="bautizo">Bautizo</option>
                                <option value="corporativo">Evento Corporativo</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="message">Mensaje</label>
                            <textarea id="message" name="message" rows="4" required
                                placeholder="Cuéntanos sobre tu evento..."></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block">Enviar mensaje 💗</button>
                    </form>
                </div>
            </div>
        </section>
    `
};

// Page Navigation System
let currentPage = 'inicio';

function loadPage(pageName) {
    const pageContent = document.getElementById('page-content');
    
    // Add fade out effect
    pageContent.style.opacity = '0';
    
    setTimeout(() => {
        // Load new content
        pageContent.innerHTML = pageTemplates[pageName] || pageTemplates.inicio;
        currentPage = pageName;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Fade in new content
        setTimeout(() => {
            pageContent.style.opacity = '1';
            initAnimations();
        }, 50);
        
        // Update active nav link
        updateActiveNav(pageName);
    }, 300);
}

function updateActiveNav(pageName) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
}

function initAnimations() {
    // Minimal animations - just show all elements immediately
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.classList.add('visible');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Splash Screen Logic
    const splashScreen = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('enter-btn');
    const mainContent = document.getElementById('main-content');

    enterBtn.addEventListener('click', () => {
        splashScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        
        setTimeout(() => {
            splashScreen.style.display = 'none';
            loadPage('inicio');
        }, 800);
    });

    // Navigation Click Handler
    document.addEventListener('click', (e) => {
        const navLink = e.target.closest('.nav-link');
        if (navLink) {
            e.preventDefault();
            const page = navLink.getAttribute('data-page');
            if (page && pageTemplates[page]) {
                loadPage(page);
            }
        }
    });

    // Navbar Background Change on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });
});
