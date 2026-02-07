document.addEventListener('DOMContentLoaded', function() {
    const thankYouBtn = document.getElementById('thank-you-btn');

    if (thankYouBtn) {
        thankYouBtn.addEventListener('click', function() {
            alert('Terima kasih telah mengunjungi website portofolio saya');
        });
    }
});