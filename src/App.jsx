// import { useState } from 'react'
// import polaroid from "./assets/polaroid.png";
// import mcDuduk from "./assets/mc_duduk.jpeg";
// import mcDiskusi from "./assets/mc_diskusi.jpeg";
// import mcWmk from "./assets/mc_wmk.jpeg";
// import mcStage from "./assets/mc_stage.jpeg";
// import amli from "./assets/amli.jpeg";
// import psd from "./assets/image (2).png";
// import certFreecodecampPython from './assets/fcc_da.jpeg'
// import certDicodingDataScience from './assets/dcd_ds.jpeg'
// import certAIProductivity from './assets/dcd_ai prak.jpeg'
// import certGenerativeAI from './assets/dcd_genai.jpeg'
// import certIBMSkillsBuild from './assets/ibm.jpeg'
// import sealLogo from './assets/seal.png'
// import kominfoLogo from './assets/kominfo.png'
// import majadigiLogo from './assets/majadigi.png'
// import hmpImage from './assets/humas2.jpeg'
// import wmImage from './assets/wmk all.jpeg'
// import banacleImage from './assets/banacle2.jpeg'
// import { motion } from 'framer-motion'
// import { ArrowDown, BookOpen, Lightbulb, Mail, Linkedin, Github, Instagram, Award, MapPin, Calendar, Sparkles, Users, ShoppingBag, ExternalLink, Database, PieChart, Server, Briefcase, CheckCircle2 } from 'lucide-react'
// import aku2 from './assets/aku8.png'

// const navItems = [
//   { label: 'About', href: '#about' },
//   { label: 'Featured Project', href: '#featured-project' },
//   { label: 'Data Projects', href: '#data-projects' },
//   { label: 'Experience', href: '#experience' },
//   { label: 'Creative & PR', href: '#creative-pr' },
//   { label: 'Skills', href: '#skills' },
//   { label: 'Certifications', href: '#certifications' },
//   { label: 'Contact', href: '#contact' },
// ]

// const dataProjects = [
//   {
//     id: 1,
//     title: 'Social Media Addiction Classification',
//     linkGithub: 'https://github.com/Dianayuww/social-media-addiction-comparative-analysis',
//     linkMedium: 'https://died-iaryyy.medium.com/brain-rot-itu-nyata-aku-buktiin-lewat-data-705-mahasiswa-85ae60721a20',
//     linkJournal: 'https://ejournal.unesa.ac.id/index.php/rapids/article/view/80676',
//     category: 'Machine Learning Research',
//     description:
//       'Classification model comparing Random Forest and XGBoost using three train-test split scenarios and 10-fold Cross Validation to predict social media addiction patterns.',
//     tags: ['Python', 'Machine Learning', 'Random Forest', 'XGBoost', 'Social Media', 'Addiction'],
//     image:
//       'https://media.istockphoto.com/id/1292258619/id/foto/pemuda-memiliki-mata-yang-sakit-dan-lelah-saat-menggunakan-smartphone-saat-berbaring-di-tempat.webp?a=1&b=1&s=612x612&w=0&k=20&c=YevtZ0y1KXkMdNDxq9Lkqk7ASdmOZ8dnMQp2B8gVoUM=',
//     details:
//       'Focused on multiclass classification and behavioral pattern analysis using mental health and user activity indicators.',
//   },
//   {
//     id: 2,
//     title: 'PKM AMLI — Student Innovation & Sustainable Research',
//     linkPublication: 'https://journalmabis.org/mabis/article/view/864/452',
//     buttonText: 'View Publication',
//     category: 'Academic Research',
//     description:
//       'Developed an innovative and sustainable research project for the PKM AMLI initiative, integrating problem-solving methodologies, data-driven analysis, and strategic project implementation.',
//     tags: ['Research', 'Data Analysis', 'Project Management', 'Product Innovation', 'Sustainability'],
//     image: amli,
//     details:
//       'Executed end-to-end project workflows, from initial ideation and feasibility analysis to final presentation and reporting.',
//   },
//   {
//     id: 3,
//     title: 'Sentiment Analysis through Twitter Data Collection on the Palestine-Israel Conflict',
//     linkGithub: 'https://github.com/Dianayuww/israel-palestine-sentiment-analysis',
//     buttonText: 'View Repository',
//     category: 'Sentiment Analysis',
//     description:
//       'Sentiment analysis surrounding the Palestine-Israel conflict by leveraging the Support Vector Machine (SVM) algorithm',
//     tags: ['Sentiment Analysis', 'SVM', 'Israel', 'Palestine'],
//     image:
//       'https://plus.unsplash.com/premium_photo-1708038152579-f7d74634faa5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBhbGVzdGluZSUyMGlzcmFlbHxlbnwwfHwwfHx8MA%3D%3D',
//     details:
//       'Analyzed relationships between life expectancy, smoking rates, and unmet health needs.',
//   },
//   {
//     id: 4,
//     title: 'Sentiment Analysis of Kartu Indonesia Pintar Kuliah (KIPK) Recipients from Tweets on Platform X',
//     linkGithub: 'https://github.com/Dianayuww/Sentiment-Analysis-KIPK-Recipients-based-Tweets-from-X',
//     buttonText: 'View Repository',
//     category: 'Data Mining',
//     description:
//       'Collected data from X platforms and used various sentiment analysis methods to gain deep insight into public opinion.',
//     tags: ['Sentiment analysis', 'NLP', 'Data Mining', 'KIPK'],
//     image:
//       'https://i.pinimg.com/736x/57/40/66/574066348ae0823312e3c7079d99fdc4.jpg',
//     details:
//       'The analysis process includes exploring positive, negative, and neutral sentiments, as well as identifying the main topic that are often discussed related to the program.',
//   },
//   {
//     id: 5,
//     title: 'Strategic Food Commodity Price Forecasting',
//     linkReport: 'https://drive.google.com/file/d/1jdHw_J1MOvLYOCz-cgBFzH1AHKUa-iUi/view?usp=sharing',
//     buttonText: 'View Full Report',
//     category: 'Data Mining',
//     description:
//       'Applied deep learning (LSTM & GRU) and statistical models (Facebook Prophet) to forecast weekly prices of strategic food commodities (Rice, Red Chili, Garlic) in Surabaya using PIHPS BI data. Evaluated models using MAE, RMSE, and MAPE metrics.',
//     tags: ['Time Series', 'Deep Learning', 'LSTM', 'GRU', 'Prophet', 'Python', 'Data Analysis'],
//     image: psd,
//     details:
//       'Evaluated model performance across commodity volatility levels, with LSTM achieving 0.09% MAPE on stable commodities (Rice) and GRU scoring 13.42% MAPE on volatile items (Red Chili).',
//   },
// ];

// const organizationProjects = [
//   {
//     id: 1,
//     title: 'Head of Public Relations Division',
//     organization: 'HMP Sains Data Unesa',
//     image: hmpImage,
//     period: 'Mar 2024 – Feb 2025',
//     description:
//       'Led public relations initiatives, managed organizational communication, created compelling copy, and coordinated publication needs for student association programs.',
//     tags: ['Leadership', 'Communication', 'Event Management', 'Copywriting'],
//   },
//   {
//     id: 2,
//     title: 'Wirausaha Merdeka Batch 3',
//     organization: 'Entrepreneurship Program',
//     image: wmImage,
//     period: 'Sep 2024 – Dec 2024',
//     description:
//       'Participated in an entrepreneurial development program focused on sustainable business models, eco-friendly product development, and practical business implementation.',
//     tags: ['Entrepreneurship', 'Sustainability', 'Business Development', 'Innovation'],
//   },
//   {
//     id: 3,
//     title: 'Banacle - Eco-Friendly Soap Innovation',
//     link: 'https://id.shp.ee/mreSoTB3',
//     organization: 'Sustainability Project',
//     image: banacleImage,
//     period: '2024',
//     description:
//       'Developed Banacle, an innovative eco-friendly soap product made from banana peel waste as part of circular economy implementation.',
//     tags: ['Sustainability', 'Product Innovation', 'Branding', 'Eco-Friendly'],
//     highlight: true,
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 24 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.55 },
// };

// export default function App() {
//   const certificationsBadges = [
//     {
//       title: 'Data Classification and Summarization using IBM Granite',
//       issuer: 'IBM SkillsBuild',
//       year: '2025',
//       link: 'https://www.credly.com/badges/e3016e96-930a-42f0-8497-26adc940d143',
//       logo: 'https://api.iconify.design/logos/ibm.svg',
//     },
//     {
//       title: 'The Basics of Google Cloud Compute',
//       issuer: 'Google Cloud',
//       year: '2025',
//       link: 'https://www.credly.com/badges/dcee461e-681d-4206-bf82-f84625ef378b',
//       logo: 'https://cdn.simpleicons.org/googlecloud/4285F4',
//     },
//     {
//       title: 'Deploy and Manage Applications on Google App Engine',
//       issuer: 'Google Cloud',
//       year: '2025',
//       link: 'https://www.credly.com/badges/428852ea-ce34-4265-94a2-360aa5675243',
//       logo: 'https://cdn.simpleicons.org/googlecloud/4285F4',
//     },
//     {
//       title: 'Intro to SQL',
//       issuer: 'Kaggle',
//       year: '2026',
//       link: 'https://drive.google.com/file/d/1bue_BsLQlxrEfwhZ4m8eSmlnQRCTZWcE/view?usp=sharing',
//       logo: 'https://cdn.simpleicons.org/kaggle/20BEFF',
//     },
//     {
//       title: 'Advanced SQL',
//       issuer: 'Kaggle',
//       year: '2026',
//       link: 'https://drive.google.com/file/d/152TlWq6u4fa8_qFLOTefebq2G1aczlGw/view?usp=sharing',
//       logo: 'https://cdn.simpleicons.org/kaggle/20BEFF',
//     },
//     {
//       title: 'Data Analysis with Python',
//       issuer: 'freeCodeCamp',
//       year: '2025',
//       link: 'https://freecodecamp.org/certification/dianayuww/data-analysis-with-python-v7',
//       logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
//     },
//     {
//       title: 'Machine Learning with Python',
//       issuer: 'freeCodeCamp',
//       year: '2025',
//       link: 'https://freecodecamp.org/certification/dianayuww/machine-learning-with-python-v7',
//       logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
//     },
//     {
//       title: 'Scientific Computing with Python',
//       issuer: 'freeCodeCamp',
//       year: '2025',
//       link: 'https://www.freecodecamp.org/certification/dianayuww/scientific-computing-with-python-v7',
//       logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
//     },
//     {
//       title: 'AWS Cloud Essentials Badge',
//       issuer: 'AWS Training & Certification',
//       year: '2024',
//       link: 'https://www.credly.com/badges/19e1ac4c-20ba-4bbc-983c-830b0632ee86/public_url',
//       logo: 'https://api.iconify.design/logos/aws.svg',
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background text-darkBrown font-sans">
//       <header className="sticky top-0 z-50 border-b border-[#d9c4a6]/50 bg-[#fffaf2cc] backdrop-blur-md">
//         <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
//           <p className="font-serif text-lg md:text-xl font-bold text-[#7b1e3a]">Dian Ayu Fauziah</p>
//           <ul className="hidden md:flex gap-6 text-sm text-mediumBrown font-medium">
//             {navItems.map((item) => (
//               <li key={item.label}>
//                 <a href={item.href} className="hover:text-darkBrown transition">
//                   {item.label}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </header>

