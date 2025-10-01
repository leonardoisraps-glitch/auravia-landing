
// Auravia Landing Page JavaScript
class AuraviaLanding {
    constructor() {
        this.initializeEventListeners();
        this.initializeAnimations();
        this.initializeNavigation();
        this.initializeForm();
    }

    // Inicialización de event listeners
    initializeEventListeners() {
        // Navegación mobile
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('active');
                navToggle?.classList.remove('active');
            });
        });

        // Scroll suave para todos los enlaces internos
        const internalLinks = document.querySelectorAll('a[href^="#"]');
        internalLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const offsetTop = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Cambio de header en scroll
        window.addEventListener('scroll', this.handleHeaderScroll.bind(this));
        
        // Tracking de eventos
        this.initializeTracking();
    }

    // Manejo del scroll del header
    handleHeaderScroll() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.classList.remove('scrolled');
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
        }
    }

    // Inicialización de animaciones
    initializeAnimations() {
        // Intersection Observer para animaciones al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos para animar
        const animatedElements = document.querySelectorAll(
            '.value-item, .pricing-card, .contact-info, .contact-form-wrapper'
        );
        animatedElements.forEach(el => observer.observe(el));
    }

    // Inicialización de la navegación
    initializeNavigation() {
        // Destacar sección activa en navegación
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }

    // Inicialización del formulario
    initializeForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        // Validación en tiempo real
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });

        // Envío del formulario
        form.addEventListener('submit', this.handleFormSubmit.bind(this));

        // Formateo automático del teléfono
        const phoneInput = document.getElementById('telefono');
        if (phoneInput) {
            phoneInput.addEventListener('input', this.formatPhoneNumber.bind(this));
        }
    }

    // Validación individual de campos
    validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Limpiar errores previos
        this.clearFieldError(field);

        // Validaciones específicas
        switch (fieldName) {
            case 'nombre':
                if (fieldValue.length < 2) {
                    isValid = false;
                    errorMessage = 'El nombre debe tener al menos 2 caracteres';
                }
                break;

            case 'telefono':
                const phoneRegex = /^(\+34|0034|34)?[6789]\d{8}$/;
                if (!phoneRegex.test(fieldValue.replace(/\s/g, ''))) {
                    isValid = false;
                    errorMessage = 'Introduce un teléfono español válido';
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(fieldValue)) {
                    isValid = false;
                    errorMessage = 'Introduce un email válido';
                }
                break;

            case 'ciudad':
                if (fieldValue.length < 2) {
                    isValid = false;
                    errorMessage = 'Introduce una ciudad válida';
                }
                break;

            case 'servicio':
                if (!fieldValue) {
                    isValid = false;
                    errorMessage = 'Selecciona el tipo de negocio';
                }
                break;
        }

        // Mostrar error si existe
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    // Mostrar error en campo
    showFieldError(field, message) {
        const fieldGroup = field.closest('.form-group');
        if (!fieldGroup) return;

        // Crear elemento de error si no existe
        let errorElement = fieldGroup.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.style.cssText = `
                color: #ef4444;
                font-size: 0.875rem;
                margin-top: 0.25rem;
                display: block;
            `;
            fieldGroup.appendChild(errorElement);
        }

        errorElement.textContent = message;
        field.style.borderColor = '#ef4444';
    }

    // Limpiar error de campo
    clearFieldError(field) {
        const fieldGroup = field.closest('.form-group');
        if (!fieldGroup) return;

        const errorElement = fieldGroup.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
        field.style.borderColor = '';
    }

    // Formateo automático de número de teléfono
    formatPhoneNumber(event) {
        let value = event.target.value.replace(/\D/g, '');
        
        // Agregar +34 si no está presente y el número empieza con 6, 7, 8 o 9
        if (value.length > 0 && /^[6789]/.test(value) && !value.startsWith('34')) {
            value = '34' + value;
        }

        // Formatear con espacios
        if (value.startsWith('34')) {
            value = value.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, '+$1 $2 $3 $4');
        }

        event.target.value = value;
    }

    // Manejo del envío del formulario
    async handleFormSubmit(event) {
        event.preventDefault();
        
        const form = event.target;
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Validar todos los campos
        let isFormValid = true;
        const requiredFields = form.querySelectorAll('input[required], select[required]');
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        // Validar checkbox RGPD
        const rgpdCheckbox = document.getElementById('rgpd');
        if (rgpdCheckbox && !rgpdCheckbox.checked) {
            isFormValid = false;
            this.showFormMessage('Debes aceptar la política de privacidad', 'error');
            return;
        }

        if (!isFormValid) {
            this.showFormMessage('Por favor, corrige los errores del formulario', 'error');
            return;
        }

        // Estado de carga
        this.setFormLoading(true, submitBtn);

        try {
            // Simular envío (aquí irían las llamadas reales a webhook/API)
            await this.submitFormData(formData);
            
            // Éxito
            this.showFormMessage('¡Gracias! Hemos recibido tu solicitud. Te contactaremos en menos de 24h.', 'success');
            form.reset();
            
            // Tracking de conversión
            this.trackConversion(formData);
            
        } catch (error) {
            console.error('Error al enviar formulario:', error);
            this.showFormMessage('Ha ocurrido un error. Por favor, inténtalo de nuevo o contáctanos directamente.', 'error');
        } finally {
            this.setFormLoading(false, submitBtn);
        }
    }

    // Envío de datos del formulario
    async submitFormData(formData) {
        // Simular tiempo de envío
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Aquí se haría la llamada real a webhook/API
        /*
        const response = await fetch('/webhook/contact', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Error en el envío');
        }
        
        return await response.json();
        */
        
        // Por ahora, simular éxito
        return { success: true };
    }

    // Mostrar mensaje en el formulario
    showFormMessage(message, type) {
        const form = document.getElementById('contact-form');
        let messageElement = form.querySelector('.form-message');
        
        if (!messageElement) {
            messageElement = document.createElement('div');
            messageElement.className = 'form-message';
            form.insertBefore(messageElement, form.firstChild);
        }

        messageElement.className = `form-message form-${type}`;
        messageElement.textContent = message;
        messageElement.style.display = 'block';

        // Auto-ocultar después de 5 segundos
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);

        // Scroll al mensaje
        messageElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Estado de carga del formulario
    setFormLoading(isLoading, submitBtn) {
        const form = document.getElementById('contact-form');
        
        if (isLoading) {
            form.classList.add('form-loading');
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
        } else {
            form.classList.remove('form-loading');
            submitBtn.textContent = 'Solicitar Propuesta Gratuita';
            submitBtn.disabled = false;
        }
    }

    // Inicialización de tracking
    initializeTracking() {
        // Tracking de clicks en CTAs
        const ctaButtons = document.querySelectorAll('.btn-primary, .btn-outline');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const buttonText = btn.textContent.trim();
                const buttonLocation = this.getButtonLocation(btn);
                
                this.trackEvent('CTA_Click', {
                    button_text: buttonText,
                    button_location: buttonLocation,
                    page_section: this.getCurrentSection(btn)
                });
            });
        });

        // Tracking de scroll depth
        this.initializeScrollTracking();
        
        // Tracking de tiempo en página
        this.trackTimeOnPage();
    }

    // Obtener ubicación del botón
    getButtonLocation(button) {
        const section = button.closest('section');
        return section?.id || 'unknown';
    }

    // Obtener sección actual
    getCurrentSection(element) {
        const section = element.closest('section');
        return section?.id || 'unknown';
    }

    // Tracking de scroll depth
    initializeScrollTracking() {
        let maxScroll = 0;
        const milestones = [25, 50, 75, 100];
        const reached = new Set();

        window.addEventListener('scroll', () => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );
            
            maxScroll = Math.max(maxScroll, scrollPercent);
            
            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !reached.has(milestone)) {
                    reached.add(milestone);
                    this.trackEvent('Scroll_Depth', {
                        percentage: milestone
                    });
                }
            });
        });
    }

    // Tracking de tiempo en página
    trackTimeOnPage() {
        const startTime = Date.now();
        
        // Tracking cada 30 segundos
        const intervals = [30, 60, 120, 300]; // 30s, 1m, 2m, 5m
        const tracked = new Set();

        setInterval(() => {
            const timeSpent = Math.floor((Date.now() - startTime) / 1000);
            
            intervals.forEach(interval => {
                if (timeSpent >= interval && !tracked.has(interval)) {
                    tracked.add(interval);
                    this.trackEvent('Time_On_Page', {
                        seconds: interval
                    });
                }
            });
        }, 5000); // Check every 5 seconds
        
        // Tracking al salir de la página
        window.addEventListener('beforeunload', () => {
            const totalTime = Math.floor((Date.now() - startTime) / 1000);
            this.trackEvent('Page_Exit', {
                total_time_seconds: totalTime
            });
        });
    }

    // Tracking de conversión
    trackConversion(formData) {
        const leadData = {
            nombre: formData.get('nombre'),
            email: formData.get('email'),
            telefono: formData.get('telefono'),
            ciudad: formData.get('ciudad'),
            servicio: formData.get('servicio'),
            timestamp: new Date().toISOString()
        };

        this.trackEvent('Lead_Generated', leadData);

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead', {
                content_name: 'Contact Form',
                content_category: 'Lead Generation'
            });
        }

        // Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'generate_lead', {
                currency: 'EUR',
                value: 600 // Valor promedio del lead
            });
        }
    }

    // Función general de tracking
    trackEvent(eventName, eventData = {}) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, eventData);
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('trackCustom', eventName, eventData);
        }

        // Google Tag Manager
        if (typeof dataLayer !== 'undefined') {
            dataLayer.push({
                event: eventName,
                eventData: eventData
            });
        }

        // Console log para debugging
        console.log('Event Tracked:', eventName, eventData);
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new AuraviaLanding();
});

// Funciones utilitarias globales
window.AuraviaUtils = {
    // Función para abrir WhatsApp con mensaje predefinido
    openWhatsApp: (phone = '+34XXXXXXXXX', message = '') => {
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
    },

    // Función para compartir via Web Share API
    shareWebsite: async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Auravia - Más Citas para tu Salón o Clínica Estética',
                    text: 'Genera más citas automáticamente con IA conversacional y campañas en redes sociales',
                    url: window.location.href
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            // Fallback para navegadores sin soporte
            navigator.clipboard.writeText(window.location.href);
            alert('URL copiada al portapapeles');
        }
    },

    // Función para descargar recursos (ej: caso de estudio PDF)
    downloadResource: (url, filename) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
