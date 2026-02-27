import io from 'socket.io-client';
import config from './config';

const socket = io(`http://${config.serverHost}:${config.serverPort}`); // Connect to the server
const form = document.getElementById('form');
const input: HTMLInputElement | null = <HTMLInputElement | null>document.getElementById('input');
const messages: HTMLElement | null = <HTMLElement | null>document.getElementById('messages');

form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input?.value) {
        socket.emit('chat-message', {
            msg: input.value,
            user: 111
        });
        input.value = '';
    }
});

socket.on('chat-message', (data: {
    msg: string
    user: number
}) => {
    const item = document.createElement('li');
    item.textContent = data.msg + ' user: ' + data.user;
    messages?.appendChild(item);
    window.scrollTo(0, document.body.scrollHeight);
});