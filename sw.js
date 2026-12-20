// 홈 화면 앱 설치용 최소 서비스 워커 (내용은 저장하지 않고 그대로 인터넷에서 불러와요)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