//       <main>
//         {/* HERO SECTION */}
//         <section
//           id="home"
//           className="relative min-h-screen overflow-hidden bg-[#fffaf7] px-6 pt-28 text-[#101b33]"
//         >
//           <div className="absolute right-10 top-36 grid grid-cols-8 gap-3 opacity-50">
//             {Array.from({ length: 48 }).map((_, i) => (
//               <span key={i} className="h-1 w-1 rounded-full bg-[#d6a778]" />
//             ))}
//           </div>

//           <span className="absolute left-[28%] top-[23%] text-4xl text-[#d6a778]">✦</span>

//           <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 md:grid-cols-2">
//             <div>
//               <div className="mb-8 flex items-center gap-4">
//                 <p className="text-sm font-semibold uppercase tracking-[0.45em]">
//                   Hello, I’m
//                 </p>
//                 <span className="h-px w-32 bg-[#d6a778]" />
//               </div>

//               <h1 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">
//                 Dian Ayu <br />
//                 <span className="text-[#7b1e3a]">Fauziah</span>
//               </h1>

//               <p className="mt-8 text-sm font-bold uppercase tracking-[0.22em] md:text-base">
//                 Data Analyst
//                 <span className="mx-3 text-[#d6a778]">|</span>
//                 Data Science Graduate
//               </p>

//               <div className="mt-10 h-px w-24 bg-[#d6a778]" />

//               <div className="mt-10 flex flex-wrap gap-5">
//                 <a
//                   href="#featured-project"
//                   className="inline-flex items-center gap-4 rounded-lg bg-[#7b1e3a] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:-translate-y-1 hover:bg-[#101b33]"
//                 >
//                   View Featured Project <span>→</span>
//                 </a>

//                 <a
//                   href="#creative-pr"
//                   className="inline-flex items-center gap-4 rounded-lg border border-[#7b1e3a] px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#7b1e3a] transition hover:-translate-y-1 hover:bg-[#7b1e3a] hover:text-white"
//                 >
//                   Creative Works <span>→</span>
//                 </a>
//               </div>

//               <div className="mt-14 flex items-center gap-3 text-sm text-[#101b33]/70">
//                 <div className="relative h-10 w-6 rounded-full border border-[#7b1e3a]">
//                   <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-[#7b1e3a]" />
//                 </div>
//                 <span>Scroll to explore</span>
//               </div>
//             </div>

//             <div className="relative flex justify-center md:justify-end">
//               <div className="relative h-[620px] w-[560px]">
//                 <div className="absolute bottom-[70px] right-[40px] h-[430px] w-[360px] rounded-t-full rounded-b-[45%] bg-[#e8cbc8]/85 shadow-[0_30px_80px_rgba(123,30,58,0.12)]" />
//                 <div className="absolute bottom-[120px] right-[15px] h-[430px] w-[430px] rounded-full border border-[#d6a778]/80" />
//                 <div className="absolute bottom-0 right-[-170px] h-[260px] w-[760px] rounded-tl-[100%] bg-[#101b33]" />

//                 <img
//                   src={aku2}
//                   alt="Dian Ayu Fauziah"
//                   className="absolute bottom-0 right-[70px] z-30 h-[590px] w-auto object-contain drop-shadow-2xl"
//                 />

//                 <span className="absolute right-[40px] top-[110px] z-20 text-5xl text-[#7b1e3a]">✦</span>
//                 <span className="absolute right-[-10px] top-[160px] z-20 text-4xl text-[#7b1e3a]">✦</span>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ABOUT SECTION */}
//         <section
//           id="about"
//           className="relative overflow-hidden bg-[#fffaf7] px-6 py-24 text-[#101b33]"
//         >
//           <div className="absolute left-10 top-16 text-4xl text-[#d6a778]/80">✦</div>
//           <div className="absolute right-12 top-16 grid grid-cols-7 gap-3 opacity-40">
//             {Array.from({ length: 35 }).map((_, i) => (
//               <span key={i} className="h-1 w-1 rounded-full bg-[#d6a778]" />
//             ))}
//           </div>

//           <div className="mx-auto max-w-7xl">
//             <div className="mb-8">
//               <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#7b1e3a]">
//                 ABOUT ME
//               </p>

//               <h2 className="mt-3 font-serif text-5xl leading-tight text-[#101b33] md:text-6xl">
//                 Data-backed analysis. Strategic execution.
//               </h2>

//               <p className="mt-6 max-w-4xl text-lg leading-relaxed text-[#3f4658]">
//                 I bridge the gap between technical data engineering and business strategy. With hands-on experience in public service dashboards and retail transactional analysis, I ensure data turns into meaningful operational insights.
//               </p>
//             </div>

//             <div className="mt-12 grid gap-6 md:grid-cols-3">
//               <motion.div
//                 {...fadeUp}
//                 className="rounded-3xl border border-[#eadbc8]/80 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//               >
//                 <p className="font-serif text-4xl font-bold text-[#7b1e3a]">01</p>
//                 <h3 className="mt-4 font-bold uppercase tracking-wider text-[#101b33]">
//                   ANALYZE
//                 </h3>
//                 <p className="mt-4 text-sm leading-relaxed text-[#5a6275]">
//                   Cleaning messy datasets, verifying multi-source OPD/Kaggle data, running SQL queries, and discovering trends across sales, profit margin, and customer behavior.
//                 </p>
//               </motion.div>

//               <motion.div
//                 {...fadeUp}
//                 className="rounded-3xl border border-[#eadbc8]/80 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//               >
//                 <p className="font-serif text-4xl font-bold text-[#7b1e3a]">02</p>
//                 <h3 className="mt-4 font-bold uppercase tracking-wider text-[#101b33]">
//                   COMMUNICATE
//                 </h3>
//                 <p className="mt-4 text-sm leading-relaxed text-[#5a6275]">
//                   Designing intuitive Metabase and MS Excel PivotChart dashboards with key performance indicators (KPIs) customized for executive and operational decision-makers.
//                 </p>
//               </motion.div>

//               <motion.div
//                 {...fadeUp}
//                 className="rounded-3xl border border-[#eadbc8]/80 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//               >
//                 <p className="font-serif text-4xl font-bold text-[#7b1e3a]">03</p>
//                 <h3 className="mt-4 font-bold uppercase tracking-wider text-[#101b33]">
//                   EXECUTE
//                 </h3>
//                 <p className="mt-4 text-sm leading-relaxed text-[#5a6275]">
//                   Translating insights into actionable business recommendations—such as pricing adjustments, inventory turnover optimization, and return rate mitigations.
//                 </p>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* FEATURED RECENT PROJECT */}
//         <section id="featured-project" className="px-6 py-24 bg-[#fffaf7]">
//           <div className="mx-auto max-w-7xl">
//             <motion.div {...fadeUp} className="mb-12">
//               <span className="text-sm font-bold uppercase tracking-[0.35em] text-[#7b1e3a]">
//                 FEATURED RECENT PROJECT
//               </span>
//               <h2 className="mt-3 font-serif text-4xl md:text-5xl text-[#101b33]">
//                 Retail Sales & Return Rate Analysis (MS Excel)
//               </h2>
//             </motion.div>

//             <motion.div
//               {...fadeUp}
//               className="overflow-hidden rounded-[2.5rem] border border-[#eadbc8] bg-white p-6 shadow-xl md:p-10"
//             >
//               <div className="grid gap-10 lg:grid-cols-12 items-start">
//                 <div className="lg:col-span-7 space-y-6">
//                   <p className="text-lg leading-relaxed text-[#3f4658]">
//                     End-to-end Excel analytical project: Cleaned a messy raw dataset of <strong>4,310 rows (2020–2024)</strong> down to 4,200 valid records using nested formulas and Text to Columns. Built dynamic PivotTables and an interactive dashboard to isolate Delivered orders and diagnose profit bottlenecks.
//                   </p>

//                   <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 pt-2">
//                     <div className="rounded-2xl border border-[#eadbc8]/80 bg-[#fbf6f0] p-4 text-center">
//                       <p className="text-xs font-semibold uppercase tracking-wider text-mediumBrown">DELIVERED ORDERS</p>
//                       <p className="mt-2 font-serif text-2xl font-bold text-[#101b33]">2,725</p>
//                       <p className="mt-1 text-[11px] text-gray-500">8 invalid flagged</p>
//                     </div>

//                     <div className="rounded-2xl border border-[#eadbc8]/80 bg-[#fbf6f0] p-4 text-center">
//                       <p className="text-xs font-semibold uppercase tracking-wider text-mediumBrown">TOTAL SALES</p>
//                       <p className="mt-2 font-serif text-2xl font-bold text-[#7b1e3a]">153.5M</p>
//                       <p className="mt-1 text-[11px] text-gray-500">Filtered delivered</p>
//                     </div>

//                     <div className="rounded-2xl border border-[#eadbc8]/80 bg-[#fbf6f0] p-4 text-center">
//                       <p className="text-xs font-semibold uppercase tracking-wider text-mediumBrown">PROFIT MARGIN</p>
//                       <p className="mt-2 font-serif text-2xl font-bold text-[#1e6f5c]">18.7%</p>
//                       <p className="mt-1 text-[11px] text-gray-500">Total 28.7M Profit</p>
//                     </div>

//                     <div className="rounded-2xl border border-[#eadbc8]/80 bg-[#fbf6f0] p-4 text-center">
//                       <p className="text-xs font-semibold uppercase tracking-wider text-mediumBrown">RETURN RATE</p>
//                       <p className="mt-2 font-serif text-2xl font-bold text-[#b83b5e]">18.3%</p>
//                       <p className="mt-1 text-[11px] text-gray-500">32.4M total value</p>
//                     </div>
//                   </div>

