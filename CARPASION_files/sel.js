function RecargarModelos() {
	$.post("include-modelos.php", $('#Formulario').serialize(),
			function(data) {
				$("#CodigoModelo").html(data);
			});
}
function EnviaFormulario(pagina) {
	$('#Formulario').attr('action', pagina);
	
	document.Formulario.submit()
}