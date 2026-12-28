/* Notifications de Gustave – back office du Café Français (notification sans contenu) */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  e.waitUntil(self.registration.showNotification("Gustave", {
    body: "Nouveau message de Gustave sur les heures de l'équipe.",
    icon: "pointeuse-icon.png", badge: "pointeuse-icon.png", tag: "gustave", renotify: true
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var url = new URL("planning.html#gustave", self.location.href).href;
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf("planning.html") >= 0 && "focus" in l[i]) { l[i].navigate && l[i].navigate(url); return l[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