//                   <div className="pt-4 space-y-3">
//                     <p className="text-sm font-bold uppercase tracking-widest text-[#101b33]">
//                       ↳ KEY BUSINESS FINDINGS & RECOMMENDATIONS
//                     </p>
//                     <ul className="space-y-3 text-sm text-[#3f4658]">
//                       <li className="flex items-start gap-2">
//                         <span className="text-[#7b1e3a] font-bold">•</span>
//                         <span><strong>High Sales ≠ High Profit:</strong> Electronics accounts for 58% of revenue but only 37% of profit (11.9% margin). Furniture earns 39% of total profit on only 26% of sales (28.4% margin).</span>
//                       </li>
//                       <li className="flex items-start gap-2">
//                         <span className="text-[#7b1e3a] font-bold">•</span>
//                         <span><strong>Category Margin Disparity:</strong> Beauty has the highest margin (45.0%), while Groceries has the lowest (7.9%).</span>
//                       </li>
//                       <li className="flex items-start gap-2">
//                         <span className="text-[#7b1e3a] font-bold">•</span>
//                         <span><strong>Sports 2024 Downturn:</strong> Sports sales dropped 40.6% (from 3.83M to 2.27M) due to declining order volume, not returns or cancellations.</span>
//                       </li>
//                       <li className="flex items-start gap-2">
//                         <span className="text-[#7b1e3a] font-bold">•</span>
//                         <span><strong>Concentrated Return Losses:</strong> While return rate is uniform across categories (~18%), returned orders lost ~32.4M in value, with Electronics making up 62% due to high ticket size.</span>
//                       </li>
//                     </ul>
//                   </div>

//                   <div className="pt-4 flex flex-wrap gap-2 items-center">
//                     {['Microsoft Excel', 'PivotTables & PivotCharts', 'Data Cleaning & Audit Log', 'Interactive Slicers'].map(tag => (
//                       <span key={tag} className="rounded-full bg-[#f4e7d5] px-4 py-1.5 text-xs font-semibold text-[#101b33]">
//                         {tag}
//                       </span>
//                     ))}
                    
//                     <a
//                       href="https://github.com/Dianayuww/retail-sales-excel-dashboard"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#7b1e3a] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#101b33]"
//                     >
//                       <Github size={14} /> Repository GitHub ↗
//                     </a>
//                   </div>
//                 </div>

//                 <div className="lg:col-span-5 rounded-3xl bg-[#101b33] p-6 text-white shadow-2xl space-y-6">
//                   <div className="flex items-center justify-between border-b border-white/10 pb-4">
//                     <span className="inline-flex items-center gap-2 text-xs font-medium text-[#d6a778]">
//                       <Briefcase size={14} /> Excel Workbook Preview
//                     </span>
//                     <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-400">
//                       4,200 Rows Cleaned
//                     </span>
//                   </div>

//                   <div className="rounded-2xl bg-white/5 p-4 border border-white/10 space-y-2 text-xs">
//                     <p className="font-semibold text-gray-300">Data Cleaning Log Summary</p>
//                     <ul className="space-y-1.5 text-gray-400">
//                       <li>• 30 fully blank rows → <span className="text-red-400 font-semibold">Removed</span></li>
//                       <li>• 80 duplicate order_ids → <span className="text-red-400 font-semibold">Removed</span></li>
//                       <li>• 11 Gender spellings → <span className="text-emerald-400 font-semibold">Standardized</span></li>
//                       <li>• Quantity = 999 outlier → <span className="text-amber-400 font-semibold">Flagged & Excluded</span></li>
//                     </ul>
//                   </div>

//                   <div className="space-y-3">
//                     <p className="text-xs font-semibold text-gray-300">Dashboard Structure</p>
//                     <div className="grid grid-cols-2 gap-3 text-xs">
//                       <div className="rounded-xl bg-white/5 p-3 border border-white/10">
//                         <p className="text-gray-400">KPI Cards Section</p>
//                         <p className="mt-1 font-semibold text-emerald-400">Delivered & Margin</p>
//                       </div>
//                       <div className="rounded-xl bg-white/5 p-3 border border-white/10">
//                         <p className="text-gray-400">Sales Trend (2020-2024)</p>
//                         <p className="mt-1 font-semibold text-amber-400">PivotChart</p>
//                       </div>
//                       <div className="rounded-xl bg-white/5 p-3 border border-white/10 col-span-2">
//                         <p className="text-gray-400">Category Profit Matrix</p>
//                         <p className="mt-1 font-semibold text-sky-400">Margin Breakdown</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* DATA PROJECTS SECTION */}
//         <section id="data-projects" className="px-6 py-24 bg-[#f8f5f2]">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-12">
//               <span className="text-sm font-bold uppercase tracking-[0.35em] text-[#7b1e3a]">
//                 PORTFOLIO PROJECTS
//               </span>
//               <h2 className="mt-3 font-serif text-4xl md:text-5xl text-[#101b33]">
//                 Data Science & Analytics Projects
//               </h2>
//             </div>

//             <div className="grid gap-8 md:grid-cols-2">
//               {dataProjects.map((project) => {
//                 const targetLink = project.linkPublication || project.linkReport || project.linkGithub;
//                 const buttonLabel = project.buttonText || 'View Repository';

//                 return (
//                   <motion.article
//                     {...fadeUp}
//                     key={project.id}
//                     className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#eadbc8]/60 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7b1e3a]/30 hover:shadow-xl"
//                   >
//                     <div>
//                       <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-[#f4e7d5]/50">
//                         <img
//                           src={project.image}
//                           alt={project.title}
//                           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
//                         <div className="absolute left-4 top-4">
//                           <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#7b1e3a] shadow-sm backdrop-blur-md">
//                             {project.category}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="px-2 pt-6">
//                         <h3 className="font-serif text-2xl font-bold text-[#1f2a44] transition-colors group-hover:text-[#7b1e3a]">
//                           {project.title}
//                         </h3>

//                         <p className="mt-3 text-sm leading-relaxed text-mediumBrown">
//                           {project.description}
//                         </p>

//                         <div className="mt-5 flex flex-wrap gap-1.5">
//                           {project.tags.map((tag) => (
//                             <span
//                               key={tag}
//                               className="rounded-lg bg-[#f8efe3]/80 px-2.5 py-1 text-xs font-medium text-[#1f2a44]"
//                             >
//                               {tag}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="mt-6 px-2 pt-4 border-t border-[#eadbc8]/40">
//                       <p className="text-xs italic leading-relaxed text-[#7b1e3a]/90">
//                         {project.details}
//                       </p>

//                       <div className="mt-4 flex flex-wrap gap-2 pt-1">
//                         {targetLink && (
//                           <a
//                             href={targetLink}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1.5 rounded-full border border-[#1f2a44]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#1f2a44] transition-all hover:bg-[#1f2a44] hover:text-white"
//                           >
//                             <ExternalLink size={14} /> {buttonLabel} ↗
//                           </a>
//                         )}

//                         {project.linkMedium && (
//                           <a
//                             href={project.linkMedium}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1.5 rounded-full border border-[#7b1e3a]/30 bg-[#7b1e3a] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#5e162d]"
//                           >
//                             <BookOpen size={14} /> Read Article ↗
//                           </a>
//                         )}

//                         {project.linkJournal && (
//                           <a
//                             href={project.linkJournal}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1.5 rounded-full border border-[#7b1e3a]/40 bg-[#f8efe3] px-4 py-1.5 text-xs font-semibold text-[#7b1e3a] transition-all hover:bg-[#7b1e3a] hover:text-white"
//                           >
//                             <ExternalLink size={14} /> View Publication ↗
//                           </a>
//                         )}
//                       </div>
//                     </div>
//                   </motion.article>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* EXPERIENCE SECTION (COMPACT & MINIMALIST VERSION) */}
//         <section
//           className="px-6 py-16 bg-gradient-to-br from-[#f8f5f2] via-[#f3e6e0] to-[#efe4d1]"
//           id="experience"
//         >
//           <div className="mx-auto max-w-6xl">
//             <div className="mb-10 text-center">
//               <span className="inline-flex rounded-full border border-[#7b1e3a]/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7b1e3a]">
//                 Professional Journey
//               </span>

//               <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-[#1f2a44]">
//                 What I’ve Been Building
//               </h2>
//             </div>

//             <motion.article
//               {...fadeUp}
//               className="overflow-hidden rounded-3xl border border-[#eadbc8] bg-white/90 p-6 md:p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-md"
//             >
//               <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eadbc8]/60 pb-5">
//                 <div>
//                   <span className="text-xs font-bold uppercase tracking-wider text-[#7b1e3a]">
//                     SEAL (Social Economic Accelerator Lab) × Diskominfo Jawa Timur
//                   </span>
//                   <h3 className="mt-1 font-serif text-2xl md:text-3xl font-bold text-[#1f2a44]">
//                     Data Analyst Intern
//                   </h3>
//                   <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-mediumBrown">
//                     <MapPin size={13} className="text-[#7b1e3a]" />
//                     Surabaya, Indonesia (Hybrid / Onsite)
//                   </p>
//                 </div>

//                 <span className="rounded-full bg-[#f8efe3] border border-[#7b1e3a]/20 px-3.5 py-1 text-xs font-semibold text-[#7b1e3a]">
//                   Feb – Dec 2025
//                 </span>
//               </div>

//               {/* BAR LOGO TIGA ENTITAS (INLINE & COMPACT) */}
//               <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f8efe3]/70 px-6 py-3 border border-[#eadbc8]/50">
//                 <div className="flex items-center gap-4 sm:gap-6">
//                   <img
//                     src={sealLogo}
//                     alt="SEAL Logo"
//                     className="h-8 md:h-9 object-contain opacity-90 transition hover:opacity-100"
//                   />
//                   <span className="text-sm font-bold text-[#7b1e3a]/40">×</span>
//                   <img
//                     src={kominfoLogo}
//                     alt="Diskominfo Jatim Logo"
//                     className="h-9 md:h-11 object-contain opacity-90 transition hover:opacity-100"
//                   />
//                   <span className="text-sm font-bold text-[#7b1e3a]/40">×</span>
//                   <img
//                     src={majadigiLogo}
//                     alt="MajaDigi Super App Logo"
//                     className="h-8 md:h-9 object-contain opacity-90 transition hover:opacity-100"
//                   />
//                 </div>

//                 <a
//                   href="https://majadigi.jatimprov.go.id/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center gap-1.5 rounded-full bg-[#7b1e3a] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#101b33]"
//                 >
//                   Visit MajaDigi <ExternalLink size={12} />
//                 </a>
//               </div>

//               {/* BUSINESS IMPACT METRICS BAR (FULL ENGLISH VERSION) */}
// <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
//   <div className="rounded-xl border border-[#eadbc8]/70 bg-[#fffaf7] p-3 text-center">
//     <p className="text-[11px] font-semibold uppercase tracking-wider text-mediumBrown">OWNERSHIP SCOPE</p>
//     <p className="mt-0.5 font-serif text-lg font-bold text-[#7b1e3a]">PIC 6 Key Sectors</p>
//     <p className="text-[10px] text-gray-500">Health, Finance, Agro, etc.</p>
//   </div>

//   <div className="rounded-xl border border-[#eadbc8]/70 bg-[#fffaf7] p-3 text-center">
//     <p className="text-[11px] font-semibold uppercase tracking-wider text-mediumBrown">DATA PIPELINE</p>
//     <p className="mt-0.5 font-serif text-lg font-bold text-[#1f2a44]">Multi-OPD & BPS</p>
//     <p className="text-[10px] text-gray-500">SQL Queries & Python Cleaning</p>
//   </div>

