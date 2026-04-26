use anchor_lang::prelude::*;

declare_id!("FL21Av9LyCRf2PQxUnGmX198TgEB1vJqovNEdg3b9TTF"); 

#[program]
pub mod sistema_votacion {
    use super::*;

    // CREATE: Inicializamos una nueva votación (PDA)
    pub fn crear_votacion(ctx: Context<CrearVotacion>, titulo: String) -> Result<()> {
        let votacion = &mut ctx.accounts.votacion;
        votacion.autor = ctx.accounts.autor.key();
        votacion.titulo = titulo;
        votacion.votos_si = 0;
        votacion.votos_no = 0;
        votacion.activa = true;
        msg!("Votación creada: {}", votacion.titulo);
        Ok(())
    }

    // UPDATE: Votar por una opción
    pub fn votar(ctx: Context<ActualizarVotacion>, opcion_si: bool) -> Result<()> {
        let votacion = &mut ctx.accounts.votacion;
        require!(votacion.activa, ErrorVotacion::VotacionCerrada);

        if opcion_si {
            votacion.votos_si += 1;
        } else {
            votacion.votos_no += 1;
        }
        msg!("Voto registrado. Total SI: {}, Total NO: {}", votacion.votos_si, votacion.votos_no);
        Ok(())
    }

    // UPDATE: Cerrar la votación (solo el autor)
    pub fn cerrar_votacion(ctx: Context<ActualizarVotacion>) -> Result<()> {
        let votacion = &mut ctx.accounts.votacion;
        require!(votacion.autor == ctx.accounts.autor.key(), ErrorVotacion::NoAutorizado);
        
        votacion.activa = false;
        msg!("La votación ha sido cerrada.");
        Ok(())
    }

    // DELETE: Eliminar la votación y recuperar el SOL (Rent)
    pub fn eliminar_votacion(_ctx: Context<EliminarVotacion>) -> Result<()> {
        msg!("Cuenta de votación cerrada, SOL devuelto al autor.");
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(titulo: String)]
pub struct CrearVotacion<'info> {
    #[account(
        init, 
        payer = autor, 
        space = 8 + 32 + (4 + 60) + 8 + 8 + 1, 
        seeds = [b"votacion", autor.key().as_ref(), titulo.as_bytes()], 
        bump
    )]
    pub votacion: Account<'info, Votacion>,
    #[account(mut)]
    pub autor: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ActualizarVotacion<'info> {
    #[account(mut)]
    pub votacion: Account<'info, Votacion>,
    pub autor: Signer<'info>,
}

#[derive(Accounts)]
pub struct EliminarVotacion<'info> {
    #[account(mut, close = autor)] // 'close' elimina la cuenta y envía el SOL al autor
    pub votacion: Account<'info, Votacion>,
    #[account(mut)]
    pub autor: Signer<'info>,
}

#[account]
pub struct Votacion {
    pub autor: Pubkey,
    pub titulo: String,
    pub votos_si: u64,
    pub votos_no: u64,
    pub activa: bool,
}

#[error_code]
pub enum ErrorVotacion {
    #[msg("No tienes permiso para realizar esta acción.")]
    NoAutorizado,
    #[msg("La votación ya no está aceptando más votos.")]
    VotacionCerrada,
}