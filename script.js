async function summarize() {
    const query = document.getElementById('searchInput').value;
    const contentArea = document.getElementById('contentArea');
    
    if (!query) return alert("يرجى إدخال كلمة للبحث");

    contentArea.innerHTML = "جاري التلخيص...";

    try {
        // جلب البيانات من API ويكيبيديا (نسخة مبسطة للتلخيص)
        const url = `https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.status === 404) {
            contentArea.innerHTML = "لم يتم العثور على نتائج.";
            return;
        }

        // معالجة النص وتقسيمه (نستخدم Extract هنا)
        const fullText = data.extract;
        const paragraphs = fullText.split('. '); // تقسيم النص عند كل نقطة كفقرة تقريبية

        contentArea.innerHTML = ""; // مسح شاشة التحميل

        paragraphs.forEach((p, index) => {
            if (p.trim() === "") return;

            // إضافة الفقرة
            const pTag = document.createElement('p');
            pTag.className = "summary-p";
            pTag.innerText = p + ".";
            contentArea.appendChild(pTag);

            // إضافة مساحة إعلان بعد كل فقرة
            const adTag = document.createElement('div');
            adTag.className = "ad-space";
            adTag.innerHTML = "مساحة إعلانية (Google AdSense)";
            contentArea.appendChild(adTag);
        });

    } catch (error) {
        contentArea.innerHTML = "حدث خطأ أثناء جلب البيانات.";
        console.error(error);
    }
}
    function quickSearch(topic) {
    document.getElementById('searchInput').value = topic;
    summarize(); // تشغيل عملية التلخيص فوراً
}
if (data.status === 404) {
    contentArea.innerHTML = "<p class='summary-p'>نعتذر، لم نجد ملخصاً لهذا الموضوع في ويكيبيديا. جرب البحث عن كلمة أخرى.</p>";
    return;
}
function showPrivacy() {
    const privacyText = `
        <h2>سياسة الخصوصية</h2>
        <p>نحن نحترم خصوصيتك. يقوم موقعنا بعرض إعلانات من طرف ثالث (Google AdSense) والتي قد تستخدم ملفات تعريف الارتباط (cookies) لتقديم إعلانات تهمك بناءً على زياراتك للمواقع.</p>
        <p>باستخدامك للموقع، فإنك توافق على سياسة الخصوصية الخاصة بنا.</p>
    `;
    openModal(privacyText);
}

function showContact() {
    const contactText = `
        <h2>اتصل بنا</h2>
        <p>يمكنكم التواصل معنا عبر البريد الإلكتروني لأي استفسار:</p>
        <p><strong>admin@your-netlify-app-url.com</strong></p>
    `;
    openModal(contactText);
}

function openModal(content) {
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('legalModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('legalModal').style.display = 'none';
}