//   <div className="rounded-xl border border-[#eadbc8]/70 bg-[#fffaf7] p-3 text-center">
//     <p className="text-[11px] font-semibold uppercase tracking-wider text-mediumBrown">EXECUTIVE INITIATIVE</p>
//     <p className="mt-0.5 font-serif text-lg font-bold text-[#1e6f5c]">99-Day Governor Program</p>
//     <p className="text-[10px] text-gray-500">East Java Provincial Government</p>
//   </div>
// </div>
//               {/* BULLET POINTS HIGH-IMPACT (FULL ENGLISH VERSION) */}
// <div className="mt-6 space-y-2.5 text-sm leading-relaxed text-[#3f4658]">
//   <div className="flex items-start gap-2.5">
//     <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#7b1e3a]" />
//     <span>
//       <strong>PIC Public Dashboard (6 Key Sectors):</strong> Spearheaded the design and deployment of interactive public dashboards in Metabase across 6 strategic domains (Healthcare, Finance, Agriculture, Education, Infrastructure, and Industry).
//     </span>
//   </div>

//   <div className="flex items-start gap-2.5">
//     <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#7b1e3a]" />
//     <span>
//       <strong>Data Processing & Integration:</strong> Queried multi-agency OPD databases using SQL (DBeaver/Navicat), performed data cleaning and pipeline validation via Python, and collaborated with Data Scientists to ingest REST APIs via Postman.
//     </span>
//   </div>

//   <div className="flex items-start gap-2.5">
//     <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#7b1e3a]" />
//     <span>
//       <strong>Operational KPI Monitoring:</strong> Validated and visualized public regional trends—including inflation rates, healthcare facility access, and economic performance—to empower data-driven public governance.
//     </span>
//   </div>
// </div>
//               {/* TECH STACK BADGES */}
//               <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-[#eadbc8]/40">
//                 {['SQL (Navicat/DBeaver)', 'Python (Pandas)', 'Metabase', 'Postman API', 'Excel PivotTable', 'Public Data Validation'].map((tech) => (
//                   <span
//                     key={tech}
//                     className="rounded-md bg-[#f8efe3] px-2.5 py-1 text-xs font-medium text-[#1f2a44]"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </motion.article>
//           </div>
//         </section>

//         {/* CREATIVE & PR SECTION */}
//         <section id="creative-pr" className="px-6 py-24 bg-[#fffaf7]">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-16 text-center">
//               <span className="inline-flex rounded-full border border-[#7b1e3a]/20 bg-[#7b1e3a]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7b1e3a]">
//                 ✨ Creative & PR Portfolio
//               </span>
//               <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#101b33]">
//                 Strategic Communication & Innovation
//               </h2>
//               <p className="mx-auto mt-4 max-w-2xl text-mediumBrown">
//                 Combining leadership, public relations, copy strategy, and sustainable product innovation.
//               </p>
//             </div>

//             <div className="grid gap-8 md:grid-cols-3">
//               {organizationProjects.map((work) => (
//                 <motion.article
//                   {...fadeUp}
//                   key={work.id}
//                   className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#eadbc8]/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7b1e3a]/30 hover:shadow-xl ${
//                     work.highlight ? 'ring-2 ring-[#7b1e3a]/30' : ''
//                   }`}
//                 >
//                   <div>
//                     <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-[#f8efe3]">
//                       <img
//                         src={work.image}
//                         alt={work.title}
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
                      
//                       <div className="absolute left-3 top-3 flex flex-wrap gap-2">
//                         <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#7b1e3a] backdrop-blur-md shadow-sm">
//                           {work.period}
//                         </span>
//                         {work.highlight && (
//                           <span className="rounded-full bg-[#7b1e3a] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
//                             Featured
//                           </span>
//                         )}
//                       </div>
//                     </div>

//                     <div className="pt-5 px-1">
//                       <span className="text-xs font-bold uppercase tracking-wider text-[#7b1e3a]">
//                         {work.organization}
//                       </span>
//                       <h3 className="mt-1 font-serif text-2xl font-bold text-[#101b33] transition-colors group-hover:text-[#7b1e3a]">
//                         {work.title}
//                       </h3>
//                       <p className="mt-3 text-sm leading-relaxed text-[#5a6275]">
//                         {work.description}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-6 pt-4 border-t border-[#eadbc8]/50 flex flex-col gap-3">
//                     <div className="flex flex-wrap gap-1.5">
//                       {work.tags.map((tag) => (
//                         <span key={tag} className="rounded-md bg-[#f8efe3] px-2.5 py-1 text-xs font-medium text-[#101b33]">
//                           {tag}
//                         </span>
//                       ))}
//                     </div>

//                     {work.link && (
//                       <a
//                         href={work.link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7b1e3a] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#101b33]"
//                       >
//                         <ShoppingBag size={14} /> Shop Banacle ↗
//                       </a>
//                     )}
//                   </div>
//                 </motion.article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* BEYOND THE NUMBERS SECTION */}
//         <section
//           id="communication"
//           className="bg-[#fffaf7] px-6 py-24 border-t border-[#eadbc8]/50"
//         >
//           <div className="mx-auto max-w-7xl">
//             <div className="grid gap-10 lg:grid-cols-12 items-center mb-16">
//               <div className="lg:col-span-7">
//                 <p className="text-xs font-bold uppercase tracking-[0.45em] text-[#7b1e3a]">
//                   BEYOND THE NUMBERS
//                 </p>

//                 <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-tight text-[#1f2a44]">
//                   Speaking, Leading, <br /> & Connecting
//                 </h2>

//                 <p className="mt-5 text-base md:text-lg leading-relaxed text-[#5a6275] max-w-2xl">
//                   Through public speaking, moderating, event handling, and cross-functional team collaboration, 
//                   I bridge technical insights with human connection—turning data and ideas into meaningful experiences.
//                 </p>

//                 <div className="mt-8 flex flex-wrap gap-3">
//                   <span className="rounded-full border border-[#7b1e3a]/20 bg-[#f8efe3] px-4 py-2 text-xs font-semibold text-[#7b1e3a]">
//                     🎙️ Public Speaking & MC
//                   </span>
//                   <span className="rounded-full border border-[#7b1e3a]/20 bg-[#f8efe3] px-4 py-2 text-xs font-semibold text-[#7b1e3a]">
//                     🤝 Event Moderating
//                   </span>
//                   <span className="rounded-full border border-[#7b1e3a]/20 bg-[#f8efe3] px-4 py-2 text-xs font-semibold text-[#7b1e3a]">
//                     👥 Team Leadership & PR
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className="relative border-t-2 border-[#c8a27a]/60 pt-16">
//               <div className="flex flex-wrap items-start justify-center gap-6 md:gap-10">
//                 <div className="group relative transition-all duration-300 hover:-translate-y-3 hover:rotate-0">
//                   <div className="absolute left-1/2 top-[-40px] h-10 w-[2px] -translate-x-1/2 bg-[#c8a27a]" />
//                   <div className="relative rounded-sm bg-white p-3 shadow-xl border border-[#eadbc8]/60 rotate-[-4deg]">
//                     <img
//                       src={mcDuduk}
//                       alt="MC Duduk Session"
//                       className="h-[250px] w-[200px] object-cover rounded-sm"
//                     />
//                     <div className="mt-3 text-center">
//                       <p className="font-serif text-sm font-bold text-[#1f2a44]">Master of Ceremonies</p>
//                       <p className="text-[11px] text-[#7b1e3a]">Formal Event Host</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="group relative mt-8 transition-all duration-300 hover:-translate-y-3 hover:rotate-0">
//                   <div className="absolute left-1/2 top-[-72px] h-18 w-[2px] -translate-x-1/2 bg-[#c8a27a]" />
//                   <div className="relative rounded-sm bg-white p-3 shadow-xl border border-[#eadbc8]/60 rotate-[5deg]">
//                     <img
//                       src={mcWmk}
//                       alt="WMK Program"
//                       className="h-[280px] w-[220px] object-cover rounded-sm"
//                     />
//                     <div className="mt-3 text-center">
//                       <p className="font-serif text-sm font-bold text-[#1f2a44]">WMK Batch 3 Showcase</p>
//                       <p className="text-[11px] text-[#7b1e3a]">Presentation & Pitching</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="group relative transition-all duration-300 hover:-translate-y-3 hover:rotate-0">
//                   <div className="absolute left-1/2 top-[-40px] h-10 w-[2px] -translate-x-1/2 bg-[#c8a27a]" />
//                   <div className="relative rounded-sm bg-white p-3 shadow-xl border border-[#eadbc8]/60 rotate-[-3deg]">
//                     <img
//                       src={mcDiskusi}
//                       alt="Discussion Forum"
//                       className="h-[240px] w-[200px] object-cover rounded-sm"
//                     />
//                     <div className="mt-3 text-center">
//                       <p className="font-serif text-sm font-bold text-[#1f2a44]">Moderator & Speaker</p>
//                       <p className="text-[11px] text-[#7b1e3a]">Public Discussion</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="group relative mt-6 transition-all duration-300 hover:-translate-y-3 hover:rotate-0">
//                   <div className="absolute left-1/2 top-[-64px] h-16 w-[2px] -translate-x-1/2 bg-[#c8a27a]" />
//                   <div className="relative rounded-sm bg-white p-3 shadow-xl border border-[#eadbc8]/60 rotate-[4deg]">
//                     <img
//                       src={mcStage}
//                       alt="Stage MC"
//                       className="h-[270px] w-[210px] object-cover rounded-sm"
//                     />
//                     <div className="mt-3 text-center">
//                       <p className="font-serif text-sm font-bold text-[#1f2a44]">Stage Director & MC</p>
//                       <p className="text-[11px] text-[#7b1e3a]">Grand Event Handling</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* TECHNICAL SKILLS & TOOLS */}
//         <section
//           id="skills"
//           className="relative overflow-hidden bg-[#fffaf7] px-6 py-24 text-[#101b33]"
//         >
//           <div className="mx-auto max-w-7xl">
//             <motion.div {...fadeUp} className="mb-14">
//               <p className="text-sm font-bold uppercase tracking-[0.4em] text-[#7b1e3a]">
//                 CAPABILITIES
//               </p>
//               <h2 className="mt-3 font-serif text-4xl md:text-6xl">
//                 Technical Skills & Tools
//               </h2>
//             </motion.div>

