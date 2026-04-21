const yearElem = document.querySelector('#year');
yearElem.textContent = new Date().getFullYear().toString();
    
const sendEmail = ()=>{
    Email.send({
        SecureToken : "bc5011b4-fc48-4cee-a1eb-7b55a2ec32fc",
        To : 'jake-1990@hotmail.it',
        From : document.querySelector('#email').value,
        Subject : "New Contact Enquiry",
        Body : "Name: " + document.querySelector('#name').value + 
            "<br> Email: " + document.querySelector('#email').value
    }).then(
      message => alert("message sent successfully")
    );
}


//LANGUAGE SWAP
const langWrapper = document.querySelector('.header__btns');
const links = document.querySelectorAll(".header__content button");

const areatext = document.querySelector('textarea');


const heroTitle = document.querySelector('.hero .container__title');
const heroTextSummary = document.querySelector('.container__text--summary');
const heroAboutUs1 = document.querySelector('.hero .p1');
const heroAboutUs2 = document.querySelector('.hero .p2');
const heroAboutUs3 = document.querySelector('.hero .p3');
const heroAboutUs4 = document.querySelector('.hero .p4');

const analyticTitle = document.querySelector('.container__title-secondary');
const analyticText1 = document.querySelector('.analytic .t1');
const analyticText2 = document.querySelector('.analytic .t2');
const analyticText3 = document.querySelector('.analytic .t3');
const analyticText4 = document.querySelector('.analytic .t4');

const analyticCheckBox = document.querySelectorAll('.container__list-item');

const featuresTitle1 = document.querySelector('.features__title-t1');
const featuresText1 = document.querySelector('.features .t1');
const featuresTitle2 = document.querySelector('.features__title-t2');
const featuresText2 = document.querySelector('.features .t2');
const featuresTitle3 = document.querySelector('.features__title-t3');
const featuresText3 = document.querySelector('.features .t3');

const rows = document.querySelectorAll('.container__row');

links.forEach(link =>{
    link.addEventListener('click', ()=>{
        langWrapper.querySelector('.active').classList.remove('active');
        link.classList.add('active');

        const attribute = link.getAttribute('language');

        if(attribute == 'arabic'){
            heroTitle.classList.add('rtl');
            heroTextSummary.classList.add('rtl');
            heroAboutUs1.classList.add('rtl');
            heroAboutUs2.classList.add('rtl');
            heroAboutUs3.classList.add('rtl');
            heroAboutUs4.classList.add('rtl');

            analyticTitle.classList.add('rtl');
            analyticText1.classList.add('rtl');
            analyticText2.classList.add('rtl');
            analyticText3.classList.add('rtl');
            analyticText4.classList.add('rtl');

            analyticCheckBox.forEach(elem =>{
                elem.classList.add('rtl');
            })
                
            
            featuresTitle1.classList.add('rtl');
            featuresText1.classList.add('rtl');
            featuresTitle2.classList.add('rtl');
            featuresText2.classList.add('rtl');
            featuresTitle3.classList.add('rtl');
            featuresText3.classList.add('rtl');

            rows.forEach(row =>{
                row.classList.add('rtl');
            })
            
            areatext.classList.add('rtl');

        }
        else{
            heroTitle.classList.remove('rtl');
            heroTextSummary.classList.remove('rtl');
            heroAboutUs1.classList.remove('rtl');
            heroAboutUs2.classList.remove('rtl');
            heroAboutUs3.classList.remove('rtl');
            heroAboutUs4.classList.remove('rtl');

            analyticTitle.classList.remove('rtl');
            analyticText1.classList.remove('rtl');
            analyticText2.classList.remove('rtl');
            analyticText3.classList.remove('rtl');
            analyticText4.classList.remove('rtl');

            analyticCheckBox.forEach(elem =>{
                elem.classList.remove('rtl');
            })
                
            
            featuresTitle1.classList.remove('rtl');
            featuresText1.classList.remove('rtl');
            featuresTitle2.classList.remove('rtl');
            featuresText2.classList.remove('rtl');
            featuresTitle3.classList.remove('rtl');
            featuresText3.classList.remove('rtl');

            rows.forEach(row =>{
                row.classList.remove('rtl');
            })
            
            areatext.classList.remove('rtl');
        }
            

        heroTitle.textContent = data[attribute].hero_title;
        heroTextSummary.textContent = data[attribute].hero_text_summary;
        heroAboutUs1.textContent = data[attribute].hero_text_about_us_1;
        heroAboutUs2.textContent = data[attribute].hero_text_about_us_2;
        heroAboutUs3.textContent = data[attribute].hero_text_about_us_3;
        heroAboutUs4.textContent = data[attribute].hero_text_about_us_4;

        analyticTitle.textContent = data[attribute].analytic_title;
        analyticText1.textContent = data[attribute].analytic_li_1;
        analyticText2.textContent = data[attribute].analytic_li_2;
        analyticText3.textContent = data[attribute].analytic_li_3;
        analyticText4.textContent = data[attribute].analytic_li_4;

        featuresTitle1.textContent = data[attribute].features_title_1;
        featuresText1.textContent = data[attribute].features_desc_1;
        featuresTitle2.textContent = data[attribute].features_title_2;
        featuresText2.textContent = data[attribute].features_desc_2;
        featuresTitle3.textContent = data[attribute].features_title_3;
        featuresText3.textContent = data[attribute].features_desc_3;
    })
})



