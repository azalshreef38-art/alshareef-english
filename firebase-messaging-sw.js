// Firebase Cloud Messaging Background Service Worker - Al-Shareef Platform
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDEvAXxrHhrZuENruOYGCoBz1QvrNsoCSA",
  authDomain: "alshreefexam.firebaseapp.com",
  databaseURL: "https://alshreefexam-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "alshreefexam",
  storageBucket: "alshreefexam.firebasestorage.app",
  messagingSenderId: "219538873526",
  appId: "1:219538873526:web:9fd1c78fb470457e82da17"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || "منصة الشريف التعليمية 🎓";
  const body = (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || "تحديث أو اختبار جديد متاح الآن في المنصة!";
  const link = (payload.fcmOptions && payload.fcmOptions.link) || (payload.data && payload.data.url) || "./index.html";

  self.registration.showNotification(title, {
    body: body,
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135755.png",
    badge: "https://cdn-icons-png.flaticon.com/512/3135/3135755.png",
    vibrate: [250, 100, 250, 100, 250],
    requireInteraction: true,
    tag: "alshreef-fcm-alert",
    data: { url: link }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