//             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//               <div className="rounded-3xl border border-[#eadbc8] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8efe3] text-[#7b1e3a]">
//                   <Database size={24} />
//                 </div>
//                 <h3 className="font-serif text-2xl font-bold text-[#101b33] mb-4">
//                   Data Analysis & SQL
//                 </h3>
//                 <ul className="space-y-3 text-sm text-[#3f4658]">
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" className="h-4 w-4" alt="SQL" />
//                     <span>Advanced SQL (Kaggle Certified)</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" className="h-4 w-4" alt="Python" />
//                     <span>Python (Pandas, NumPy)</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/microsoftexcel.svg" className="h-4 w-4" alt="Excel" />
//                     <span>MS Excel (Pivot, VLOOKUP)</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>Data Cleaning & Validation</span>
//                   </li>
//                 </ul>
//               </div>

//               <div className="rounded-3xl border border-[#eadbc8] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8efe3] text-[#7b1e3a]">
//                   <PieChart size={24} />
//                 </div>
//                 <h3 className="font-serif text-2xl font-bold text-[#101b33] mb-4">
//                   Data Visualization
//                 </h3>
//                 <ul className="space-y-3 text-sm text-[#3f4658]">
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/metabase.svg" className="h-4 w-4" alt="Metabase" />
//                     <span>Metabase Public Dashboards</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/microsoftexcel.svg" className="h-4 w-4" alt="Excel" />
//                     <span>MS Excel Interactive Dashboards</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/tableau.svg" className="h-4 w-4" alt="Tableau" />
//                     <span>Tableau & Looker Studio</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>Executive Reporting</span>
//                   </li>
//                 </ul>
//               </div>

//               <div className="rounded-3xl border border-[#eadbc8] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8efe3] text-[#7b1e3a]">
//                   <Server size={24} />
//                 </div>
//                 <h3 className="font-serif text-2xl font-bold text-[#101b33] mb-4">
//                   Database & Pipeline
//                 </h3>
//                 <ul className="space-y-3 text-sm text-[#3f4658]">
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" className="h-4 w-4" alt="PostgreSQL" />
//                     <span>DBeaver & PostgreSQL</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/postman.svg" className="h-4 w-4" alt="Postman" />
//                     <span>Postman API Endpoint Testing</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>AWS Glue ETL Concepts</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" className="h-4 w-4" alt="Git" />
//                     <span>Jupyter & Git / GitHub</span>
//                   </li>
//                 </ul>
//               </div>

//               <div className="rounded-3xl border border-[#eadbc8] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8efe3] text-[#7b1e3a]">
//                   <Briefcase size={24} />
//                 </div>
//                 <h3 className="font-serif text-2xl font-bold text-[#101b33] mb-4">
//                   Business & Soft Skills
//                 </h3>
//                 <ul className="space-y-3 text-sm text-[#3f4658]">
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>COGS & Pricing Analysis</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>Retail Inventory & Return KPI</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>Public Relations Lead (HMP)</span>
//                   </li>
//                   <li className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-[#7b1e3a]" />
//                     <span>Stakeholder Presentation</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* CERTIFICATIONS SECTION */}
//         <section id="certifications" className="bg-[#fffaf7] px-6 py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-10">
//               <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7b1e3a]">
//                 CONTINUOUS LEARNING
//               </p>
//               <h2 className="mt-2 font-serif text-3xl font-bold text-[#1f2a44] md:text-4xl">
//                 Certifications & Badges
//               </h2>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               {certificationsBadges.map((cert) => (
//                 <a
//                   key={cert.title}
//                   href={cert.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group flex items-center justify-between rounded-2xl border border-[#eadbc8]/70 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7b1e3a]/40 hover:shadow-md"
//                 >
//                   <div className="flex items-center gap-3.5">
//                     <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#fffaf7] p-2 border border-[#eadbc8]/50">
//                       <img
//                         src={cert.logo}
//                         alt={cert.issuer}
//                         className="h-full w-full object-contain"
//                       />
//                     </div>

//                     <div className="pr-2">
//                       <h3 className="font-serif text-sm font-bold text-[#1f2a44] transition-colors group-hover:text-[#7b1e3a] line-clamp-1">
//                         {cert.title}
//                       </h3>
//                       <p className="text-[11px] font-medium text-mediumBrown">
//                         {cert.issuer} • <span className="text-[#7b1e3a]">{cert.year}</span>
//                       </p>
//                     </div>
//                   </div>

//                   <span className="text-xs font-bold text-[#7b1e3a]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#7b1e3a]">
//                     ↗
//                   </span>
//                 </a>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* CONTACT SECTION */}
//         <section id="contact" className="px-6 py-20 bg-darkBrown text-cream">
//           <div className="mx-auto max-w-4xl text-center">
//             <h2 className="font-serif text-4xl md:text-5xl">
//               Let’s Build Meaningful Projects Together.
//             </h2>

//             <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm">
//               <a
//                 className="inline-flex items-center gap-2 hover:opacity-80"
//                 href="mailto:dianayufauziahh@gmail.com"
//               >
//                 <Mail size={16} />
//                 dianayufauziahh@gmail.com
//               </a>

//               <a
//                 className="inline-flex items-center gap-2 hover:opacity-80"
//                 href="https://www.linkedin.com/in/dian-ayu-fauziah-986708311/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <Linkedin size={16} />
//                 linkedin.com/in/dian-ayu-fauziah
//               </a>

//               <a
//                 className="inline-flex items-center gap-2 hover:opacity-80"
//                 href="https://github.com/Dianayuww"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <Github size={16} />
//                 GitHub
//               </a>

//               <a
//                 className="inline-flex items-center gap-2 hover:opacity-80"
//                 href="https://died-iaryyy.medium.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <BookOpen size={16} />
//                 Medium
//               </a>
//             </div>

//             <div className="mt-4 text-sm text-cream/85">
//               Phone: +62 85184665784
//             </div>
//           </div>
//         </section>
//       </main>

//       <footer className="bg-darkBrown/95 py-6 text-center text-xs text-cream/85">
//         © 2026 Dian Ayu Fauziah — Multidisciplinary Portfolio
//       </footer>
//     </div>
//   )
// }

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Mail,
  Linkedin,
  Github,
  MapPin,
  ShoppingBag,
  ExternalLink,
  Database,
  PieChart,
  Server,
  Briefcase,
  CheckCircle2,
  ArrowUpRight,
  ZoomIn,
  X,
  Phone,
} from 'lucide-react'

import profileDusty from './assets/profile_dusty.jpeg'
import hrDashboardP1 from './assets/Attrition Employee Analysis_pages-to-jpg-0001.jpg'
import hrDashboardP2 from './assets/Attrition Employee Analysis_pages-to-jpg-0002.jpg'
import mcDuduk from './assets/mc_duduk.jpeg'
import mcDiskusi from './assets/mc_diskusi.jpeg'
import mcWmk from './assets/mc_wmk.jpeg'
import mcStage from './assets/mc_stage.jpeg'
import amli from './assets/amli.jpeg'
import psd from './assets/image (2).png'
import sealLogo from './assets/seal.png'
import kominfoLogo from './assets/kominfo.png'
import majadigiLogo from './assets/majadigi.png'
import hmpImage from './assets/humas2.jpeg'
import wmImage from './assets/wmk all.jpeg'
import banacleImage from './assets/banacle2.jpeg'
// Tambahkan file PNG transparan foto duduk lo di src/assets/
import connectSitting from './assets/connect_sitting.png'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Featured', href: '#featured-projects' },
  { label: 'Research', href: '#data-projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const dataProjects = [
  {
    id: '01',
    title: 'Strategic Food Commodity Price Forecasting',
    category: 'Time Series · Deep Learning',
    description:
      'Benchmarked LSTM, GRU, and Facebook Prophet to forecast weekly Surabaya prices for rice, red chili, and garlic using PIHPS BI data (2020–2025).',
    outcome: 'LSTM achieved 0.09% MAPE on rice; GRU achieved 13.42% MAPE on red chili.',
    tags: ['Python', 'LSTM', 'GRU', 'Prophet', 'PIHPS BI'],
    image: psd,
    links: [
      {
        label: 'Full Report',
        href: 'https://drive.google.com/file/d/1jdHw_J1MOvLYOCz-cgBFzH1AHKUa-iUi/view?usp=sharing',
      },
    ],
  },
  {
    id: '02',
    title: 'Social Media Addiction Level Classification',
    category: 'Undergraduate Thesis · ML',
    description:
      'Multiclass classification comparing Random Forest and XGBoost across three split scenarios and Stratified 10-Fold Cross-Validation on 705 student records.',
    outcome: '98.58% best test accuracy; strong negative correlation (-0.95) with mental health score.',
    tags: ['Python', 'XGBoost', 'Random Forest', 'Scikit-learn'],
    image:
      'https://media.istockphoto.com/id/1292258619/id/foto/pemuda-memiliki-mata-yang-sakit-dan-lelah-saat-menggunakan-smartphone-saat-berbaring-di-tempat.webp?a=1&b=1&s=612x612&w=0&k=20&c=YevtZ0y1KXkMdNDxq9Lkqk7ASdmOZ8dnMQp2B8gVoUM=',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/Dianayuww/social-media-addiction-comparative-analysis',
      },
      {
        label: 'Medium Article',
        href: 'https://died-iaryyy.medium.com/brain-rot-itu-nyata-aku-buktiin-lewat-data-705-mahasiswa-85ae60721a20',
      },
      {
        label: 'Journal',
        href: 'https://ejournal.unesa.ac.id/index.php/rapids/article/view/80676',
      },
    ],
  },
  {
    id: '03',
    title: 'Financial Risk Assessment at PT Pertamina (PKM AMLI)',
    category: 'Published Research · Finance',
    description:
      'End-to-end financial risk and feasibility modeling (2012–2023) applying Monte Carlo simulation, sensitivity analysis, OLS regression, and Altman Z-Score.',
    outcome: 'Published in Manajemen dan Bisnis (MABIS Journal, Vol. 24, No. 1, 2025).',
    tags: ['Monte Carlo', 'Altman Z-Score', 'OLS', 'Risk Analysis'],
    image: amli,
    links: [
      {
        label: 'Publication',
        href: 'https://journalmabis.org/mabis/article/view/864/452',
      },
    ],
  },
  {
    id: '04',
    title: 'Sentiment Analysis of KIP-K Recipients on Platform X',
    category: 'NLP · Data Mining',
    description:
      'Collected ~4,000 public tweets regarding the KIP-K scholarship program and compared LSTM, GRU, and BiLSTM architectures with word embeddings.',
    outcome: 'Highest accuracy of 79.5% achieved using BiLSTM + GloVe.',
    tags: ['Python', 'NLP', 'BiLSTM', 'GloVe'],
    image:
      'https://i.pinimg.com/736x/57/40/66/574066348ae0823312e3c7079d99fdc4.jpg',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/Dianayuww/Sentiment-Analysis-KIPK-Recipients-based-Tweets-from-X',
      },
    ],
  },
  {
    id: '05',
    title: 'Palestine–Israel Conflict Public Sentiment',
    category: 'NLP · Sentiment Analysis',
    description:
      'Preprocessed Twitter/X discourse via NLP pipelines and evaluated Support Vector Machine (SVM) classification to map sentiment polarity.',
    outcome: 'Mapped positive, negative, and neutral public narrative drivers.',
    tags: ['Python', 'SVM', 'NLP', 'Text Mining'],
    image:
      'https://plus.unsplash.com/premium_photo-1708038152579-f7d74634faa5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBhbGVzdGluZSUyMGlzcmFlbHxlbnwwfHwwfHx8MA%3D%3D',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/Dianayuww/israel-palestine-sentiment-analysis',
      },
    ],
  },
]

