# Calculadora de Notas - Grado en Ingeniería Informática (ULPGC)

![GitHub stars](https://img.shields.io/github/stars/Cocodrulo/grade-calculator-eii?style=for-the-badge&logo=github&color=yellow)
![GitHub forks](https://img.shields.io/github/forks/Cocodrulo/grade-calculator-eii?style=for-the-badge&logo=github&color=orange)
![GitHub issues](https://img.shields.io/github/issues/Cocodrulo/grade-calculator-eii?style=for-the-badge&logo=github&color=red)
![GitHub pull requests](https://img.shields.io/github/issues-pr/Cocodrulo/grade-calculator-eii?style=for-the-badge&logo=github&color=green)
![GitHub contributors](https://img.shields.io/github/contributors/Cocodrulo/grade-calculator-eii?style=for-the-badge&logo=github&color=blue)

Proyecto open-source diseñado para ayudar a los estudiantes del Grado en Ingeniería Informática de la ULPGC (Universidad de Las Palmas de Gran Canaria) a calcular sus notas, gestionar sus asignaturas y entender mejor el sistema de evaluación.

## 🚀 Características

- **Calculadora de Notas:** Interfaz intuitiva para calcular la nota final de cada asignatura, teniendo en cuenta pesos y porcentajes.
- **Información de Asignaturas:** Detalles completos sobre créditos, semestre, curso y guía docente de cada asignatura.
- **Filtrado y Búsqueda:** Potente buscador y filtros por curso, semestre y categoría (etiquetas) para encontrar asignaturas rápidamente.
- **Redirecciones Inteligentes:** Sistema de rutas amigable y redirecciones automáticas (ej: `/year/semester` -> Filtros automáticos).
- **Diseño Moderno:** Interfaz limpia y responsive construida con Tailwind CSS y Astro.
- **Modo Oscuro/Claro:** (Próximamente/Integrado con el sistema) Diseño visual agradable con paleta de colores personalizada (Tonos café/crema).

## ⚠️ Renuncia de Responsabilidad (Disclaimer)

Este proyecto es una herramienta de ayuda desarrollada por estudiantes y para estudiantes. **La información aquí presentada NO tiene carácter oficial ni vinculante.**

Aunque nos esforzamos por mantener los datos actualizados, no nos hacemos responsables de posibles errores u omisiones en los cálculos o en la información de las asignaturas. El cálculo de la nota final es una estimación basada en los criterios introducidos y puede no reflejar exactamente el algoritmo oficial de la universidad en todos los casos (especialmente en situaciones de redondeo o criterios extraordinarios).

Te recomendamos encarecidamente que **verifiques siempre** la información con las [guías docentes oficiales de la ULPGC](https://www2.ulpgc.es/index.php?pagina=plan_estudio&ver=guia_docente).

Si encuentras algún error en los cálculos o en la información de las asignaturas, por favor:

1. Usa el botón "¿Error?" en la cabecera de la aplicación.
2. O [abre una Issue en GitHub](https://github.com/Cocodrulo/grade-calculator-eii/issues/new) para que podamos corregirlo.

## 🛠️ Tecnologías

Este proyecto está construido con un stack moderno y eficiente:

- **[Astro](https://astro.build/):** Framework web para contenido estático rápido.
- **[Tailwind CSS](https://tailwindcss.com/):** Framework de utilidades CSS para el diseño.
- **MDX:** Para gestionar el contenido y la información de las asignaturas de forma estructurada.
- **TypeScript:** Para un código más robusto y seguro.

## 📦 Instalación y Uso

1. **Clonar el repositorio:**

    ```bash
    git clone https://github.com/Cocodrulo/grade-calculator-eii.git
    cd grade-calculator-eii
    ```

2. **Instalar dependencias:**

    Usamos `pnpm` como gestor de paquetes recomendado (aunque npm o yarn también funcionan).

    ```bash
    pnpm install
    ```

3. **Iniciar servidor de desarrollo:**

    ```bash
    pnpm dev
    ```

    La aplicación estará disponible en `http://localhost:4321`.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si encuentras un error o quieres añadir una nueva funcionalidad:

1. Abre una **Issue** explicando el problema o la idea.
2. Haz un **Fork** del repositorio.
3. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
4. Haz tus cambios y commitea (`git commit -m 'Añadir nueva funcionalidad'`).
5. Haz push a la rama (`git push origin feature/nueva-funcionalidad`).
6. Abre un **Pull Request**.

Puedes reportar errores directamente desde la aplicación usando el enlace "¿Error?" en la cabecera.

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## ✨ Colaboradores

Gracias a estas personas maravillosas que han contribuido al proyecto:

<a href="https://github.com/Cocodrulo/grade-calculator-eii/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Cocodrulo/grade-calculator-eii" />
</a>

---

Desarrollado con ❤️ para la comunidad de estudiantes de la ULPGC.
