
$(document).ready(function(){
	
	// FUNCIONES COMUNES ////////////////////////////////////////////////////////////
        $( ".Styled" ).selectmenu();
        $('#menu').slicknav();
        $(".Tel span").hide();
        $( ".Tel" ).on( "click", function() {
          $(".Tel span").toggle("fade");
        });
	// Formulario de busqueda en Home
		$( "#ShowForm" ).on( "click", function() {
		  $("#DivForm").toggle();
		});

		
	// Número de telefono en Ficha
		$("#NumTelf").hide();
		$( "#ShowTelf" ).on( "click", function() {
			$("#NumTelf").toggle();
        });

	//Borrar get Button Whatsapp widget
		setTimeout(function(){ $('.sc-7dvmpp-1').hide(); }, 1000);
		
	// FUNCION PARA POPUPS FANCYBOX ////////////////////////////////////////////////// 	
	$('.PopLegal').fancybox({  type : 'iframe', autoSize : false, width : '60%', height : '60%' });
	$('.PopGarantia').fancybox({  type : 'iframe', minHeight   : 680, autoSize : true });
	$('.PopReserva').fancybox({  type : 'iframe', maxHeight   : 764, autoSize : true });
//	$('.PopReserva').fancybox({
//		type : 'iframe',
//		maxWidth    : 800,
//		maxHeight   : 610,
//		autoSize    : true,
//		autoWidth: true,
//		autoHeight : true,
//		padding : 0,
//		margin : 0,
//		scrolling : 'no'
//	});
	
	// COOKIES (Document ready)  ////////////////////////////////////////////////////
	// if(getCookie('AvisoCookies')!="1"){
	// 	document.getElementById("Alerta").style.display="block";
	// 	window.setTimeout(function() {
	// 		PonerCookieTiempo();
	// 		document.getElementById("Alerta").style.display="none";}, 15000);
	// 	}
	// else {
		$.get( "https://www.carpasion.com/ga.html", function( data ) {
		  $( "#GoogleAnalytics" ).html( data );
		});
		// }

	// FIN Funciones en 'Document Ready'
	////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
});


// COOKIES  ///////////////////////////////////////////////////////////////////////
function getCookie(c_name){
	var c_value = document.cookie;
	var c_start = c_value.indexOf(" " + c_name + "=");
	if (c_start == -1){
		c_start = c_value.indexOf(c_name + "=");
	}
	if (c_start == -1){
		c_value = null;
	}else{
		c_start = c_value.indexOf("=", c_start) + 1;
		var c_end = c_value.indexOf(";", c_start);
		if (c_end == -1){
			c_end = c_value.length;
		}
		c_value = unescape(c_value.substring(c_start,c_end));
	}
	return c_value;
}

function setCookie(c_name,value,exdays){
	var exdate=new Date();
	exdate.setDate(exdate.getDate() + exdays);
	var c_value=escape(value) + ((exdays==null) ? "" : "; expires="+exdate.toUTCString());
	document.cookie=c_name + "=" + c_value;
}



function PonerCookie(){
	setCookie('AvisoCookies','1',365);
	$("#Alerta").slideUp("fast");
	$.get( "https://www.carpasion.com/ga.html", function( data ) {
	  $( "#GoogleAnalytics" ).html( data );
	});
}

function PonerCookieTiempo(){
	setCookie('AvisoCookies','1',365);
	$.get( "https://www.carpasion.com/ga.html", function( data ) {
	  $( "#GoogleAnalytics" ).html( data );
	});
}

