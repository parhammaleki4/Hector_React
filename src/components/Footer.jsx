import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <span className="logo-text">Hector</span>
          <p className="footer-description">
            فروشگاه تخصصی ساعت‌های مچی اصل با گارانتی معتبر از سال ۱۳۹۰.
            اصالت کالا، تنوع بی‌نظیر و پشتیبانی ۷ روز هفته، سه اصل اصلی ماست.
          </p>
          <div className="footer-hours">
            <strong>ساعت پاسخگویی:</strong>
            <span>شنبه تا پنجشنبه ۱۰ الی ۱۸</span>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-title">تماس با ما</h3>
          <ul className="footer-contact">
            <li>📍 تهران، خیابان ولیعصر، پلاک ۱۲۳</li>
            <li>📞 ۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>📱 ۰۹۹۹-۱۲۳-۴۵۶۷</li>
            <li>✉️ info@saaatforosh.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© ۱۴۰۴ - تمامی حقوق مادی و معنوی این سایت متعلق به <strong>هکتور</strong> می‌باشد.</p>
        <p>طراحی و توسعه توسط تیم پرهام عبدالمالکی و پژمان سجادی</p>
      </div>
    </footer>
  );
};

export default Footer;