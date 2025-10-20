
// تفعيل التنقل السلس
document.addEventListener('DOMContentLoaded', function() {
    // التنقل السلس
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // نظام تقييم النجوم
    const stars = document.querySelectorAll('.star-rating-input i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.getAttribute('data-rating');
            
            // تحديث النجوم
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
            
            // تحديث القيمة المخفية
            document.getElementById('ratingValue').value = rating;
        });
    });

    // معالجة نموذج التقييم
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rating = document.getElementById('ratingValue').value;
            if (!rating) {
                alert('يرجى اختيار التقييم بالنجوم');
                return;
            }
            
            // محاكاة إرسال النموذج
            alert('شكراً لك! تم إرسال تقييمك بنجاح.');
            this.reset();
            
            // إعادة تعيين النجوم
            stars.forEach(star => {
                star.classList.remove('fas', 'active');
                star.classList.add('far');
            });
            document.getElementById('ratingValue').value = '';
        });
    }

    // معالجة نموذج الحجز
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // محاكاة إرسال الحجز
            alert('شكراً لك! تم استلام حجزك بنجاح. سنتصل بك قريباً لتأكيد الموعد.');
            this.reset();
        });
    }

    // منع التواريخ الماضية في الحجز
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // تأثير التمرير على النافبار
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar-custom');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'var(--accent)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // تهيئة التواريخ
    function initializeDates() {
        const dateInputs = document.querySelectorAll('input[type="date"]');
        const today = new Date().toISOString().split('T')[0];
        dateInputs.forEach(input => {
            input.min = today;
        });
    }

    initializeDates();

    console.log('🚀 موقع Style Man - تم التحميل بنجاح!');
});