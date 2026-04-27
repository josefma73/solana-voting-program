# 🗳️ Solana Voting Program (CRUD + PDA)

[![Open in Solana Playground]](https://beta.solpg.io/69ee8f5774a75cd49b9875e5)

Este proyecto es un programa on-chain desarrollado en Rust utilizando el framework Anchor. Permite la creación y gestión de encuestas descentralizadas en la blockchain de Solana.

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
- [x] Uso de PDAs con semillas: `["votacion", autor_pubkey, titulo_encuesta]`.
- [x] Gestión de seguridad: Solo el autor puede cerrar o eliminar la encuesta.
- [x] Manejo de errores personalizados para lógica de negocio.

## 💻 Instrucciones para probar en Solana Playground

Si deseas probar el programa directamente en el navegador, sigue estos pasos:

1. **Importar:** Haz clic en el botón superior "Open in Solana Playground".
2. **Build:** Ve a la pestaña "Build & Deploy" y haz clic en **Build**.
3. **Airdrop:** En la terminal, ejecuta `solana airdrop 2` (asegúrate de estar en Devnet).
4. **Deploy:** Haz clic en **Deploy**. 
   - *Nota:* Copia el nuevo Program ID generado y actualízalo en el archivo `lib.rs` dentro de `declare_id!()`. Luego haz Build y Deploy nuevamente.
5. **Run:** Abre la carpeta `client/client.ts` y haz clic en **Run** (o escribe `run` en la terminal).

---

## 📸 Evidencia de Pruebas
![Resultado del Test](./images/test_evidencia.png)

---
**Autor:** José Fernando Mendoza Antizana  
