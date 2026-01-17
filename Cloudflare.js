addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  // URL'den "url" parametresini al (Frontend'den gelen radyo linki)
  const url = new URL(request.url)
  const targetUrl = url.searchParams.get('url')

  if (!targetUrl) {
    return new Response('Lutfen ?url= parametresi ile radyo linkini girin.', { status: 400 })
  }

  // Hedef radyoya istek at
  const response = await fetch(targetUrl, {
    headers: {
      // Bazı radyolar User-Agent kontrolü yapar, tarayıcı gibi görünelim
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  })

  // Radyodan gelen cevabı alıp yeni başlıklarla (headers) tekrar oluşturuyoruz
  const newResponse = new Response(response.body, response)
  
  // CORS Başlıklarını ekle (Her yerden erişime izin ver)
  newResponse.headers.set('Access-Control-Allow-Origin', '*')
  newResponse.headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
  newResponse.headers.set('Access-Control-Allow-Headers', '*')

  return newResponse
}