const data = {
    "english":{
        "hero_title": "RIGHTS MANAGEMENT",
        "hero_text_summary": 
            "We protect your Quran readings on all social networks; YouTube, Instagram, TikTok, Spotify.",
        "hero_text_about_us_1":
            "About ISLAM is a company founded in 2022 that deals with rights management, copyright, and protection of audio tracks. We mainly deal with material related to the Islamic world, such as Quranic recitations, Islamic nasheeds, religious speeches, and religious podcasts.",
        "hero_text_about_us_2":
            "We believe that Quranic recitation is a sacred and important tradition, and we work tirelessly to ensure that the owners of these works have control over their materials.",
        "hero_text_about_us_3":
            "Through our innovative approach, we are able to monitor and enforce the copyright of all recorded Quranic recitations. We are proud to be at the forefront of this important work and are committed to protecting the rights of Quranic reciters worldwide.",
        "hero_text_about_us_4":
            "We protect the rights of religious works on all social networks: YouTube, Instagram, Facebook, Tiktok, and many others.",

        "analytic_title": "Quran data analytics done right",
        "analytic_li_1": "Advanced filters and metrics to help you make informed decisions faster.",
        "analytic_li_2": "Easily customizable for every workflow, company and team.",
        "analytic_li_3": "Superior visualizations for orderly monitoring and business reports.",
        "analytic_li_4": "The most reliable data in the game, regularly curated for accuracy.",

        "features_title_1": "Artist/Sheikh Analytics",
        "features_desc_1": "Get the most complete overview of an artist/sheikh’s performance, including     channel_specific analytics and synthetic metrics for easy tracking and comparison.",

        "features_title_2": "Track/Surah Analytics",
        "features_desc_2": "Optimize promotion and release cycles with the cross-channel performance of every track/surah and benchmark its performance with the Track Char.",

        "features_title_3": "TikTok, Instagram and Other Social Insights",
        "features_desc_3": "Assess potential and plan effective campaigns with a channel-specific drill_down of engagement and top-performing content."
    },

    "arabic":{
        "hero_title": "إدارة الحقوق",
        "hero_text_summary": 
            "نحن نحمي قراءات القرآن الخاصة بك على جميع الشبكات الاجتماعية ؛ يوتيوب ، انستغرام ، تيك توك ، سبوتيفي.",
        "hero_text_about_us_1":
            "About ISLAM " +
            "هي شركة تأسست عام 2022 وتتعامل مع إدارة الحقوق وحقوق النشر وحماية المسارات الصوتية. نحن نتعامل بشكل أساسي مع المواد المتعلقة  بالعالم الإسلامي ، مثل التلاوات القرآنية ، والأناشيد الإسلامية ، والخطب الدينية ، والبودكاست الديني.",
        "hero_text_about_us_2":
            "نحن نؤمن بأن تلاوة القرآن هي تقليد مقدس ومهم ، ونعمل بلا كلل لضمان سيطرة أصحاب هذه الأعمال على موادهم.",
        "hero_text_about_us_3":
            "من خلال نهجنا المبتكر ، نحن قادرون على مراقبة وإنفاذ حقوق الطبع والنشر لجميع التلاوات القرآنية المسجلة. نحن فخورون بأن نكون في طليعة هذا العمل المهم ونلتزم بحماية حقوق قراء القرآن في جميع أنحاء العالم.",
        "hero_text_about_us_4":
            "نحن نحمي حقوق الأعمال الدينية على جميع الشبكات الاجتماعية: YouTube و Instagram و Facebook و Tiktok وغيرها الكثير.",

        "analytic_title": "تحليلات بيانات القرآن تتم بشكل صحيح",
        "analytic_li_1": "فلاتر ومقاييس متقدمة لمساعدتك على اتخاذ قرارات مستنيرة بشكل أسرع.",
        "analytic_li_2": "قابل للتخصيص بسهولة لكل شركة وفريق.",
        "analytic_li_3": "تصورات فائقة للمراقبة المنظمة وتقارير الأعمال.",
        "analytic_li_4": "البيانات الأكثر موثوقية في اللعبة ، برعاية منتظمة للتأكد من دقتها.",

        "features_title_1": "تحليلات الفنان/الشيخ",
        "features_desc_1": "احصل على نظرة عامة كاملة على أداء الفنان / الشيخ ، بما في ذلك التحليلات الخاصة بالقناة والمقاييس الاصطناعية لسهولة التتبع والمقارنة.",

        "features_title_2": "تحليلات السورة",
        "features_desc_2": "قم بتحسين دورات الترويج والإصدار من خلال الأداء عبر القنوات لكل سورة وقياس أدائها باستخدام Track Char.",

        "features_title_3": "TikTok و Instagram والمواقع الاجتماعية الأخرى.",
        "features_desc_3": "قم بتقييم الحملات المحتملة والتخطيط لها من خلال التنقل الخاص بالقناة للتفاعل والمحتوى الأفضل أداء."
    }
}
