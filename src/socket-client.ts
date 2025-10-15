import { Manager, Socket } from 'socket.io-client'

let socket: Socket;

export const connectToServer = (token: string) => {
    //const manager = new Manager('http://localhost:3000/socket.io/socket.io.js',
    const manager = new Manager(
        'https://tesloshop-uwi0.onrender.com/socket.io/socket.io.min.js', {
        extraHeaders: {
            hola: 'mundo',
            autentication: token
        }
    });

    socket?.removeAllListeners();
    socket = manager.socket('/');

    addListener();
}

const addListener = () => {
    const serverStatusLabel = document.querySelector('#server-status');
    const clientsUl = document.querySelector('#client-ul');

    const messageForm = document.querySelector<HTMLFormElement>('#message-form')!;

    const messageInput = document.querySelector<HTMLInputElement>('#message-input')!;

    const messagesUl = document.querySelector('#messages-ul')!

    socket.on('connect', () => {
        if (serverStatusLabel)
            serverStatusLabel.innerHTML = 'connected';
    })

    socket.on('disconnect', () => {
        if (serverStatusLabel)
            serverStatusLabel.innerHTML = 'disconnected';
    })

    socket.on('clients-updated', (clients: string[]) => {
        let clientsHtml = '';

        clients.forEach(clientId => {
            clientsHtml += `
                <li>${clientId}</li>
            `
        })

        if (clientsUl)
            clientsUl.innerHTML = clientsHtml;
    })

    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (messageInput.value.trim().length <= 0) return;

        socket.emit('message-from-client', {
            id: 'Yo!!',
            message: messageInput.value
        });

        messageInput.value = '';
    });

    socket.on('message-from-server', (payload: { fullName: string, message: string }) => {
        const newMessage = `
            <li>
                <strong>${payload.fullName}</strong>
                <strong>${payload.message}</strong>
            </li>
        `;

        const li = document.createElement('li')!;

        li.innerHTML = newMessage;
        messagesUl.append(li);


    })
}