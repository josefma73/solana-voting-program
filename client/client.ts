//////////////////// Imports ////////////////////
import { PublicKey } from "@solana/web3.js";

////////////////// Constantes ////////////////////
const TITULO_ENCUESTA = "Votacion Certificacion 2026";
const owner = pg.wallet.publicKey;

//////////////////// Logs base ////////////////////
console.log("Mi dirección:", owner.toBase58());
const balance = await pg.connection.getBalance(owner);
console.log(`Mi balance: ${balance / web3.LAMPORTS_PER_SOL} SOL`);

//////////////////// PDA Votación ////////////////////
function pdaVotacion(titulo: string, autorPk: PublicKey) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("votacion"), autorPk.toBuffer(), Buffer.from(titulo)],
    pg.program.programId
  );
}

//////////////////// Helpers ////////////////////
async function fetchVotacion(pda_votacion: PublicKey) {
  // Accedemos a la cuenta 'votacion' definida en nuestro struct de Rust
  return await pg.program.account.votacion.fetch(pda_votacion);
}

function printEstadoVotacion(cuenta: any) {
  console.log("-----------------------------------------");
  console.log(`ENCUESTA: "${cuenta.titulo}"`);
  console.log(`Estado: ${cuenta.activa ? "🟢 ABIERTA" : "🔴 CERRADA"}`);
  console.log(`Autor: ${cuenta.autor.toBase58()}`);
  console.log(`Votos SI: ${cuenta.votosSi.toString()}`);
  console.log(`Votos NO: ${cuenta.votosNo.toString()}`);
  console.log("-----------------------------------------");
}

//////////////////// Instrucciones (CRUD) ////////////////////

// CREATE
async function crearEncuesta(titulo: string) {
  const [pda] = pdaVotacion(titulo, owner);

  try {
    const existing = await fetchVotacion(pda);
    console.log("La encuesta ya existe en:", pda.toBase58());
    printEstadoVotacion(existing);
    return;
  } catch (_) {
    console.log("Creando nueva encuesta...");
  }

  const txHash = await pg.program.methods
    .crearVotacion(titulo)
    .accounts({
      votacion: pda,
      autor: owner,
      systemProgram: web3.SystemProgram.programId,
    })
    .rpc();

  console.log("crearVotacion tx:", txHash);
  const estado = await fetchVotacion(pda);
  printEstadoVotacion(estado);
}

// UPDATE (Votar)
async function emitirVoto(titulo: string, votarSi: boolean) {
  const [pda] = pdaVotacion(titulo, owner);

  const txHash = await pg.program.methods
    .votar(votarSi)
    .accounts({
      votacion: pda,
      autor: owner,
    })
    .rpc();

  console.log(`Voto registrado (${votarSi ? "SI" : "NO"}) tx:`, txHash);
  const estado = await fetchVotacion(pda);
  printEstadoVotacion(estado);
}

// UPDATE (Cerrar)
async function finalizarVotacion(titulo: string) {
  const [pda] = pdaVotacion(titulo, owner);

  const txHash = await pg.program.methods
    .cerrarVotacion()
    .accounts({
      votacion: pda,
      autor: owner,
    })
    .rpc();

  console.log("cerrarVotacion tx:", txHash);
  const estado = await fetchVotacion(pda);
  printEstadoVotacion(estado);
}

// DELETE (Eliminar cuenta y recuperar SOL)
async function borrarEncuesta(titulo: string) {
  const [pda] = pdaVotacion(titulo, owner);

  const txHash = await pg.program.methods
    .eliminarVotacion()
    .accounts({
      votacion: pda,
      autor: owner,
    })
    .rpc();

  console.log("eliminarVotacion tx (SOL recuperado):", txHash);
  console.log("La cuenta ha sido cerrada.");
}

//////////////////// Demo Runner ////////////////////

// 1. Crear la encuesta
await crearEncuesta(TITULO_ENCUESTA);

// 2. Votar un par de veces 
await emitirVoto(TITULO_ENCUESTA, true); // Voto SI
await emitirVoto(TITULO_ENCUESTA, false); // Voto NO

// 3. Cerrar la votación (solo el autor puede)
// await finalizarVotacion(TITULO_ENCUESTA);

// 4. Borrar
// await borrarEncuesta(TITULO_ENCUESTA);
