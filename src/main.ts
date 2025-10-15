import './style.css'
import { connectToServer } from './socket-client.ts'
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div style="font-family: 'Segoe UI', sans-serif; max-width: 400px; margin: 40px auto; border-radius: 16px; background: #f8f9fa; box-shadow: 0 0 20px rgba(0,0,0,0.1); overflow: hidden;">
    
    <header style="background: linear-gradient(135deg, #0078ff, #00c6ff); color: white; padding: 16px; text-align: center;">
      <h2 style="margin: 0; font-size: 20px;">💬 WebSocket Client</h2>
      <span id="server-status" style="font-size: 13px; opacity: 0.9;">Offline</span>
    </header>

    <div style="padding: 16px;">
      <div style="display: flex; gap: 8px; margin-bottom: 10px;">
        <input id="jwt-token" placeholder="Enter JWT token" style="flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 8px;" />
        <button id="btn-connect" style="background: #0078ff; color: white; border: none; border-radius: 8px; padding: 8px 16px; cursor: pointer;">Connect</button>
      </div>

      <h3 style="margin: 8px 0 4px; font-size: 16px;">Clients</h3>
      <ul id="client-ul" style="list-style: none; padding: 0; margin: 0; max-height: 100px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;"></ul>
    </div>

    <div style="background: #fff; border-top: 1px solid #eee; padding: 16px; max-height: 300px; overflow-y: auto;">
      <h3 style="margin: 0 0 8px; font-size: 16px;">Messages</h3>
      <ul id="messages-ul" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px;"></ul>
    </div>

    <form id="message-form" style="display: flex; gap: 8px; padding: 12px; border-top: 1px solid #eee; background: #fafafa;">
      <input id="message-input" placeholder="Type a message..." style="flex: 1; padding: 10px 14px; border-radius: 20px; border: 1px solid #ccc; outline: none;" />
      <button style="background: #0078ff; color: white; border: none; border-radius: 20px; padding: 10px 18px; cursor: pointer;">Send</button>
    </form>
  </div>
`


//setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
//connectToServer()

const jwtToken = document.querySelector<HTMLInputElement>('#jwt-token')!;
const btnConnect = document.querySelector<HTMLButtonElement>('#btn-connect')!;

btnConnect.addEventListener('click', () => {
  if (jwtToken.value.trim().length <= 0) return alert('Enter a valid JWT')
  connectToServer(jwtToken.value.trim());
})