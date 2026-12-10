const nameInput = document.getElementById('recipientName');
const displayName = document.getElementById('displayName');
const bgColorLayer = document.getElementById('bgColorLayer');
const colorsGrid = document.getElementById('colorsGrid');
const downloadBtn = document.getElementById('downloadBtn');
const featuredBtns = document.querySelectorAll('.featured-colors .color-btn');

// 1. تحديث الاسم فور الكتابة وتصغير الخط تلقائياً إذا كان الاسم طويلاً جداً
nameInput.addEventListener('input', (e) => {
    const text = e.target.value.trim();
    displayName.textContent = text || 'اسم المكرم';
    
    if (text.length > 22) {
        displayName.style.fontSize = '32px';
    } else if (text.length > 16) {
        displayName.style.fontSize = '38px';
    } else {
        displayName.style.fontSize = '46px';
    }
});

// 2. دالة تغيير لون خلفية الشهادة
function setCertificateColor(color, element) {
    bgColorLayer.style.backgroundColor = color;
    document.getElementById('certificateCanvas').style.backgroundColor = color;
    
    // إزالة التحديد من جميع الأزرار وتفعيل الزر المختار
    document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
    if (element) element.classList.add('active');
}

// ربط أزرار الأسود والبرغاندي الأساسية
featuredBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setCertificateColor(btn.dataset.color, btn);
    });
});

// 3. توليد 100 لون إضافي متنوع (درجات داكنة وملكية تناسب النصوص الذهبية)
function generate100Colors() {
    const totalColors = 100;
    for (let i = 0; i < totalColors; i++) {
        // توزيع الألوان على طيف الألوان الكامل (360 درجة) مع درجات تشبع وإضاءة فخمة
        const hue = Math.floor((i * 360) / totalColors);
        const saturation = 60 + (i % 3) * 15; // بين 60% و 90%
        const lightness = 12 + (i % 4) * 6;   // درجات داكنة ومتوسطة (12% إلى 30%) لإبراز الذهب والكتابة البيضاء
        
        const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
        
        const swatch = document.createElement('button');
        swatch.className = 'swatch';
        swatch.style.backgroundColor = color;
        swatch.title = `لون رقم ${i + 1}`;
        
        swatch.addEventListener('click', () => {
            setCertificateColor(color, swatch);
        });
        
        colorsGrid.appendChild(swatch);
    }
}

generate100Colors();

// 4. تحميل الشهادة كصورة عالية الجودة
downloadBtn.addEventListener('click', () => {
    const certElement = document.getElementById('certificateCanvas');
    
    // حفظ أي تصغير مؤقت للشاشة وإعادته للحجم الكامل أثناء التصوير
    const originalTransform = certElement.style.transform;
    certElement.style.transform = 'none';

    html2canvas(certElement, {
        scale: 2, // مضاعفة الجودة
        useCORS: true,
        backgroundColor: null
    }).then(canvas => {
        certElement.style.transform = originalTransform;
        
        const link = document.createElement('a');
        const safeName = (nameInput.value.trim() || 'شهادة').replace(/\s+/g, '_');
        link.download = `شهادة_سراج_اليقين_${safeName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});
