import React from 'react';

const BRANCHES = [
  {
    n: '01',
    city: 'القاهرة — المهندسين',
    name: 'مركز عيادات ProCare',
    lines: ['ميدان سفنكس، ٧ شارع أحمد عرابي مع شارع جامعة الدول العربية، بجوار بنك QNB، داخل مركز عيادات ProCare Clinics، الدور الأول.'],
    tels: ['01556114002'],
    hours: ['السبت والأربعاء ٤ — ١٠ م', 'الثلاثاء ٧ — ١٠ م', 'الخميس ٤ — ٩ م'],
    map: 'https://maps.app.goo.gl/ZcQfsDnqmRHqXsdV9',
    mapLabel: 'لوكيشن العيادة',
  },
  {
    n: '02',
    city: 'طنطا — شارع البحر',
    name: 'عيادة د. حسين فاروق',
    lines: ['شارع البحر، بجوار مستشفى الجامعة، أعلى مطعم الجعان، الدور الثاني.'],
    tels: ['01553782838', '0403345580'],
    hours: [],
    map: '',
    mapLabel: '',
  },
  {
    n: '03',
    city: 'طنطا — شوبر',
    name: 'عيادة د. حسين فاروق',
    lines: ['قرية شوبر، بجوار صيدلية د. مني، خلف الموقف.'],
    tels: ['01553782838'],
    hours: [],
    map: '',
    mapLabel: '',
  },
];

const SERVICES = [
  ['سونار كامل على البطن والحوض', 'يتضمن سعر الكشف عمل سونار كامل على البطن والحوض، مطبوع بأحدث جهاز سونار.'],
  ['جلسات فصل البلازما', 'للأمراض المناعية الطارئة مثل وهن العضلات الحاد ومتلازمة جوليان باري، بأحدث فلاتر فصل البلازما والبروتوكولات العلاجية.'],
  ['أمراض الكلى والغسيل الكلوي', 'علاج ومتابعة أمراض الكلى والقصور الكلوي، ومتابعة مرضى الغسيل الكلوي، وعلاج أمراض الباطنة.'],
  ['قياس العلامات الحيوية', 'يتضمن سعر الكشف قياس ضغط الدم وضربات القلب ونسبة الأكسجين بالدم وسكر الدم العشوائي لمرضى السكر.'],
];

const CREDS = [
  'ماجستير الأمراض الباطنة',
  'عضو الجمعية المصرية للكلى',
  'مستشفى الساحل التعليمي بالقاهرة',
];

export function App() {
  return (
    <div className="f" dir="rtl">
      <a className="f-skip" href="#branches">تخطَّ إلى الفروع</a>

      <header className="f-top">
        <div className="f-top-in">
          <p className="f-name">د. حسين فاروق</p>
          <p className="f-top-tel">
            <a href="tel:+201556114002" dir="ltr">01556114002</a>
            <span aria-hidden="true">·</span>
            <a href="mailto:HFNEPHROCLINIC@gmail.com" dir="ltr">HFNEPHROCLINIC@gmail.com</a>
          </p>
        </div>
      </header>

      <main>
        <section className="f-hero">
          <div className="f-hero-in">
            <div className="f-hero-txt">
              <p className="f-lab">عيادة الباطنة والسكر وأمراض الكلى</p>
              <h1>د. حسين فاروق</h1>
              <p className="f-title">استشاري أمراض الكلى والباطنة</p>
              <p className="f-slogan">صحتك في صحة كليتك.</p>
              <p className="f-count"><span>ثلاثة فروع</span><span className="f-count-n" dir="ltr">01 / 02 / 03</span></p>
            </div>
            <figure className="f-photo">
              <img src="./assets/doctor.jpg" alt="د. حسين فاروق كما تظهر صورته على الموقع الرسمي للعيادة" width="2060" height="1824" />
              <figcaption>الصورة من الموقع الرسمي للعيادة.</figcaption>
            </figure>
          </div>
        </section>

        <section className="f-branches" id="branches">
          <div className="f-branches-in">
            <h2 className="f-h2">الفروع</h2>
            <ul className="f-list">
              {BRANCHES.map((b) => (
                <li className="f-branch" key={b.n}>
                  <p className="f-bnum" aria-hidden="true">{b.n}</p>
                  <div className="f-bin">
                    <p className="f-city">{b.city}</p>
                    <h3>{b.name}</h3>
                    {b.lines.map((l) => <p className="f-addr" key={l}>{l}</p>)}
                    <p className="f-tels">
                      {b.tels.map((t) => (
                        <a key={t} href={'tel:' + t.replace(/^0/, '+20')} dir="ltr">{t}</a>
                      ))}
                    </p>
                    {b.hours.length > 0 ? (
                      <ul className="f-hours">{b.hours.map((h) => <li key={h}>{h}</li>)}</ul>
                    ) : (
                      <p className="f-unpub">مواعيد هذا الفرع لم تُنشر على الموقع — اسأل على التليفون.</p>
                    )}
                    {b.map ? <p className="f-map"><a href={b.map}>{b.mapLabel} ↗</a></p> : null}
                  </div>
                </li>
              ))}
            </ul>
            <p className="f-note">الحجز بالحضور، والتليفون متاح في مواعيد العمل.</p>
          </div>
        </section>

        <section className="f-services">
          <div className="f-services-in">
            <h2 className="f-h2 f-h2-light">الخدمات</h2>
            <p className="f-lead">الفحص بالسونار ورسم القلب مجاناً مع كشوفات الباطنة والسكر وأمراض الكلى.</p>
            <ul className="f-svc">
              {SERVICES.map(([t, d], i) => (
                <li key={t}>
                  <p className="f-snum" aria-hidden="true">{['١','٢','٣','٤'][i]}</p>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="f-doc">
          <div className="f-doc-in">
            <div>
              <h2 className="f-h2">الطبيب</h2>
              <p className="f-doc-body">استشاري أمراض الكلى والباطنة، ويستقبل المرضى في الفروع الثلاثة. العيادة تعمل منذ أكثر من عشر سنوات، والكشف يشمل السونار والعلامات الحيوية.</p>
            </div>
            <ul className="f-creds">
              {CREDS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </section>

        <section className="f-online">
          <div className="f-online-in">
            <p className="f-lab">الاستشارات الأونلاين</p>
            <p className="f-online-big">الأحد أسبوعياً، ١ — ٣ عصراً</p>
            <p className="f-online-sub">الحجز المسبق عبر صفحة الفيسبوك.</p>
            <p className="f-fb"><a href="https://www.facebook.com/DrHusseinFarouk">صفحة العيادة على فيسبوك ↗</a></p>
          </div>
        </section>
      </main>

      <footer className="f-foot">
        <p>تصميم عرض غير رسمي. البيانات والصورة من الموقع الرسمي للعيادة.</p>
      </footer>
    </div>
  );
}
