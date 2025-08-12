// معالجة نموذج الحجز
document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.getElementById('appointmentForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // في الواقع، هنا يجب إرسال البيانات إلى الخادم
            // لكننا سنحفظها مؤقتًا في localStorage للعرض التوضيحي
            const formData = {
                fullName: this.fullName.value,
                phone: this.phone.value,
                email: this.email.value || 'غير محدد',
                service: this.service.value,
                doctor: this.doctor.value || 'غير محدد',
                date: this.date.value,
                time: this.time.value,
                notes: this.notes.value || 'لا توجد ملاحظات',
                timestamp: new Date().toISOString()
            };
            
            // حفظ الحجوزات في localStorage
            let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
            bookings.push(formData);
            localStorage.setItem('bookings', JSON.stringify(bookings));
            
            // إظهار رسالة التأكيد
            appointmentForm.style.display = 'none';
            confirmationMessage.style.display = 'block';
            
            // إنشاء رقم حجز عشوائي
            const bookingNumber = 'SM-' + Math.floor(100000 + Math.random() * 900000);
            document.getElementById('bookingNumber').textContent = bookingNumber;
            
            // إرسال إشعار بالواتساب (رابط وهمي)
            const whatsappMessage = `طلب حجز جديد%0A%0Aالاسم: ${formData.fullName}%0Aالهاتف: ${formData.phone}%0Aالخدمة: ${formData.service}%0Aالتاريخ: ${formData.date} %0Aالوقت: ${formData.time}`;
            const whatsappLink = `https://wa.me/966501234567?text=${whatsappMessage}`;
            
            // في تطبيق حقيقي، يمكنك إرسال البيانات إلى الخادم هنا
            console.log('تم إرسال بيانات الحجز:', formData);
        });
    }
});