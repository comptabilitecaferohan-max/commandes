/* Notifications de Gustave – back office du Café Rohan (notification sans contenu) */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  e.waitUntil(self.registration.showNotification("Gustave", {
    body: "Gustave a un message pour toi",
    icon: "pointeuse-rohan-icon.png", badge: "pointeuse-rohan-icon.png", tag: "gustave-rohan", renotify: true
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var url = new URL("planning-rohan.html#gustave", self.location.href).href;
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf("planning-rohan.html") >= 0 && "focus" in l[i]) { l[i].navigate && l[i].navigate(url); return l[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
