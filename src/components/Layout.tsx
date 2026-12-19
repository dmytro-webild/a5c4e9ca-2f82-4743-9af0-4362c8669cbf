import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="RBB Studios"
          navItems={[
            {
              name: "Servicios",
              href: "#services"
            },
            {
              name: "Ventajas",
              href: "#pricing"
            },
            {
              name: "Opiniones",
              href: "#testimonial"
            },
            {
              name: "Preguntas",
              href: "#faq"
            },
            {
              name: "Contacto",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Iniciar proyecto",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Ver servicios",
            href: "#services"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="RBB Studios"
          description="Diseño web profesional y estratégico para restaurantes y negocios locales. Escríbenos a rbbstudios123@gmail.com"
          subscribe={{
            placeholder: "hello@example.com",
            button: "Suscribirse"
          }}
          columns={[
            {
              title: "Servicios",
              links: [
                {
                  text: "Diseño Web Restaurantes",
                  href: "#services"
                },
                {
                  text: "Sitios para Negocios Locales",
                  href: "#services"
                },
                {
                  text: "Optimización de Conversión",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Estudio",
              links: [
                {
                  text: "Sobre Nosotros",
                  href: "#hero"
                },
                {
                  text: "Casos de Éxito",
                  href: "#testimonial"
                },
                {
                  text: "Contacto",
                  href: "#contact"
                },
                {
                  text: "rbbstudios123@gmail.com",
                  href: "mailto:rbbstudios123@gmail.com"
                }
              ]
            },
            {
              title: "Recursos",
              links: [
                {
                  text: "Integraciones",
                  href: "#integrations"
                },
                {
                  text: "Preguntas Frecuentes",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Política de Privacidad",
                  href: "#"
                },
                {
                  text: "Términos de Servicio",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Instagram",
              href: "https://www.instagram.com/rbbstudios123?evlk=NHB4b2N1MHlqYzho"
            },
            {
              text: "TikTok",
              href: "https://www.tiktok.com/@rbb.studios0?_r=1&_t=ZS-9CMgk8Wgpnj"
            }
          ]}
          copyright="© 2026 RBB Studios. Todos los derechos reservados."
          successText="¡Suscripción completada con éxito!"
          sendingText="Enviando..."
          errorText="Error al enviar. Por favor reintenta."
        />
      </footer>
    </div>
  );
}
