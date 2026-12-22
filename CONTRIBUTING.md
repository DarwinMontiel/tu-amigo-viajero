# Cómo contribuir

1. Crea una rama desde `main`.
2. Instala las dependencias con `npm ci`.
3. Antes de abrir el PR, verifica que todo pase:

   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   npm run e2e
   ```

4. Los resultados se ordenan solo por precio: no se aceptan cambios que favorezcan a una plataforma.
5. Las decisiones de arquitectura se documentan como ADR en `docs/adr/`.

Los mensajes de commit van en español y siguen el estilo `tipo(alcance): descripción`
(`feat`, `fix`, `docs`, `test`, `refactor`, `ci`, `chore`).