const organizationProjects = [
  {
    id: 1,
    title: 'Head of Public Relations',
    organization: 'HMP Sains Data UNESA',
    image: hmpImage,
    period: 'Mar 2024 – Feb 2025',
    description:
      'Led a 7-member team managing organizational communications, copywriting, social media, and external media partnerships.',
  },
  {
    id: 2,
    title: 'Wirausaha Merdeka Batch 3',
    organization: 'Universitas Ciputra',
    image: wmImage,
    period: 'Sep 2024 – Dec 2024',
    description:
      'Conducted market research and consumer preference testing for an eco-friendly circular economy product; pitched at Demo Day.',
  },
  {
    id: 3,
    title: 'Banacle — Eco-Friendly Soap',
    link: 'https://id.shp.ee/mreSoTB3',
    organization: 'Sustainability Project',
    image: banacleImage,
    period: '2024',
    description:
      'Developed sustainable soap from banana peel waste, handling product concept, branding, and e-commerce storefront.',
  },
]

const certificationsBadges = [
  {
    title: 'Advanced SQL',
    issuer: 'Kaggle',
    year: '2026',
    link: 'https://drive.google.com/file/d/152TlWq6u4fa8_qFLOTefebq2G1aczlGw/view?usp=sharing',
    logo: 'https://cdn.simpleicons.org/kaggle/20BEFF',
  },
  {
    title: 'Intro to SQL',
    issuer: 'Kaggle',
    year: '2026',
    link: 'https://drive.google.com/file/d/1bue_BsLQlxrEfwhZ4m8eSmlnQRCTZWcE/view?usp=sharing',
    logo: 'https://cdn.simpleicons.org/kaggle/20BEFF',
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'freeCodeCamp',
    year: '2025',
    link: 'https://freecodecamp.org/certification/dianayuww/data-analysis-with-python-v7',
    logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
  },
  {
    title: 'Machine Learning with Python',
    issuer: 'freeCodeCamp',
    year: '2025',
    link: 'https://freecodecamp.org/certification/dianayuww/machine-learning-with-python-v7',
    logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
  },
  {
    title: 'Scientific Computing with Python',
    issuer: 'freeCodeCamp',
    year: '2025',
    link: 'https://www.freecodecamp.org/certification/dianayuww/scientific-computing-with-python-v7',
    logo: 'https://cdn.simpleicons.org/freecodecamp/0A0A23',
  },
  {
    title: 'Data Classification using IBM Granite',
    issuer: 'IBM SkillsBuild',
    year: '2025',
    link: 'https://www.credly.com/badges/e3016e96-930a-42f0-8497-26adc940d143',
    logo: 'https://api.iconify.design/logos/ibm.svg',
  },
  {
    title: 'The Basics of Google Cloud Compute',
    issuer: 'Google Cloud',
    year: '2025',
    link: 'https://www.credly.com/badges/dcee461e-681d-4206-bf82-f84625ef378b',
    logo: 'https://cdn.simpleicons.org/googlecloud/4285F4',
  },
  {
    title: 'Deploy & Manage on Google App Engine',
    issuer: 'Google Cloud',
    year: '2025',
    link: 'https://www.credly.com/badges/428852ea-ce34-4265-94a2-360aa5675243',
    logo: 'https://cdn.simpleicons.org/googlecloud/4285F4',
  },
  {
    title: 'AWS Cloud Essentials Badge',
    issuer: 'AWS Training & Certification',
    year: '2024',
    link: 'https://www.credly.com/badges/19e1ac4c-20ba-4bbc-983c-830b0632ee86/public_url',
    logo: 'https://api.iconify.design/logos/aws.svg',
  },
]

const skillCategories = [
  {
    icon: <Database size={18} />,
    title: 'Analysis & SQL',
    items: [
      { label: 'SQL (PostgreSQL, MySQL)', logo: 'https://cdn.simpleicons.org/postgresql/5B7C99' },
      { label: 'Python (Pandas, NumPy)', logo: 'https://cdn.simpleicons.org/python/5B7C99' },
      { label: 'MS Excel (Pivot, XLOOKUP)', logo: 'https://cdn.simpleicons.org/microsoftexcel/5B7C99' },
      { label: 'Data Cleaning & Audit', logo: null },
    ],
  },
  {
    icon: <PieChart size={18} />,
    title: 'BI & Visualization',
    items: [
      { label: 'Power BI (Power Query, DAX)', logo: 'https://cdn.simpleicons.org/powerbi/5B7C99' },
      { label: 'Metabase Dashboards', logo: 'https://cdn.simpleicons.org/metabase/5B7C99' },
      { label: 'Tableau & Looker Studio', logo: 'https://cdn.simpleicons.org/tableau/5B7C99' },
      { label: 'Executive KPI Reporting', logo: null },
    ],
  },
  {
    icon: <Server size={18} />,
    title: 'Pipeline & ML',
    items: [
      { label: 'DBeaver & Navicat', logo: 'https://cdn.simpleicons.org/dbeaver/5B7C99' },
      { label: 'Postman REST APIs', logo: 'https://cdn.simpleicons.org/postman/5B7C99' },
      { label: 'Scikit-learn, XGBoost', logo: 'https://cdn.simpleicons.org/scikitlearn/5B7C99' },
      { label: 'Prophet, LSTM & GRU', logo: null },
    ],
  },
  {
    icon: <Briefcase size={18} />,
    title: 'Domain & Soft Skills',
    items: [
      { label: 'Retail Margin & Return KPI', logo: null },
      { label: 'COGS & Pricing Analysis', logo: null },
      { label: 'Public Relations Lead', logo: null },
      { label: 'Stakeholder Storytelling', logo: null },
    ],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5 },
}

