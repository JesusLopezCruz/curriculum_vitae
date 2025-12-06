/***********************************************************************
 *     Javascript:

      Funciones: Página personal: Accesos


Fecha: 25 / Octubre / 2025

 * 
 **********************************************************************/
// Ejecutar al cargar el DOM
document.addEventListener("DOMContentLoaded", menuNav);

function entrar(){
    if (x != acceso){ window.location.href = "acceso.html";
    }else {  alert=("Error, Vuelvelo a intentar.");
    }
}

function verificarUsuario() {
      let usuarioIngresado = document.getElementById("usuario").value;
      let usuarioCorrecto = "xxx"; 

      if (usuarioIngresado === usuarioCorrecto) {
        window.location.href = "./acceso.html"; 
      } else {
        window.location.href = "./principal.html";
      }
    }