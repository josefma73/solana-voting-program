describe("Sistema de Votación", () => {
  it("¡Crea una votación y registra un voto!", async () => {
    // Definimos el título de la encuesta
    const titulo = "Votacion Certificacion 2026";
    
    // Derivamos la dirección PDA (Program Derived Address)
    const [votacionPda] = web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("votacion"), 
        pg.wallet.publicKey.toBuffer(), 
        Buffer.from(titulo)
      ],
      pg.program.programId
    );

    console.log("Dirección de la encuesta (PDA):", votacionPda.toBase58());

    // 1. CREATE: Llamamos a crear_votacion
    await pg.program.methods
      .crearVotacion(titulo)
      .accounts({
        votacion: votacionPda,
        autor: pg.wallet.publicKey,
        systemProgram: web3.SystemProgram.programId,
      })
      .rpc();

    // 2. UPDATE: Llamamos a votar (opcion true = SI)
    await pg.program.methods
      .votar(true)
      .accounts({
        votacion: votacionPda,
        autor: pg.wallet.publicKey,
      })
      .rpc();

    // 3. READ: Verificamos los datos en la blockchain
    const cuentaVotacion = await pg.program.account.votacion.fetch(votacionPda);
    
    console.log("Título en la blockchain:", cuentaVotacion.titulo);
    console.log("Votos a favor:", cuentaVotacion.votosSi.toString());

    // Validación final
    if (cuentaVotacion.votosSi.toNumber() === 1) {
      console.log("✅ RESULTADO: El CRUD y el PDA funcionan correctamente.");
    }
  });
});