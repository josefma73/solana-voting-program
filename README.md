# 🗳️ Solana Voting Program (CRUD + PDA)

[Open in Solana Playground] (https://beta.solpg.io/69ee8f5774a75cd49b9875e5)

Este proyecto es un programa on-chain desarrollado en **Rust** utilizando el framework **Anchor**. Permite la creación y gestión de encuestas descentralizadas en la blockchain de Solana, permitiendo un manejo eficiente del estado y la seguridad mediante PDAs.

## 📍 Program ID (Devnet)
El programa se encuentra actualmente desplegado en la Devnet de Solana bajo la siguiente dirección:
`FL21Av9LyCRf2PQxUnGmX198TgEB1vJqovNEdg3b9TTF`

## 🚀 Características del Proyecto
El programa implementa un ciclo de vida completo de datos (CRUD) utilizando Program Derived Addresses (PDA):

- **Create:** Inicialización de cuentas de votación con semillas personalizadas.
- **Read:** Consulta de estados y resultados directamente desde la cuenta en la blockchain.
- **Update:** Registro de votos (SI/NO) y capacidad para cerrar la votación.
- **Delete:** Cierre de la cuenta para recuperar el SOL depositado por concepto de renta.

## 🛠️ Tecnologías Utilizadas
- **Lenguaje:** Rust
- **Framework:** Anchor 
- **Cliente:** TypeScript con Solana Web3.js
- **Entorno:** Solana Playground

## 📋 Requisitos Técnicos Implementados
- [x] Uso de **PDAs** con semillas: `["votacion", autor_pubkey, titulo_encuesta]`.
- [x] Gestión de seguridad: Solo el autor que creó la encuesta tiene permisos para cerrarla o eliminarla.
- [x] Manejo de errores personalizados para asegurar la integridad de la lógica de negocio.

## 💻 Instrucciones para ejecución en Solana Playground

Si desea probar el programa, sigue estos pasos:

1. **Importar:** Haz clic en el botón superior "Open in Solana Playground".
2. **Build:** Ve a la pestaña "Build & Deploy" y haz clic en **Build**. 
   *Nota: Esto es necesario para generar los archivos IDL que el cliente de TypeScript requiere.*
3. **Program ID:** Verifica que el ID en `lib.rs` coincida con `FL21Av9LyCRf2PQxUnGmX198TgEB1vJqovNEdg3b9TTF`. Si generas uno nuevo, recuerda actualizarlo en el código.
4. **Run:** Abre la carpeta `client/client.ts` y haz clic en **Run**. Podrás observar en la terminal la creación de la encuesta y el registro de votos en tiempo real.

---

## 📸 Evidencia de Pruebas
![Resultado del Test](./images/test_evidencia.png)

---
**Autor:** José Fernando Mendoza Antizana  