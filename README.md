# gymapp
 GymApp Semana 1 – Ejercicio individual en 4 partes: flujo profesional con Git Flow y Jira, capa de API con manejo de errores, reglas de negocio y protección de rutas con sesión. Meta: publicar la v1.0.0. 

 ## 📖 Contexto

Un gimnasio de barrio lleva el registro de sus socios en un cuaderno. Se pierden datos, se repiten inscripciones y cualquiera puede tachar o agregar nombres.

El dueño quiere una aplicación web sencilla en la que **solo el administrador**, después de iniciar sesión, pueda **inscribir, consultar y eliminar socios**. Por políticas del gimnasio, **los menores de edad no pueden inscribirse solos**: deben hacerlo en la recepción con un acudiente.

Durante esta semana vas a construir esa aplicación **parte por parte**, al ritmo de cada sesión, con el mismo flujo de trabajo que se usa en un equipo profesional.

> En la **semana 2** este mismo proyecto va a crecer. No lo borres ni empieces uno nuevo.

## Ejecutar la API

Los archivos de configuración de npm y la base de datos están dentro de `api/`.

```bash
npm --prefix api install
npm --prefix api run api
```

JSON Server expone el recurso `/members`. La dirección base se configura una sola vez en `js/config.js`. Para detener el servidor, usa `Ctrl+C` en la terminal donde está corriendo.

---
