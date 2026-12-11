const apiUrl = 'https://vocanism.vercel.app/api/lookup'

// 비동기 응답을 보내려면 리스너가 async 가 아니라 true 를 바로 돌려줘야 한다
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  fetch(`${apiUrl}?word=${encodeURIComponent(message.selectedText.trim())}`)
    .then((res) => res.json())
    .then((data) => sendResponse({ meanings: data.meanings }))
    .catch((error) => {
      console.error('Error during lookup:', error)
      sendResponse({ error: String(error) })
    })
  return true
})
