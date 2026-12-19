import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Expertos en Diseño Web"
          title="Impulsamos el éxito de tu negocio local"
          mutedTitle="y restaurante."
          description="Creamos soluciones digitales de alto impacto que transforman visitantes en clientes leales. Diseño moderno, limpio y enfocado en resultados."
          primaryButton={{
            text: "Empezar Proyecto",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Ver Servicios",
            href: "#services"
          }}
          variant="overview"
          dashboard={{
            appName: "RBB Studios",
            menuLabel: "Menú",
            navItems: [
              {
                label: "Panel",
                icon: "overview"
              },
              {
                label: "Proyectos",
                icon: "file"
              },
              {
                label: "Clientes",
                icon: "users"
              },
              {
                label: "Rendimiento",
                icon: "chart"
              }
            ],
            activeIndex: 0,
            generalLabel: "General",
            generalItems: [
              {
                label: "Ajustes",
                icon: "settings"
              },
              {
                label: "Soporte",
                icon: "help"
              }
            ],
            pageTitle: "Visión General",
            greeting: "Hola, Miguel",
            subline: "Resumen de rendimiento de tu restaurante.",
            stats: [
              {
                label: "Proyectos creados",
                value: "+150",
                delta: "+98%",
                points: [
                  5,
                  8,
                  12,
                  16,
                  20,
                  25,
                  30
                ]
              },
              {
                label: "Conversión media",
                value: "3x",
                delta: "+24%",
                points: [
                  3,
                  4,
                  6,
                  7,
                  9,
                  11,
                  14
                ]
              }
            ],
            chart: {
              title: "Visitas mensuales",
              legend: [
                "Actual",
                "Objetivo"
              ],
              bars: [
                {
                  label: "Ene",
                  value: 3200,
                  target: 4000
                },
                {
                  label: "Feb",
                  value: 4500,
                  target: 5000
                },
                {
                  label: "Mar",
                  value: 6100,
                  target: 6500
                },
                {
                  label: "Abr",
                  value: 7800,
                  target: 8000
                },
                {
                  label: "May",
                  value: 9200,
                  target: 9500
                },
                {
                  label: "Jun",
                  value: 11500,
                  target: 11000
                }
              ]
            },
            table: {
              title: "Sitios recientes",
              columns: [
                "Proyecto",
                "Estado"
              ],
              rows: [
                {
                  title: "Bistró La Escena",
                  meta: "Restaurante",
                  value: "Publicado"
                },
                {
                  title: "Café Aromas",
                  meta: "Cafetería",
                  value: "En proceso"
                },
                {
                  title: "Sabor Urbano",
                  meta: "Gastronomía",
                  value: "Publicado"
                }
              ]
            },
            promo: {
              title: "Diseño en marcha",
              text: "Tu web lista para atraer clientes.",
              progress: 0.9,
              button: {
                text: "Ver Servicios",
                href: "#services"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Nuestros Servicios"
          variant="status"
          title="Lo que hacemos por tu empresa."
          mutedTitle="por tu empresa."
          description="Servicios integrales para asegurar el crecimiento digital de tu negocio y destacar en el sector local."
          items={[
            {
              title: "Desarrollo Web",
              heading: "Sitios modernos y de alta conversión.",
              description: "Sitios web profesionales, modernos y adaptables a cualquier dispositivo para restaurantes y negocios locales.",
              points: [
                "Diseño totalmente adaptable",
                "Estructura de alta conversión",
                "Velocidad de carga optimizada"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/diverse-team-tech-enginners-talking-about-programming-it-development-agency-african-american-programmer-compiling-app-language-with-software-developer-innovating-online-server-algorithms_482257-64438.jpg",
              imageAlt: "Diverse team of tech enginners talking about programming in it development agency. African american programmer compiling app language with software developer, innovating online server algorithms.",
              panel: {
                variant: "status",
                icon: "file",
                title: "Proyectos Web",
                meta: "En progreso",
                rows: [
                  {
                    name: "Bistro Central",
                    status: "Lanzado",
                    tone: "done"
                  },
                  {
                    name: "La Trattoria",
                    status: "En diseño",
                    tone: "pending"
                  },
                  {
                    name: "Café Gourmet",
                    status: "Revisión",
                    tone: "alert"
                  }
                ],
                note: "Sitio web listo para lanzamiento oficial con optimización móvil.",
                action: "Ver proyecto"
              }
            },
            {
              title: "SEO Local",
              heading: "Aparece donde tus clientes te buscan.",
              description: "Aparece donde tus clientes te buscan: Google y Mapas para atraer más comensales a tu negocio.",
              points: [
                "Posicionamiento en Google Maps",
                "Optimización de ficha local",
                "Aumento de búsquedas locales"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-looking-her-partner-sitting-chair-caf_23-2147876647.jpg",
              imageAlt: "Businesswoman looking at her partner sitting on chair in caf�",
              panel: {
                variant: "metrics",
                icon: "chart",
                title: "Búsquedas",
                meta: "Este mes",
                stats: [
                  {
                    label: "Visitas locales",
                    value: "+150",
                    delta: "+45%"
                  },
                  {
                    label: "Conversión",
                    value: "98%",
                    delta: "Excelente"
                  }
                ],
                chart: [
                  40,
                  55,
                  70,
                  85,
                  90,
                  110,
                  150
                ],
                chartType: "bars",
                action: "Ver reporte"
              }
            },
            {
              title: "Mantenimiento",
              heading: "Tu presencia digital siempre al día.",
              description: "Nos aseguramos de que tu presencia digital esté siempre al día con soporte rápido y monitoreo continuo.",
              points: [
                "Disponibilidad 24/7 garantizada",
                "Actualizaciones de seguridad",
                "Soporte técnico prioritario"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-with-tablet_23-2148479532.jpg",
              imageAlt: "Close-up man with tablet",
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Soporte activo",
                meta: "24/7",
                steps: [
                  {
                    name: "Respaldo diario",
                    time: "02:00",
                    done: true
                  },
                  {
                    name: "Seguridad verificada",
                    time: "08:00",
                    done: true
                  },
                  {
                    name: "Actualización de menú",
                    time: "12:00",
                    done: true
                  },
                  {
                    name: "Monitoreo continuo",
                    time: "24/7"
                  }
                ],
                action: "Solicitar cambio"
              }
            }
          ]}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="Conexiones web"
          title="Conecta tu web con las herramientas"
          mutedTitle="que tu negocio necesita."
          description="Integramos tu sitio web con las mejores plataformas de mapas, redes sociales, pedidos y reservas para centralizar la atención de tu restaurante."
          button={{
            text: "Iniciar mi proyecto",
            href: "#contact"
          }}
          items={[
            {
              name: "Google Maps",
              category: "Ubicación",
              icon: "globe"
            },
            {
              name: "WhatsApp Directo",
              category: "Atención al cliente",
              icon: "chat"
            },
            {
              name: "Instagram Feed",
              category: "Redes sociales",
              icon: "users"
            },
            {
              name: "Menú Digital QR",
              category: "Carta interactiva",
              icon: "receipt"
            },
            {
              name: "Tripadvisor",
              category: "Reputación online",
              icon: "globe"
            },
            {
              name: "Google Business",
              category: "Posicionamiento",
              icon: "globe"
            },
            {
              name: "Email Marketing",
              category: "Boletines",
              icon: "mail"
            },
            {
              name: "Google Analytics",
              category: "Métricas y datos",
              icon: "chart"
            },
            {
              name: "Reservas Web",
              category: "Integración simple",
              icon: "calendar"
            },
            {
              name: "Enlaces Delivery",
              category: "Pedidos en línea",
              icon: "cart"
            },
            {
              name: "Facebook Local",
              category: "Comunidad",
              icon: "users"
            },
            {
              name: "Base de Clientes",
              category: "Fidelización",
              icon: "database"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Por qué elegirnos"
          title="Ventajas competitivas para tu marca."
          mutedTitle="para tu marca."
          description="Descubre cómo nuestra experiencia en diseño web y estrategia digital transforma tu negocio."
          items={[
            {
              name: "Presencia Local",
              price: "Cotizar",
              description: "UI/UX a medida para negocios locales.",
              features: [
                "UI/UX a medida",
                "SEO optimizado local",
                "Integración redes sociales",
                "Soporte prioritario 24/7"
              ],
              button: {
                text: "Iniciar proyecto",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/man-having-iced-coffee-break-while-using-laptop_23-2149567261.jpg",
              imageAlt: "Man having an iced coffee break while using laptop"
            },
            {
              name: "Restaurantes",
              price: "Cotizar",
              description: "Sitios web de alta conversión gastronómica.",
              features: [
                "Diseño gastronómico enfocado",
                "Analytics avanzado de visitas",
                "Integración con redes sociales",
                "Optimización para móviles"
              ],
              button: {
                text: "Iniciar proyecto",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-woman-ordering-sushi_23-2149870728.jpg",
              imageAlt: "High angle woman ordering sushi"
            },
            {
              name: "Escalabilidad",
              price: "Cotizar",
              description: "Soluciones avanzadas para marcas en crecimiento.",
              features: [
                "Seguridad robusta",
                "Velocidad de carga 3x",
                "Soporte prioritario continuo",
                "Estructura SEO avanzada"
              ],
              button: {
                text: "Iniciar proyecto",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-laptop-planning-strategy-working-concept_53876-23016.jpg",
              imageAlt: "Businessman Laptop Planning Strategy Working Concept"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Testimonios"
          title="Lo que dicen nuestros clientes."
          mutedTitle="nuestros clientes."
          description="Historias de éxito compartidas por nuestros socios de negocio."
          items={[
            {
              quote: "RBB Studios transformó nuestra presencia digital por completo.",
              name: "Carmen Martínez",
              role: "Dueña de Restaurante",
              metric: "+150% reservas",
              imageSrc: "https://img.b2bpic.net/free-photo/waitress-holding-cake_23-2147821279.jpg",
              imageAlt: "Waitress holding cake"
            },
            {
              quote: "Profesionalismo y resultados rápidos. Totalmente recomendados.",
              name: "Diego Sánchez",
              role: "Emprendedor Local",
              metric: "3x clientes",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-business-leader-crossing-arms-chest_1262-3509.jpg",
              imageAlt: "Confident business leader crossing arms on chest"
            },
            {
              quote: "Entendieron nuestras necesidades desde el día uno.",
              name: "Andrea Romero",
              role: "Directora de Marketing",
              metric: "98% satisfacción",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-working-3d-model_23-2149371902.jpg",
              imageAlt: "Designer working on 3d model"
            },
            {
              quote: "Nuestras ventas online aumentaron significativamente.",
              name: "Pablo Ruiz",
              role: "Dueño de Cafetería",
              metric: "+80% ventas",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-african-barista-standing-with-crossed-arms-counter-trendy-coffee-shop_613910-21100.jpg",
              imageAlt: "Portrait of a handsome African barista standing with crossed arms at the counter of a trendy coffee shop."
            },
            {
              quote: "Una inversión que realmente valió la pena para mi negocio.",
              name: "Lucía Torres",
              role: "Gerente Comercial",
              metric: "100% retorno",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-businesswoman-manager-talking-coworker-office-sitting-with-laptop_1258-194648.jpg",
              imageAlt: "Portrait of businesswoman manager talking to a coworker in an office sitting with laptop and"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="FAQ"
          title="Resuelve tus dudas"
          mutedTitle="antes de empezar."
          description="Dudas comunes sobre nuestros servicios y procesos."
          items={[
            {
              question: "¿Cuánto tiempo toma el desarrollo web?",
              answer: "Depende de la complejidad, pero generalmente entre 2 a 6 semanas."
            },
            {
              question: "¿Incluyen optimización para Google?",
              answer: "Sí, optimizamos cada proyecto para buscadores locales."
            },
            {
              question: "¿Puedo administrar mi sitio web después?",
              answer: "Sí, entregamos sitios fáciles de gestionar para tu negocio."
            },
            {
              question: "¿Qué necesito entregar para comenzar?",
              answer: "Solo necesitamos la información básica de tu negocio, tu menú o catálogo de servicios y fotos de tus instalaciones o productos."
            },
            {
              question: "¿El sitio web está optimizado para móviles?",
              answer: "Sí, todos los sitios diseñados por RBB Studios son responsivos y están optimizados para smartphones, tablets y ordenadores."
            },
            {
              question: "¿Ofrecen soporte técnico continuo?",
              answer: "Sí, ofrecemos planes de soporte y atención 24/7 para mantener tu web actualizada y funcionando correctamente."
            }
          ]}
          contactCard={{
            title: "¿Tienes más preguntas?",
            description: "Escríbenos directamente a rbbstudios123@gmail.com y te responderemos en el menor tiempo posible.",
            button: {
              text: "Enviar email",
              href: "mailto:rbbstudios123@gmail.com"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/faceless-person-writing-notebook-near-stationery-laptop-table_23-2148128433.jpg",
            imageAlt: "Faceless person writing in notebook near stationery and laptop on table"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Contacto"
          title="Diseñemos tu nuevo sitio web."
          mutedTitle="sitio web."
          contactEmail="rbbstudios123@gmail.com"
          nameLabel="Nombre"
          emailLabel="Email corporativo"
          companyLabel="Tu restaurante"
          messageLabel="Mensaje"
          submitText="Enviar mensaje"
          variant="status"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-business-man-stnading-pffice-holding-tablet_1303-25402.jpg",
              imageAlt: "Handsome business man stnading in pffice and holding tablet",
              initials: "MG"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-curly-black-woman-smiling-camera-home_197531-33133.jpg",
              imageAlt: "Portrait curly black woman smiling at camera at home",
              initials: "LT"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-smiling-hipster-model-sexy-unshaven-man-dressed-black-summer-tshirt-jeans-clothes-fashion-male-posing-near-white-brick-wall-studio-sunny-day-isolated_158538-26910.jpg",
              imageAlt: "Handsome smiling hipster model Sexy unshaven man dressed in black summer tshirt and jeans clothes Fashion male posing near white brick wall in studio at sunny day Isolated",
              initials: "PR"
            }
          ]}
          note="Respuesta en menos de 2h"
          successText="Mensaje enviado correctamente"
          sendingText="Enviando..."
          errorText="Error al enviar, reintenta"
          placeholders={{
            name: "Tu nombre completo",
            company: "Tu restaurante o empresa",
            message: "Cuéntanos sobre tu negocio"
          }}
        />
      </div>
    </>
  );
}
