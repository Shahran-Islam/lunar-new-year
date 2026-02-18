const envelope = document.getElementById('envelope');

envelope.addEventListener('click', () => {
    envelope.querySelector('.envelope').classList.toggle('open');
});