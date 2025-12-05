"use client";
import React, { useState, useEffect } from "react";
import {
  Zap,
  RefreshCcw,
  LayoutDashboard,
  Smartphone,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const MunjizLanding = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Scroll Effect for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#020617] text-white font-['Cairo'] overflow-x-hidden selection:bg-cyan-500 selection:text-white"
    >
      {/* Import Cairo Font */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800;900&display=swap');
          
          .font-cairo {
            font-family: 'Cairo', sans-serif;
          }

          /* Animations */
          @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          
          @keyframes float-delayed {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(-1deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }

          @keyframes glow-pulse {
            0% { box-shadow: 0 0 10px rgba(6,182,212, 0.2); }
            50% { box-shadow: 0 0 25px rgba(6,182,212, 0.6); }
            100% { box-shadow: 0 0 10px rgba(6,182,212, 0.2); }
          }

          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          
          .animate-float-delayed {
            animation: float-delayed 7s ease-in-out infinite;
          }

          .glass-card {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
          }
          
          .glass-nav {
            background: rgba(2, 6, 23, 0.8);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }

          .neon-text {
            text-shadow: 0 0 10px rgba(34,211,238,0.5);
          }
          
          .bg-grid-pattern {
            background-image: linear-gradient(to right, #1e293b 1px, transparent 1px),
                              linear-gradient(to bottom, #1e293b 1px, transparent 1px);
            background-size: 40px 40px;
            mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
          }
        `}
      </style>

      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-800/20 rounded-full blur-[120px] mix-blend-screen opacity-30"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]"></div>
      </div>

      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "glass-nav py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo Area */}
          <div className="flex items-center gap-3">
            {/* Simulated Logo based on user upload */}
            <div className="w-10 h-10 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-md opacity-60"></div>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/0px-Google_%22G%22_logo.svg.png?20230822192911"
                alt="Munjiz Logo Placeholder"
                className="relative w-full h-full object-contain rounded-full opacity-0" // Hidden actual image, using CSS representation below
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0B1120] rounded-full border border-cyan-500/30">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <span className="text-2xl font-bold tracking-wide text-white">
              منجـز
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-semibold"
            >
              المميزات
            </a>
            <a
              href="#how-it-works"
              className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-semibold"
            >
              كيف يعمل؟
            </a>
            <a
              href="#testimonials"
              className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-semibold"
            >
              آراء العملاء
            </a>
          </div>

          <button className="hidden md:flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-2.5 rounded-full font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all transform hover:scale-105">
            ابدأ الآن مجاناً
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-card absolute top-full left-0 w-full p-4 flex flex-col gap-4 border-t border-white/10">
            <a href="#" className="text-slate-300 p-2">
              المميزات
            </a>
            <a href="#" className="text-slate-300 p-2">
              الأسعار
            </a>
            <button className="bg-cyan-500 text-white py-2 rounded-lg font-bold">
              حمل التطبيق
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content (Right Side) */}
            <div className="lg:w-1/2 text-center lg:text-right space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                متاح الآن لأجهزة iOS و Android
              </div>

              <h1 className="text-4xl lg:text-6xl font-black leading-tight">
                حوّل محادثاتك إلى <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 neon-text">
                  طلبات فورية
                </span>
              </h1>

              <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
                أداة "منجز" تمكّن فريق خدمة العملاء لديك من إنشاء الطلبات في سلة
                مباشرة أثناء المحادثة مع العميل. ودّع التنقل بين التطبيقات وضياع
                الطلبات.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-[#020617] hover:bg-slate-200 px-8 py-4 rounded-xl font-bold transition-all shadow-lg transform hover:-translate-y-1">
                  <Smartphone className="w-5 h-5" />
                  <span>حمل التطبيق</span>
                </button>
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 glass-card hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/10">
                  <ArrowRight className="w-5 h-5" />
                  <span>شاهد الفيديو</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                    <ShoppingBag size={16} />
                  </div>
                  <span className="text-sm font-semibold">متوافق مع سلة</span>
                </div>
                <div className="h-4 w-[1px] bg-slate-700"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-sm font-semibold">تحديث فوري</span>
                </div>
              </div>
            </div>

            {/* Visual Content (Left Side - 3D Phone Composition) */}
            <div className="lg:w-1/2 relative flex justify-center perspective-1000">
              {/* Abstract Floating Elements */}
              <div className="absolute top-0 right-10 w-20 h-20 bg-gradient-to-br from-cyan-500 to-transparent opacity-20 rounded-xl rotate-45 animate-float-delayed backdrop-blur-md border border-white/10 z-0"></div>
              <div className="absolute bottom-20 left-0 w-16 h-16 bg-gradient-to-tl from-blue-600 to-transparent opacity-20 rounded-full animate-float backdrop-blur-md border border-white/10 z-0"></div>

              {/* The Phone Container */}
              <div className="relative w-[300px] h-[600px] bg-[#0B1120] rounded-[3rem] border-8 border-[#1e293b] shadow-[0_0_50px_rgba(6,182,212,0.2)] animate-float z-10 overflow-hidden ring-1 ring-white/10">
                {/* Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-24 bg-black rounded-b-2xl z-20"></div>

                {/* Screen Content */}
                <div className="w-full h-full bg-slate-900 flex flex-col relative">
                  {/* Status Bar */}
                  <div className="h-12 w-full flex justify-between items-center px-6 pt-2">
                    <span className="text-xs text-white">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-white rounded-sm"></div>
                      <div className="w-3 h-2 bg-white rounded-sm"></div>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="px-5 py-3 flex justify-between items-center border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">
                        M
                      </div>
                      <span className="text-sm font-bold">منجز</span>
                    </div>
                    <Menu className="w-5 h-5 text-slate-400" />
                  </div>

                  {/* Chat Interface Simulation */}
                  <div className="flex-1 p-4 space-y-4">
                    {/* Customer Msg */}
                    <div className="flex justify-start">
                      <div className="bg-slate-800 p-3 rounded-2xl rounded-tr-none max-w-[80%] border border-white/5">
                        <p className="text-xs text-slate-300">
                          مرحبا، بدي أطلب العباية السوداء مقاس Medium لو سمحت.
                        </p>
                      </div>
                    </div>

                    {/* Agent Msg */}
                    <div className="flex justify-end">
                      <div className="bg-cyan-900/30 p-3 rounded-2xl rounded-tl-none max-w-[80%] border border-cyan-500/20">
                        <p className="text-xs text-cyan-100">
                          أهلاً بك! ولا يهمك، جاري تسجيل الطلب فوراً.
                        </p>
                      </div>
                    </div>

                    {/* The "Action" - Munjiz Modal Pop */}
                    <div className="mt-8 glass-card p-4 rounded-xl border border-cyan-500/30 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-white">
                            طلب جديد
                          </h3>
                          <p className="text-[10px] text-slate-400">
                            العميل: سارة أحمد
                          </p>
                        </div>
                        <ShoppingBag className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div className="bg-slate-900/50 p-2 rounded-lg mb-3 flex gap-3 items-center">
                        <div className="w-8 h-8 bg-slate-700 rounded-md"></div>
                        <div>
                          <p className="text-[10px] text-white">
                            عباية كلاسيك - M
                          </p>
                          <p className="text-[10px] text-cyan-400">250 ر.س</p>
                        </div>
                      </div>
                      <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-[#020617] text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <span>إرسال إلى سلة</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Tab Bar */}
                  <div className="h-16 glass-nav flex justify-around items-center px-2 pb-2">
                    <MessageCircle className="w-6 h-6 text-cyan-400" />
                    <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center -mt-6 shadow-lg shadow-cyan-500/40">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <LayoutDashboard className="w-6 h-6 text-slate-500" />
                  </div>
                </div>
              </div>

              {/* Floating Glass Cards around Phone */}
              <div className="absolute top-[20%] -left-12 p-3 glass-card rounded-xl animate-float-delayed z-20 hidden md:block border-l-4 border-l-green-400">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold">تم الإنشاء</p>
                    <p className="text-[10px] text-slate-400">
                      رقم الطلب #8922
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[15%] -right-8 p-3 glass-card rounded-xl animate-float z-20 hidden md:block border-r-4 border-r-cyan-400">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <RefreshCcw size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold">مزامنة فورية</p>
                    <p className="text-[10px] text-slate-400">مع متجر سلة</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-blue-900/5 skew-y-3 z-0"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              لماذا تختار <span className="text-cyan-400">منجز</span>؟
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              صمم خصيصاً ليمنح فريق المبيعات وخدمة العملاء القوة والسرعة لإغلاق
              الصفقات دون مغادرة المحادثة.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-300 group">
              <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                <Zap className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">سرعة في الإنجاز</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                لا داعي لنسخ ولصق بيانات العميل يدوياً في لوحة تحكم سلة. منجز
                يقوم بذلك بضغطة زر واحدة.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-600"></div>
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <RefreshCcw className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">ربط متزامن</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                الطلبات التي تنشئها في التطبيق تظهر فوراً في متجرك على سلة، مع
                تحديث المخزون وحالة الطلب تلقائياً.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                <LayoutDashboard className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">تحكم كامل</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                تابع أداء موظفي خدمة العملاء، واعرف من حقق مبيعات أكثر عن طريق
                لوحة تقارير مبسطة داخل التطبيق.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download / CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="glass-card rounded-[3rem] p-10 md:p-20 relative overflow-hidden border border-cyan-500/20">
            {/* Background Glows within card */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-900/20 to-blue-900/20 z-0"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-500/30 rounded-full blur-[80px]"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="md:w-2/3">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  جاهز لمضاعفة مبيعاتك؟
                </h2>
                <p className="text-slate-300 text-lg mb-8 max-w-lg">
                  ابدأ الفترة التجريبية الآن واكتشف كيف يمكن لـ "منجز" تغيير
                  طريقة عمل فريقك بالكامل.
                </p>

                <div className="flex flex-wrap gap-4">
                  {/* App Store Button Style */}
                  <button className="flex items-center gap-3 bg-white text-black px-5 py-3 rounded-xl hover:bg-slate-200 transition-colors">
                    <div className="text-2xl"></div>
                    <div className="text-left leading-tight">
                      <div className="text-[10px] font-semibold">
                        Download on the
                      </div>
                      <div className="text-sm font-bold">App Store</div>
                    </div>
                  </button>

                  {/* Google Play Button Style */}
                  <button className="flex items-center gap-3 glass-card border border-white/20 px-5 py-3 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="text-xl">▶</div>
                    <div className="text-left leading-tight">
                      <div className="text-[10px] uppercase">Get it on</div>
                      <div className="text-sm font-bold">Google Play</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* QR Code Area */}
              <div className="md:w-1/3 flex flex-col items-center">
                <div className="bg-white p-4 rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.3)] transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  {/* Simulated QR Code Pattern */}
                  <div className="w-32 h-32 bg-slate-900 grid grid-cols-6 grid-rows-6 gap-1 p-1">
                    {[...Array(36)].map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          Math.random() > 0.3 ? "bg-white" : "bg-transparent"
                        }`}
                      ></div>
                    ))}
                    {/* QR Eyes */}
                    <div className="absolute top-5 left-5 w-8 h-8 border-4 border-white bg-slate-900"></div>
                    <div className="absolute top-5 right-5 w-8 h-8 border-4 border-white bg-slate-900"></div>
                    <div className="absolute bottom-5 left-5 w-8 h-8 border-4 border-white bg-slate-900"></div>
                  </div>
                </div>
                <p className="mt-4 text-cyan-400 text-sm font-semibold tracking-wider flex items-center gap-2">
                  <Smartphone size={15} />
                  امسح للتحميل
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-[#01040f]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-80">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-[10px] font-bold">
              M
            </div>
            <span className="text-xl font-bold">منجز</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2024 جميع الحقوق محفوظة لتطبيق منجز.
          </div>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <span className="sr-only">Twitter</span>𝕏
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MunjizLanding;
