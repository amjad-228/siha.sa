/* eslint-disable no-undef */
// تم تعديل الكود ليعمل بدون import
const { createClient } = supabase;
// بيانات Supabase
const supabaseUrl = 'https://achdidnwfonpvrgjegpe.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjaGRpZG53Zm9ucHZyZ2plZ3BlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU2MTk4MzEsImV4cCI6MjA2MTE5NTgzMX0.mwi-xVBPsN1syfAwrYfsYYlsUIOi4onvpXFhbczf2AQ';
const supabaseClient = createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {

    // Debug check
    console.log('Validation script loaded');

    const submitButton = document.querySelector('.btn-primary[type="submit"]');
    const serviceCodeInput = document.querySelector('input[placeholder="رمز الخدمة"]');
    const nationalIdInput = document.querySelector('input[placeholder="رقم الهوية / الإقامة"]');
    const userDetailsSection = document.getElementById('userDetailsSection');
    const userDetailsContent = document.getElementById('userDetailsContent');

    // تحسين وظيفة القائمة المحمولة
    const mobileMenuToggle = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('responsive-navbar-nav');

    if (mobileMenuToggle && navbarCollapse) {
        mobileMenuToggle.addEventListener('click', function () {
            navbarCollapse.classList.toggle('show');
            this.setAttribute('aria-expanded',
                this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
            );
        });

        document.addEventListener('click', function (event) {
            if (navbarCollapse.classList.contains('show') &&
                !mobileMenuToggle.contains(event.target) &&
                !navbarCollapse.contains(event.target)) {
                navbarCollapse.classList.remove('show');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const mobileMenuStyle = document.createElement('style');
    mobileMenuStyle.textContent = `
        @media (max-width: 991px) {
            #responsive-navbar-nav {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: white;
                z-index: 1000;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }
            
            #responsive-navbar-nav.show {
                display: block;
            }
            
            .navbar-nav {
                flex-direction: column;
            }
        }
    `;
    document.head.appendChild(mobileMenuStyle);

    if (submitButton) {
        submitButton.addEventListener('click', async (e) => {
            e.preventDefault();

            const serviceCode = serviceCodeInput.value.trim();
            const nationalId = nationalIdInput.value.trim();

            if (!serviceCode || !nationalId) {
                alert('يرجى إدخال رمز الخدمة ورقم الهوية');
                return;
            }

            // البحث عن المستخدم
            const { data, error } = await supabaseClient
                .from('users')
                .select('*')
                .eq('serviceCode', serviceCode)
                .eq('nationalId', nationalId)
                .single();

            if (error || !data) {
                alert('البيانات غير صحيحة. يرجى التحقق من المعلومات');
                userDetailsSection.style.display = 'none';
                return;
            }

            const user = data;

            userDetailsContent.innerHTML = `
            <div class="results-inquiery row">
                <div class="col-md-6">
                    <span>الاسم: </span>
                    ${user.name}
                </div>
                <div class="col-md-6">
                    <span>تاريخ إصدار تقرير الإجازة:</span>
                    ${user.medicalLeaveDetails.reportDate}
                </div>
                <div class="col-md-6">
                    <span>تبدأ من:</span> 
                    ${user.medicalLeaveDetails.startDate}
                </div>
                <div class="col-md-6">
                    <span>وحتى:</span> 
                    ${user.medicalLeaveDetails.endDate}
                </div>
                <div class="col-md-6">
                    <span>المدة بالأيام:</span> 
                    ${user.medicalLeaveDetails.durationDays}
                </div>
                <div class="col-md-6">
                    <span>اسم الطبيب:</span> 
                    ${user.medicalLeaveDetails.doctorName}
                </div>
                <div class="col-md-6">
                    <span>المسمى الوظيفي:</span> 
                    ${user.medicalLeaveDetails.doctorTitle}
                </div>
            </div>
        `;

            userDetailsSection.style.display = 'block';
            submitButton.style.display = 'none';
        });
    } else {
        alert('زر الاستعلام غير موجود');
    }
});

// إعادة تحميل الصفحة عند تحديثها (F5)
window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
        window.location.reload();
    }
});
