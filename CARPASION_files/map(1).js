// FUNCION CARGA DE GOOGLE MAP Y MARCADOR PERSONALIZADO
var myOptions = {
  center: new google.maps.LatLng(40.459098,-3.4640984),
  zoom: 18,
  mapTypeId: google.maps.MapTypeId.ROADMAP,
  scrollwheel: false
};
var map = new google.maps.Map(document.getElementById("googleMap"),
    myOptions);
 
var myLatlng = new google.maps.LatLng(40.459098,-3.4640984);

var marker = new google.maps.Marker({
    position: myLatlng,
    title:"CARPASION",
	
});
 
marker.setMap(map);
marker.setIcon('https://www.carpasion.com/img/comun/marker.png');