export default function App() {
  const [hrPage, setHrPage] = useState('overview')
  const [zoomOpen, setZoomOpen] = useState(false)

  const currentHrImg = hrPage === 'overview' ? hrDashboardP1 : hrDashboardP2
  const currentHrAlt =
    hrPage === 'overview'
      ? 'HR Employee Attrition Dashboard Page 1 - Overview'
      : 'HR Employee Attrition Dashboard Page 2 - Diagnostics & Action Plan'

  useEffect(() => {
    if (!zoomOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomOpen])

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#1E2B38] font-sans selection:bg-[#5B7C99]/20 selection:text-[#1E2B38]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#5B7C99]/20 bg-[#FBFBF9]/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-serif text-lg font-bold tracking-tight text-[#1E2B38]">
            Dian Ayu F. <span className="font-sans text-xs font-medium text-[#5B7C99]">· Data Analyst</span>
          </a>
          <ul className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] text-[#4B5563]">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition hover:text-[#5B7C99]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-sm bg-[#5B7C99] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1E2B38]"
          >
            Connect
          </a>
        </nav>
      </header>

      <main>
        {/* 01 · HERO (CENTERED EDITORIAL MASTHEAD + SOFT FADE PHOTO & ACCENTS) */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-[#5B7C99]/20 bg-gradient-to-b from-[#FBFBF9] via-[#F4F7FA] to-[#EBF1F6]/80 px-6 py-16 md:py-24"
        >
          {/* Hiasan dot tipis di pojok kanan atas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 top-10 hidden grid-cols-5 gap-2.5 opacity-35 md:grid"
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="h-1 w-1 rounded-full bg-[#5B7C99]" />
            ))}
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div className="flex flex-col items-center text-center space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#5B7C99]">
                Dian Ayu Fauziah · Data Analyst
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-[1.1] text-[#1E2B38] sm:text-6xl">
                Clarity out of complexity, built for{' '}
                <span className="italic text-[#5B7C99]">decisions.</span>
              </h1>
            </div>

            <div className="mt-12 grid items-center gap-10 md:grid-cols-12">
              {/* FOTO NYATU + HIASAN MINIMAL */}
              <div className="md:col-span-4 mx-auto w-full max-w-[270px]">
                <div className="relative">
                  {/* Offset arch tipis di belakang */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-2.5 -top-2.5 h-full w-full rounded-t-full border border-[#5B7C99]/40"
                  />

                  {/* Aksen sparkle kecil */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-4 top-6 z-20 text-lg text-[#5B7C99]"
                  >
                    ✦
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 bottom-10 z-20 text-xs text-[#B85D43]"
                  >
                    ✦
                  </span>

                  {/* Frame melengkung + fade bawah biar putihnya melebur */}
                  <div className="relative overflow-hidden rounded-t-full bg-[#EBF1F6] pt-3">
                    <img
                      src={profileDusty}
                      alt="Dian Ayu Fauziah"
                      style={{
                        WebkitMaskImage:
                          'linear-gradient(to bottom, black 72%, transparent 100%)',
                        maskImage:
                          'linear-gradient(to bottom, black 72%, transparent 100%)',
                      }}
                      className="aspect-square w-full object-cover object-top mix-blend-multiply"
                    />
                  </div>

                  {/* Garis caption tipis ala blueprint */}
                  <div className="mt-2 flex items-center justify-between border-t border-[#5B7C99]/30 pt-2 text-[10px] font-mono uppercase tracking-wider text-[#5B7C99]">
                    <span>S.Si.D. · 3.70</span>
                    <span>DATA ANALYST · 2026</span>
                  </div>
                </div>
              </div>

              {/* TEKS & CTA */}
              <div className="md:col-span-8 space-y-5 md:pl-4">
                <p className="text-sm leading-relaxed text-[#4B5563] md:text-base">
                  S.Si.D. who prioritizes data quality before visualization; cleaning and validating records in
                  SQL and Python so Power BI dashboards and public reports produce reliable insights and
                  recommendations.
                </p>

                <div className="flex flex-wrap gap-2.5 text-xs font-medium text-[#1E2B38]">
                  {['SQL (PostgreSQL / MySQL)', 'Python (Pandas)', 'Power BI & DAX', 'MS Excel', 'Metabase'].map(
                    (pill) => (
                      <span
                        key={pill}
                        className="border border-[#5B7C99]/30 bg-white/80 px-3 py-1"
                      >
                        {pill}
                      </span>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#featured-projects"
                    className="inline-flex items-center gap-1.5 bg-[#1E2B38] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#5B7C99]"
                  >
                    View Case Studies <ArrowUpRight size={14} />
                  </a>
                  <a
                    href="#contact"
                    className="border border-[#5B7C99]/50 bg-white/80 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#1E2B38] transition hover:border-[#5B7C99] hover:text-[#5B7C99]"
                  >
                    Get in Touch
                  </a>
                  <a
                    href="https://github.com/Dianayuww"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[#5B7C99] pb-0.5 text-xs font-semibold uppercase tracking-widest text-[#5B7C99] transition hover:text-[#1E2B38]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · ABOUT & APPROACH (HAIRLINE EDITORIAL) */}
        <section id="about" className="border-t border-[#5B7C99]/20 bg-[#F2F5F8]/60 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeUp} className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                  01 · Approach
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-[#1E2B38] md:text-4xl">
                  Data is only valuable when it answers real operational questions.
                </h2>
              </div>

              <div className="md:col-span-7 grid gap-8 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Audit & Cleanse',
                    desc: 'Validating multi-source OPD/BPS inputs, resolving duplicates & outliers, and building clean SQL schemas.',
                  },
                  {
                    num: '02',
                    title: 'Analyze & Model',
                    desc: 'Identifying margin bottlenecks, cohort risks, and trends using Python, DAX, and time-series forecasting.',
                  },
                  {
                    num: '03',
                    title: 'Communicate',
                    desc: 'Designing calm, decision-ready Power BI, Metabase, and Excel dashboards for non-technical stakeholders.',
                  },
                ].map((step) => (
                  <div key={step.num} className="border-t-2 border-[#5B7C99]/40 pt-4">
                    <p className="font-mono text-xs font-semibold text-[#5B7C99]">{step.num}</p>
                    <h3 className="mt-2 font-serif text-lg font-bold text-[#1E2B38]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 03 · FEATURED CASE STUDIES (POWER BI HR + EXCEL RETAIL) */}
        <section id="featured-projects" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <motion.div
              {...fadeUp}
              className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#5B7C99]/30 pb-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                  02 · Featured Case Studies
                </p>
                <h2 className="mt-2 font-serif text-4xl text-[#1E2B38]">
                  Applied Business Intelligence
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#4B5563]">
                Selected end-to-end projects translating messy operational datasets into executive KPIs and actionable recommendations.
              </p>
            </motion.div>

            {/* FEATURED 01: HR EMPLOYEE ATTRITION (POWER BI) */}
            <motion.article
              {...fadeUp}
              className="grid gap-10 border-b border-[#5B7C99]/25 pb-16 lg:grid-cols-12 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-mono font-semibold text-[#5B7C99]">CASE 01</span>
                  <span className="text-[#5B7C99]/40">•</span>
                  <span className="bg-[#5B7C99] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    New · Power BI
                  </span>
                  <span className="text-[#4B5563]">People Analytics · Independent Project</span>
                </div>

                <h3 className="font-serif text-3xl text-[#1E2B38] md:text-4xl">
                  HR Employee Attrition &amp; Retention Monitor
                </h3>

                <p className="text-sm leading-relaxed text-[#4B5563]">
                  Two-page interactive executive dashboard analyzing <strong>1,470 employee records</strong> using Power Query, DAX measures, Decomposition Tree, and Key Influencers to isolate high-risk attrition cohorts and guide retention strategy.
                </p>

                <div className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-4 tabular-nums">
                  {[
                    { label: 'Attrition Rate', value: '16.1%', alert: true },
                    { label: 'Overtime Exit', value: '30.5%', alert: true },
                    { label: 'First-Year Exit', value: '34.9%', alert: false },
                    { label: 'Sales Rep Exit', value: '39.8%', alert: false },
                  ].map((k) => (
                    <div key={k.label} className="border-l-2 border-[#5B7C99]/45 pl-3">
                      <p
                        className={`font-serif text-2xl font-bold ${
                          k.alert ? 'text-[#B85D43]' : 'text-[#1E2B38]'
                        }`}
                      >
                        {k.value}
                      </p>
                      <p className="text-[11px] text-[#4B5563]">{k.label}</p>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2 text-xs leading-relaxed text-[#4B5563]">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[#5B7C99]">—</span>
                    <span>
                      <strong>Overtime Driver:</strong> Employees working overtime exited at <strong>30.5%</strong> vs. <strong>10.4%</strong> for non-overtime staff.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[#5B7C99]">—</span>
                    <span>
                      <strong>High-Risk Roles:</strong> Early-tenure staff (&lt;1 year) and Sales Representatives showed elevated turnover requiring targeted onboarding &amp; workload review.
                    </span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="https://github.com/Dianayuww"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#1E2B38] pb-0.5 text-xs font-semibold uppercase tracking-wider text-[#1E2B38] transition hover:border-[#5B7C99] hover:text-[#5B7C99]"
                  >
                    <Github size={13} /> View Repository / PBIX ↗
                  </a>
                  <span className="text-[11px] text-[#4B5563]">
                    Power BI · Power Query · DAX · Decomposition Tree
                  </span>
                </div>
              </div>

              {/* KOLOM KANAN: DASHBOARD TOGGLE + ZOOM */}
              <div className="lg:col-span-5 border border-[#5B7C99]/30 bg-[#F2F5F8] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5B7C99]/20 pb-3 text-[11px] font-medium text-[#5B7C99]">
                  <span className="uppercase tracking-wider">Dashboard Preview</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setHrPage('overview')}
                      className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                        hrPage === 'overview'
                          ? 'bg-[#5B7C99] text-white'
                          : 'bg-white text-[#5B7C99] border border-[#5B7C99]/30 hover:bg-[#EBF1F6]'
                      }`}
                    >
                      Page 1
                    </button>
                    <button
                      type="button"
                      onClick={() => setHrPage('diagnostics')}
                      className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                        hrPage === 'diagnostics'
                          ? 'bg-[#5B7C99] text-white'
                          : 'bg-white text-[#5B7C99] border border-[#5B7C99]/30 hover:bg-[#EBF1F6]'
                      }`}
                    >
                      Page 2
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="group relative block w-full text-left"
                  title="Klik untuk memperbesar"
                >
                  <img
                    src={currentHrImg}
                    alt={currentHrAlt}
                    className="h-auto max-h-[420px] w-full object-contain border border-[#1E2B38]/15 bg-white"
                  />
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono text-[#5B7C99] underline underline-offset-2 group-hover:text-[#1E2B38]">
                    <ZoomIn size={11} /> Klik untuk zoom detail
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2.5 text-xs text-[#1E2B38]">
                  <button
                    type="button"
                    onClick={() => setHrPage('overview')}
                    className={`text-left border p-2.5 transition ${
                      hrPage === 'overview'
                        ? 'bg-white border-[#5B7C99]'
                        : 'bg-white/60 border-[#1E2B38]/10 hover:border-[#5B7C99]/50'
                    }`}
                  >
                    <p className="font-semibold text-[11px]">Page 1 · Overview</p>
                    <p className="mt-0.5 text-[10px] text-[#4B5563]">
                      1,470 rows &amp; KPIs
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHrPage('diagnostics')}
                    className={`text-left border p-2.5 transition ${
                      hrPage === 'diagnostics'
                        ? 'bg-white border-[#5B7C99]'
                        : 'bg-white/60 border-[#1E2B38]/10 hover:border-[#5B7C99]/50'
                    }`}
                  >
                    <p className="font-semibold text-[11px]">Page 2 · Diagnostics</p>
                    <p className="mt-0.5 text-[10px] text-[#4B5563]">
                      Drivers &amp; action plan
                    </p>
                  </button>
                </div>
              </div>
            </motion.article>

            {/* FEATURED 02: RETAIL SALES & RETURN RATE (MS EXCEL) */}
            <motion.article
              {...fadeUp}
              className="grid gap-10 pt-16 lg:grid-cols-12 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-mono font-semibold text-[#5B7C99]">CASE 02</span>
                  <span className="text-[#5B7C99]/40">•</span>
                  <span className="border border-[#5B7C99]/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5B7C99]">
                    MS Excel
                  </span>
                  <span className="text-[#4B5563]">Retail Analytics · Data Audit</span>
                </div>

                <h3 className="font-serif text-3xl text-[#1E2B38] md:text-4xl">
                  Retail Sales &amp; Return Rate Audit Dashboard
                </h3>

                <p className="text-sm leading-relaxed text-[#4B5563]">
                  Cleaned a messy transactional dataset of <strong>4,310 rows (2020–2024)</strong> down to <strong>4,200 valid records</strong>, then built 12+ PivotTables, Calculated Fields, and interactive Slicers to isolate delivered orders and diagnose margin leakage.
                </p>

                <div className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-4 tabular-nums">
                  {[
                    { label: 'Delivered Orders', value: '2,725', alert: false },
                    { label: 'Total Sales', value: '153.5M', alert: false },
                    { label: 'Profit Margin', value: '18.7%', alert: false },
                    { label: 'Return Rate', value: '18.3%', alert: true },
                  ].map((k) => (
                    <div key={k.label} className="border-l-2 border-[#5B7C99]/45 pl-3">
                      <p
                        className={`font-serif text-2xl font-bold ${
                          k.alert ? 'text-[#B85D43]' : 'text-[#1E2B38]'
                        }`}
                      >
                        {k.value}
                      </p>
                      <p className="text-[11px] text-[#4B5563]">{k.label}</p>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2 text-xs leading-relaxed text-[#4B5563]">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[#5B7C99]">—</span>
                    <span>
                      <strong>High Sales ≠ High Profit:</strong> Electronics drove 58% of sales but only 37% of profit (11.9% margin), whereas Furniture delivered 39% of profit on 26% of sales.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[#5B7C99]">—</span>
                    <span>
                      <strong>Return Exposure:</strong> Electronics accounted for 62% of the ~32.4M returned value due to high ticket size.
                    </span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="https://github.com/Dianayuww/retail-sales-excel-dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#1E2B38] pb-0.5 text-xs font-semibold uppercase tracking-wider text-[#1E2B38] transition hover:border-[#5B7C99] hover:text-[#5B7C99]"
                  >
                    <Github size={13} /> View Repository ↗
                  </a>
                  <span className="text-[11px] text-[#4B5563]">
                    PivotTables · Calculated Fields · Slicers · Audit Log
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 border border-[#5B7C99]/30 bg-[#1E2B38] p-5 text-white space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[#A7C1D6]">
                    <Briefcase size={13} /> Data Cleaning Audit Log
                  </span>
                  <span className="text-emerald-300">4,310 → 4,200</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span>Fully blank rows</span>
                    <span className="font-mono text-[#E29578]">30 removed</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span>Duplicate order_ids</span>
                    <span className="font-mono text-[#E29578]">80 removed</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span>Gender spelling variants</span>
                    <span className="font-mono text-emerald-300">11 standardized</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Quantity = 999 outlier</span>
                    <span className="font-mono text-amber-300">Flagged &amp; excluded</span>
                  </li>
                </ul>
              </div>
            </motion.article>
          </div>
        </section>

        {/* 04 · RESEARCH & FORECASTING (INDEX ROWS) */}
        <section id="data-projects" className="border-t border-[#5B7C99]/20 bg-[#F2F5F8]/50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeUp} className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                03 · Selected Research &amp; Forecasting
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1E2B38]">
                Data Science &amp; Analytics Index
              </h2>
            </motion.div>

            <div className="divide-y divide-[#5B7C99]/25 border-y border-[#5B7C99]/25">
              {dataProjects.map((project) => (
                <motion.article
                  {...fadeUp}
                  key={project.id}
                  className="grid gap-6 py-8 md:grid-cols-12 items-start transition hover:bg-white/60 md:px-4"
                >
                  <div className="md:col-span-1 font-mono text-sm font-semibold text-[#5B7C99]">
                    {project.id}
                  </div>

                  <div className="md:col-span-3">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="aspect-[16/10] w-full object-cover border border-[#1E2B38]/10"
                    />
                  </div>

                  <div className="md:col-span-6 space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B7C99]">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl text-[#1E2B38]">{project.title}</h3>
                    <p className="text-xs leading-relaxed text-[#4B5563]">{project.description}</p>
                    <p className="text-xs italic text-[#1E2B38]">→ {project.outcome}</p>
                  </div>

                  <div className="md:col-span-2 flex flex-wrap md:flex-col items-start md:items-end gap-2">
                    {project.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#5B7C99]/50 pb-0.5 text-xs font-semibold text-[#5B7C99] transition hover:border-[#1E2B38] hover:text-[#1E2B38]"
                      >
                        {l.label} <ExternalLink size={11} />
                      </a>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 · EXPERIENCE (SEAL × DISKOMINFO) */}
        <section id="experience" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeUp} className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                04 · Experience
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1E2B38]">
                Public Sector Impact
              </h2>
            </motion.div>

            <motion.article
              {...fadeUp}
              className="border border-[#5B7C99]/30 bg-white p-6 md:p-10 space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#5B7C99]/20 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B7C99]">
                    SEAL × Diskominfo Provinsi Jawa Timur
                  </p>
                  <h3 className="mt-1 font-serif text-3xl text-[#1E2B38]">
                    Data Analyst Intern
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#4B5563]">
                    <MapPin size={12} className="text-[#5B7C99]" />
                    Surabaya, East Java · Hybrid / Onsite
                  </p>
                </div>
                <span className="border border-[#5B7C99]/30 bg-[#F2F5F8] px-3 py-1 text-xs font-semibold text-[#1E2B38]">
                  Feb – Dec 2025
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#5B7C99]/15 pb-5">
                <div className="flex items-center gap-5">
                  <img src={sealLogo} alt="SEAL" className="h-8 object-contain" />
                  <span className="text-xs text-[#5B7C99]">×</span>
                  <img src={kominfoLogo} alt="Diskominfo Jatim" className="h-10 object-contain" />
                  <span className="text-xs text-[#5B7C99]">×</span>
                  <img src={majadigiLogo} alt="MajaDigi" className="h-8 object-contain" />
                </div>
                <a
                  href="https://majadigi.jatimprov.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#5B7C99] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1E2B38]"
                >
                  Visit MajaDigi <ExternalLink size={12} />
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3 text-xs">
                <div className="border-l-2 border-[#5B7C99] pl-3">
                  <p className="uppercase tracking-wider text-[#5B7C99]">Scope</p>
                  <p className="mt-1 font-serif text-lg font-bold text-[#1E2B38]">6 Public Sectors</p>
                  <p className="text-[#4B5563]">Health, Finance, Agro, Education, Infra, Industry</p>
                </div>
                <div className="border-l-2 border-[#5B7C99] pl-3">
                  <p className="uppercase tracking-wider text-[#5B7C99]">Pipeline</p>
                  <p className="mt-1 font-serif text-lg font-bold text-[#1E2B38]">SQL · API · Python</p>
                  <p className="text-[#4B5563]">Multi-OPD &amp; BPS extraction and QA</p>
                </div>
                <div className="border-l-2 border-[#5B7C99] pl-3">
                  <p className="uppercase tracking-wider text-[#5B7C99]">Program</p>
                  <p className="mt-1 font-serif text-lg font-bold text-[#1E2B38]">99-Day Governor</p>
                  <p className="text-[#4B5563]">East Java MajaDigi Super App</p>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-[#5B7C99]" />
                  <span>
                    Served as primary <strong>PIC for 6 public-facing Metabase dashboards</strong>, translating agency KPIs into clear visual layouts.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-[#5B7C99]" />
                  <span>
                    Queried multi-agency OPD databases via <strong>SQL (DBeaver/Navicat)</strong>, gathered BPS references, and assisted Data Scientists testing REST APIs via Postman.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-[#5B7C99]" />
                  <span>
                    Performed <strong>data cleaning, format standardization, and reconciliation</strong> in Python (Pandas) prior to dashboard deployment.
                  </span>
                </li>
              </ul>
            </motion.article>
          </div>
        </section>

        {/* 06 · LEADERSHIP, SPEAKING & PR (CURATED STRIP) */}
        <section id="creative-pr" className="border-t border-[#5B7C99]/20 bg-[#F2F5F8]/50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                  05 · Leadership &amp; Beyond Data
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#1E2B38]">
                  Communication, PR &amp; Innovation
                </h2>
              </div>
              <p className="max-w-sm text-xs text-[#4B5563]">
                Bridging analytical rigor with stakeholder communication, public speaking, and entrepreneurship.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {organizationProjects.map((work) => (
                <article
                  key={work.id}
                  className="border border-[#5B7C99]/25 bg-white p-4 flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={work.image}
                      alt={work.title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#5B7C99]">
                      {work.organization} · {work.period}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#1E2B38]">{work.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{work.description}</p>
                  </div>
                  {work.link && (
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B7C99] underline underline-offset-4 hover:text-[#1E2B38]"
                    >
                      <ShoppingBag size={12} /> Shop Banacle ↗
                    </a>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { img: mcDuduk, label: 'Master of Ceremonies' },
                { img: mcWmk, label: 'WMK Batch 3 Showcase' },
                { img: mcDiskusi, label: 'Moderator & Speaker' },
                { img: mcStage, label: 'Stage Director & MC' },
              ].map((item) => (
                <div key={item.label} className="border border-[#5B7C99]/20 bg-white p-2">
                  <img src={item.img} alt={item.label} className="aspect-[4/5] w-full object-cover" />
                  <p className="mt-2 text-center font-serif text-xs text-[#1E2B38]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 · SKILLS & CERTIFICATIONS */}
        <section id="skills" className="px-6 py-24">
          <div className="mx-auto max-w-6xl space-y-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                06 · Capabilities
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1E2B38]">
                Technical Toolkit
              </h2>

              <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="border-t-2 border-[#5B7C99]/40 pt-4">
                    <div className="flex items-center gap-2 text-[#5B7C99]">
                      {cat.icon}
                      <h3 className="font-serif text-lg font-bold text-[#1E2B38]">{cat.title}</h3>
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs text-[#4B5563]">
                      {cat.items.map((it) => (
                        <li key={it.label} className="flex items-center gap-2.5">
                          {it.logo ? (
                            <img
                              src={it.logo}
                              alt=""
                              aria-hidden="true"
                              className="h-3.5 w-3.5 flex-shrink-0 object-contain opacity-85"
                            />
                          ) : (
                            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#5B7C99]" />
                          )}
                          <span>{it.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div id="certifications">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7C99]">
                07 · Credentials
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#1E2B38]">
                Certifications &amp; Badges
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certificationsBadges.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#5B7C99]/25 bg-white p-4 transition hover:border-[#5B7C99]"
                  >
                    <div className="flex items-center gap-3">
                      <img src={cert.logo} alt={cert.issuer} className="h-6 w-6 object-contain" />
                      <div>
                        <p className="text-xs font-semibold text-[#1E2B38] group-hover:text-[#5B7C99]">
                          {cert.title}
                        </p>
                        <p className="text-[11px] text-[#4B5563]">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-[#5B7C99]">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT (SITTING ON BORDER · NO 08 / FIG. 08 · NO TEXT BOXES) */}
        <section id="contact" className="bg-[#0E1721] px-6 pb-20 pt-20 text-[#FBFBF9] md:pt-36">
          <div className="relative mx-auto max-w-5xl">
            {/* Foto cutout duduk di border kiri */}
            <img
              src={connectSitting}
              alt="Dian Ayu Fauziah sitting and pointing to Let's Connect"
              className="pointer-events-none mx-auto -mb-10 w-56 select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)] md:absolute md:-top-32 md:left-6 md:mb-0 md:w-72"
            />

            {/* Card gelap */}
            <div className="rounded-2xl border border-[#5B7C99]/40 bg-[#182635] px-6 pb-10 pt-14 md:py-14 md:pl-[330px] md:pr-12">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#A7C1D6]">
                Let’s Connect
              </p>

              <h2 className="mt-3 max-w-lg font-serif text-3xl leading-[1.12] text-[#FBFBF9] md:text-5xl">
                Open to Data Analyst &amp; Business Intelligence roles.
              </h2>

              <p className="mt-3 text-sm text-slate-300">
                Based in Serang, Banten · Open to Relocation
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#FBFBF9]">
                <a
                  href="mailto:dianayufauziahh@gmail.com"
                  className="inline-flex items-center gap-2 transition hover:text-[#A7C1D6]"
                >
                  <Mail size={15} className="text-[#A7C1D6]" />
                  <span>dianayufauziahh@gmail.com</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/dian-ayu-fauziah-986708311/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#A7C1D6]"
                >
                  <Linkedin size={15} className="text-[#A7C1D6]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/Dianayuww"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#A7C1D6]"
                >
                  <Github size={15} className="text-[#A7C1D6]" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://died-iaryyy.medium.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#A7C1D6]"
                >
                  <BookOpen size={15} className="text-[#A7C1D6]" />
                  <span>Medium</span>
                </a>

                <a
                  href="tel:+6285184665784"
                  className="inline-flex items-center gap-2 transition hover:text-[#A7C1D6]"
                >
                  <Phone size={15} className="text-[#A7C1D6]" />
                  <span>+62 851-8466-5784</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0B121A] py-5 text-center text-[11px] text-slate-400">
        © 2026 Dian Ayu Fauziah — Data Analytics Portfolio
      </footer>

      {/* LIGHTBOX ZOOM MODAL */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-5xl w-full overflow-auto bg-white p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b pb-2 text-xs">
              <span className="font-semibold text-[#1E2B38]">{currentHrAlt}</span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="inline-flex items-center gap-1 bg-[#1E2B38] px-3 py-1 text-white hover:bg-[#5B7C99]"
              >
                <X size={13} /> Tutup
              </button>
            </div>
            <img
              src={currentHrImg}
              alt={currentHrAlt}
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
