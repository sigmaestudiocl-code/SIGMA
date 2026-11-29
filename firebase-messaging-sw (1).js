// Colocar en la misma carpeta que index.html (junto a icon-192.png y badge-96.png)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyB0GZuwv1JMKx0OJLUG4EsioyUuGSil_WA",authDomain:"sigma-operaciones.firebaseapp.com",projectId:"sigma-operaciones",storageBucket:"sigma-operaciones.firebasestorage.app",messagingSenderId:"413525292010",appId:"1:413525292010:web:20823e1a80bef9605b7893"});
const messaging=firebase.messaging();
const RAIZ=new URL('./',self.location.href).href;

// El servidor envía solo "data": el aviso se muestra aquí con el ícono de Sigma
messaging.onBackgroundMessage(function(p){
  var d=p.data||{};
  return self.registration.showNotification(d.title||'Sigma Studio',{
    body:d.body||'',
    icon:'icon-192.png',   // ícono grande a color
    badge:'badge-96.png',  // ícono pequeño de la barra de estado (blanco sobre transparente)
    tag:d.tag||'sigma',
    renotify:true,
    data:{url:RAIZ}
  });
});

// Al tocar el aviso: abrir (o traer al frente) la app y mostrar las notificaciones
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){
      if(l[i].url.indexOf(RAIZ)===0){l[i].postMessage({sigma:'notif'});return l[i].focus?l[i].focus():l[i]}
    }
    return clients.openWindow(RAIZ+'#notif');
  }));
});
