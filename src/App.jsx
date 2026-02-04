import React, { useState } from 'react';
import { 
  Clapperboard, 
  Video, 
  User, 
  Bot, 
  Copy, 
  CheckCircle, 
  Sparkles, 
  Target, 
  AlertTriangle, 
  Zap,
  PlayCircle,
  MonitorPlay,
  Smartphone,
  Coffee,
  Mic,
  Box,
  Globe,
  Package,
  Headphones,
  Loader2,
  Film,
  Wand2,
  Clock,
  Star,
  MessageCircle,
  Image as ImageIcon,
  Users,
  ShoppingBag,
  Scale,
  Gift,
  Lightbulb,
  ShieldCheck,
  Truck,
  Heart,
  Eye,
  TrendingUp,
  Unlock,
  Megaphone,
  Repeat,
  Tv,
  Layers,
  Hash,
  FileText,
  Type
} from 'lucide-react';

export default function ScriptGenius() {
  const [formData, setFormData] = useState({
    topic: '',
    videoTitle: '', // NEW: Judul Video
    productName: 'Dosbing.ai', 
    productCategory: 'physical', 
    keyBenefit: '', 
    targetAudience: 'Mahasiswa Skripsi',
    contentType: 'conversion', 
    hookStyle: 'bestseller', 
    productionMode: 'real', 
    videoFormat: 'unboxing',
    duration: '30s',
    aspectRatio: '9:16'
  });

  const [script, setScript] = useState(null);
  const [captionData, setCaptionData] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isCaptionLoading, setIsCaptionLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- LOGIC 1: TEMPLATE GENERATOR ---
  const generateScriptTemplate = () => {
    const { topic, videoTitle, productName, productCategory, keyBenefit, targetAudience, contentType, hookStyle, productionMode, videoFormat, duration, aspectRatio } = formData;
    
    // Use title if available for context, otherwise topic
    const contextSubject = videoTitle || topic;

    // Duration Logic
    let dHook = "3s";
    let dProb = "5s";
    let dSol = "15s";
    let dCTA = "7s";

    if (duration === '15s') {
      dHook = "2s"; dProb = "3s"; dSol = "7s"; dCTA = "3s";
    } else if (duration === '60s') {
      dHook = "5s"; dProb = "10s"; dSol = "35s"; dCTA = "10s";
    }

    // --- 1. SCENE 1: HOOK GENERATION ---
    let hookText = "";
    let hookVisual = "";

    // A. DETERMINE TEXT BASED ON HOOK STYLE
    switch (hookStyle) {
      case 'bestseller':
        hookText = `Kenapa sih ${productName} bisa terjual 5.000+ unit cuma dalam seminggu? Ternyata ini alasannya.`;
        hookVisual = aspectRatio === '9:16' ? "Split screen vertikal: Atas grafik penjualan, Bawah produk." : "Grafik penjualan di kiri, produk di kanan (Wide shot).";
        break;
      case 'testimonial':
        hookText = `Tadinya aku ragu, tapi setelah liat review jujur dari kak [Influencer/User], aku langsung checkout dan...`;
        hookVisual = "Overlay screenshot testimoni bintang 5 atau video reaction orang lain.";
        break;
      case 'authority':
        hookText = `Kata para ahli, cara paling bener buat atasi ${topic} itu bukan X, tapi Y. Ini buktinya.`;
        hookVisual = "Orang memakai jas lab/pakaian profesional atau artikel jurnal ilmiah.";
        break;
      case 'agitator':
        hookText = `Capek banget nggak sih tiap hari harus ngadepin ${topic} yang bikin mood hancur?`;
        hookVisual = "Close-up wajah frustrasi/lelah, memegang kepala.";
        break;
      case 'costofinaction':
        hookText = `Hati-hati! Jangan sampai kamu nyesel seumur hidup cuma gara-gara telat tahu soal ini.`;
        hookVisual = "Efek suara 'Dengung' tegang + Zoom in cepat ke wajah serius.";
        break;
      case 'shortcut':
        hookText = `Berhenti lakuin cara lama yang ribet! Pakai trik ini biar urusan ${topic} kelar 10x lebih cepat.`;
        hookVisual = "Split screen: 'Cara Lama' (Lambat) vs 'Cara Baru' (Cepat).";
        break;
      case 'secret':
        hookText = `Ssst... ada satu fitur rahasia di ${productName} yang jarang banget orang tahu.`;
        hookVisual = "Gesture jari di bibir (jangan berisik) + Shot layar HP/Produk yang diburamkan sedikit.";
        break;
      case 'cliffhanger':
        hookText = `Aku nggak nyangka barang seharga ini bisa ngelakuin hal sejauh ini...`;
        hookVisual = "Ekspresi melongo (Jaw drop) melihat hasil penggunaan produk.";
        break;
      case 'visualhook':
        hookText = `Liat deh apa yang terjadi kalau aku campurin dua bahan ini... (Tonton sampai habis)`;
        hookVisual = "Extreme close-up proses pencampuran/penggunaan produk yang satisfying.";
        break;
      case 'transformation':
        hookText = `Liat bedanya! Ini aku sebelum pakai ${productName}, dan ini sesudahnya. Gila kan?`;
        hookVisual = "Transisi 'Snap' jari: Dari kondisi kusam/berantakan ke kondisi glowing/rapi.";
        break;
      case 'budget':
        hookText = `Barang mewah tapi harga ramah kantong? Cocok banget buat kaum mendang-mending kayak kita.`;
        hookVisual = "Menunjukkan dompet/uang receh lalu beralih ke produk yang terlihat mahal.";
        break;
      case 'nobrainer':
        hookText = `Cuma modal jempol doang, kamu bisa dapet hasil maksimal kayak gini.`;
        hookVisual = "Ikon 'Thumbs Up' besar + Hasil akhir produk yang sempurna.";
        break;
      case 'vulnerability':
        hookText = `Jujur, aku pernah gagal total waktu nyobain teknik ini pertama kali. Malu banget.`;
        hookVisual = "Foto/Video lama saat kondisi masih susah/gagal (Black & White).";
        break;
      case 'underdog':
        hookText = `Dari studio kecil ukuran 2x3 meter ini, aku bisa bangun bisnis sendiri.`;
        hookVisual = "Shot ruangan sempit/sederhana, lalu pan ke tumpukan orderan.";
        break;
      case 'plottwist':
        hookText = `Awalnya aku kira ${productName} ini produk gagal/zonk, tapi ternyata aku salah besar.`;
        hookVisual = "Memegang produk dengan tatapan skeptis, lalu berubah jadi kagum.";
        break;
      default:
        hookText = `Khusus buat ${targetAudience} yang lagi cari solusi ${topic} terbaik.`;
        hookVisual = "Tunjuk kamera dengan antusias.";
    }

    // Production Mode Visual Overrides
    if (productionMode === 'voiceover') {
      hookVisual = `(B-Roll) ${hookVisual} tanpa wajah pembicara.`;
    } else if (productionMode === 'screenrecord_demo') {
      hookVisual = "Rekam layar menunjukkan masalah/error pada aplikasi/website.";
    }

    // --- 2. SCENE 2: PROBLEM/CONTEXT ---
    let problemText = "";
    let problemVisual = "";

    if (contentType === 'authority') {
      problemText = "Banyak miskonsepsi beredar soal ini. Sebagai praktisi yang sudah 10 tahun di industri ini, saya sering lihat kesalahan fatal.";
      problemVisual = "Menunjukkan sertifikat/portfolio atau cuplikan berita salah.";
    } else if (contentType === 'community') {
      problemText = "Kita di komunitas ini pasti paham banget rasanya berjuang sendirian kan?";
      problemVisual = "Montage foto-foto member komunitas atau chat grup.";
    } else if (contentType === 'retention') {
      problemText = "Udah lama pakai produk kita tapi ngerasa belum maksimal? Mungkin cara pakainya yang kurang tepat.";
      problemVisual = "Produk yang sudah terpakai setengah/lama.";
    } else {
      problemText = `Kalian pasti pernah kan ngalamin momen ${topic} yang bikin frustrasi?`;
      problemVisual = "B-Roll orang terlihat pusing/kesal atau layar error.";
    }

    // --- 3. SCENE 3: SOLUTION ---
    let solutionText = "";
    let solutionVisual = "";
    const benefitText = keyBenefit ? `Fitur andalannya tuh ${keyBenefit}.` : "Kualitasnya juara.";

    if (productionMode === 'screenrecord_demo') {
      solutionText = `Gampang banget. Klik menu ini, pilih opsi itu, dan selesai! ${benefitText}`;
      solutionVisual = "Kursor mouse bergerak mulus melakukan langkah-langkah di layar.";
    } else if (videoFormat === 'tutorial') {
      solutionText = `Caranya gampang: 1. Begini, 2. Begitu. ${benefitText}`;
      solutionVisual = "Video langkah-langkah dipercepat.";
    } else {
      solutionText = `Solusinya? Pakai ${productName}. ${benefitText} Bikin hidup lebih simpel.`;
      solutionVisual = "Demo produk digunakan dengan lancar dan hasil memuaskan.";
    }

    // --- 4. SCENE 4: CTA ---
    let ctaText = "";
    let ctaVisual = "";

    if (contentType === 'community' || contentType === 'engagement') {
      ctaText = "Yuk diskusi di kolom komentar! Siapa yang setuju?";
      ctaVisual = aspectRatio === '9:16' ? "Panah ke icon komentar di samping kanan." : "Panah ke bawah video.";
    } else if (contentType === 'awareness') {
      ctaText = "Share video ini ke temen kamu yang butuh info ini ya!";
      ctaVisual = "Ikon Share/Pesawat Kertas.";
    } else {
      ctaText = `Stok terbatas! Klik keranjang kuning atau link di bio sekarang!`;
      ctaVisual = aspectRatio === '9:16' ? "Jari menunjuk ke sudut kiri bawah." : "Jari menunjuk ke deskripsi video.";
    }

    // VEO PROMPT
    const veoPrompt = `Cinematic video (${aspectRatio} aspect ratio). Style: ${productionMode === 'faceless' ? 'Stock footage' : 'Vlog style'}. Key Visual: ${hookVisual.replace(/"/g, '')}. Subject: ${productName}. Mood: ${contentType}.`;

    setScript({
      video_prompt: veoPrompt,
      source: 'Template v9.0',
      scenes: [
        { section: 'Hook', text: hookText, visual: hookVisual, duration: dHook },
        { section: 'Problem/Context', text: problemText, visual: problemVisual, duration: dProb },
        { section: 'Solution', text: solutionText, visual: solutionVisual, duration: dSol },
        { section: 'CTA', text: ctaText, visual: ctaVisual, duration: dCTA }
      ]
    });
    setCaptionData(null); 
  };

  // --- LOGIC 2: GEMINI AI GENERATOR ---
  const generateScriptAI = async () => {
    setIsAiLoading(true);
    setError(null);
    setScript(null); 
    setCaptionData(null);
    
    const apiKey = ""; 
    
    const prompt = `
      Act as an expert video content strategist.
      Create a script for a "${formData.videoFormat}" video.
      Language: Indonesian (Bahasa Gaul/Casual/Professional depending on Goal).
      
      Details:
      - Topic: "${formData.topic}"
      - Video Title (Headline): "${formData.videoTitle}" (Make sure the script delivers on this title)
      - Product: "${formData.productName}"
      - Hook Style: "${formData.hookStyle}"
      - Key Benefit: "${formData.keyBenefit}"
      - Duration: "${formData.duration}"
      - Aspect Ratio: "${formData.aspectRatio}" (Adjust visual composition description accordingly)
      - Content Goal: "${formData.contentType}" (Adjust tone: Authority=Expert, Community=Friendly, Retention=Helpful, etc.)
      - Production Mode: "${formData.productionMode}" (e.g. if 'Voiceover & B-Roll', no talking head instructions)
      
      Instructions:
      1. Break into SCENES ensuring total duration matches target.
      2. Tailor the script tone to the Content Goal.
      3. Tailor the visual instructions to the Aspect Ratio and Production Mode.
      4. Generate a 'video_prompt' for AI Video Generators.
      
      Output JSON ONLY:
      {
        "scenes": [
          { "section": "Hook", "text": "...", "visual": "...", "duration": "..." },
          { "section": "Problem", "text": "...", "visual": "...", "duration": "..." },
          { "section": "Solution", "text": "...", "visual": "...", "duration": "..." },
          { "section": "CTA", "text": "...", "visual": "...", "duration": "..." }
        ],
        "video_prompt": "..."
      }
    `;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" }
          }),
        }
      );

      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      const generatedText = data.candidates[0].content.parts[0].text;
      const parsedScript = JSON.parse(generatedText);
      setScript({ ...parsedScript, source: 'Gemini AI v9.5 ✨' });
    } catch (err) {
      setError("Gagal generate. Menggunakan template default.");
      generateScriptTemplate(); 
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- LOGIC 3: GEMINI CAPTION GENERATOR ---
  const generateCaptionAI = async () => {
    if (!script) return;
    setIsCaptionLoading(true);
    
    const apiKey = ""; 
    
    // Updated Prompt for SEO Optimization
    const prompt = `
      Act as a social media expert & SEO specialist. Based on the following video script about "${formData.topic}" (Title: ${formData.videoTitle}) for product "${formData.productName}", generate an engaging, SEO-optimized social media caption (Instagram/TikTok/Shorts).
      
      Script Summary:
      Hook: ${script.scenes?.[0]?.text}
      CTA: ${script.scenes?.[script.scenes?.length-1]?.text}
      
      Content Goal: ${formData.contentType}
      Target Audience: ${formData.targetAudience}
      
      Requirements:
      1. 'caption': 
         - Write in Indonesian (Bahasa Gaul/Casual/Engaging).
         - IMPORTANT: Include relevant SEO keywords in the first 2 lines naturally.
         - Use a strong opening line (Hook) to stop scrolling.
         - Include a clear Call to Action (CTA).
         - Use emojis effectively but not excessively.
      2. 'hashtags': 
         - Provide 20-25 mixed hashtags.
         - Mix Broad tags (e.g. #skripsi #mahasiswa), Niche tags (e.g. #pejuangskripsi #dosbing), and Specific tags (e.g. #${formData.productName.replace(/\s+/g, '').toLowerCase()} #${formData.topic.replace(/\s+/g, '').toLowerCase()}).
         - Ensure hashtags are relevant and high-traffic.
      
      Output JSON ONLY:
      {
        "caption": "...",
        "hashtags": "#..."
      }
    `;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" }
          }),
        }
      );

      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      const generatedText = data.candidates[0].content.parts[0].text;
      setCaptionData(JSON.parse(generatedText));
    } catch (err) {
      console.error("Caption Gen Error:", err);
      setError("Gagal membuat caption.");
    } finally {
      setIsCaptionLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!script) return;
    let text = `[Source: ${script.source}]\n[Hook: ${formData.hookStyle}]\n[Ratio: ${formData.aspectRatio}]\n\n`;
    
    if (formData.videoTitle) text += `JUDUL: ${formData.videoTitle}\n`;
    
    script.scenes.forEach((scene, index) => {
      text += `SCENE ${index + 1} - ${scene.section} (${scene.duration})\nVISUAL: ${scene.visual}\nAUDIO: "${scene.text}"\n\n`;
    });
    
    if (captionData) {
      text += `\n--- SEO CAPTION ---\n${captionData.caption}\n\n${captionData.hashtags}`;
    }

    navigator.clipboard.writeText(text);
    alert("Skrip & Caption berhasil disalin!");
  };

  const copyVeoPrompt = () => {
    if (!script?.video_prompt) return;
    navigator.clipboard.writeText(script.video_prompt);
    alert("Prompt Veo berhasil disalin!");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-2 flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-yellow-500" />
            ScriptGenius AI v10.0
          </h1>
          <p className="text-gray-500">Generator Naskah Lengkap (Judul, Caption, SEO)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: INPUT FORM */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-fit">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-blue-800 border-b pb-3">
              <Target className="w-5 h-5" /> Konfigurasi Konten
            </h2>

            <div className="space-y-5">
              
              {/* Product Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk / Brand</label>
                <input 
                  type="text" 
                  value={formData.productName}
                  onChange={(e) => setFormData({...formData, productName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition mb-3"
                  placeholder="Nama Produk Kamu"
                />
                
                <label className="block text-sm font-medium text-gray-700 mb-2">Kategori Produk</label>
                <div className="grid grid-cols-2 gap-3 mb-4">
                   <button
                    onClick={() => setFormData({...formData, productCategory: 'digital'})}
                    className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                      formData.productCategory === 'digital' 
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-bold shadow-sm' 
                      : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <Globe className="w-4 h-4" /> Digital / Jasa
                  </button>
                  <button
                    onClick={() => setFormData({...formData, productCategory: 'physical'})}
                    className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                      formData.productCategory === 'physical' 
                      ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold shadow-sm' 
                      : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <Box className="w-4 h-4" /> Fisik / Barang
                  </button>
                </div>
              </div>

              {/* Topic, Title & Benefit (UPDATED) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Topik, Judul & Keunggulan</label>
                <input 
                  type="text" 
                  value={formData.topic}
                  onChange={(e) => setFormData({...formData, topic: e.target.value})}
                  placeholder="Topik: e.g. HP Panas, Susah Jurnal"
                  className="w-full p-3 border border-gray-300 rounded-t-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                />
                 <input 
                  type="text" 
                  value={formData.videoTitle}
                  onChange={(e) => setFormData({...formData, videoTitle: e.target.value})}
                  placeholder="Judul Video (Opsional): e.g. 5 Cara Atasi HP Panas"
                  className="w-full p-3 border border-t-0 border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                />
                <input 
                  type="text" 
                  value={formData.keyBenefit}
                  onChange={(e) => setFormData({...formData, keyBenefit: e.target.value})}
                  placeholder="Keunggulan: e.g. Baterai Awet"
                  className="w-full p-3 border border-t-0 border-gray-300 bg-gray-50 rounded-b-xl focus:ring-2 focus:ring-blue-500 outline-none transition placeholder-gray-400 text-gray-700"
                />
              </div>

              {/* ASPECT RATIO & DURATION */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Format Layar & Durasi</label>
                <div className="grid grid-cols-2 gap-4 mb-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFormData({...formData, aspectRatio: '9:16'})}
                      className={`flex-1 p-2 rounded-lg border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                        formData.aspectRatio === '9:16' 
                        ? 'bg-gray-800 text-white border-gray-800' 
                        : 'bg-white text-gray-500 border-gray-200'
                      }`}
                    >
                      <Smartphone className="w-4 h-4" /> 9:16
                    </button>
                    <button
                      onClick={() => setFormData({...formData, aspectRatio: '16:9'})}
                      className={`flex-1 p-2 rounded-lg border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                        formData.aspectRatio === '16:9' 
                        ? 'bg-gray-800 text-white border-gray-800' 
                        : 'bg-white text-gray-500 border-gray-200'
                      }`}
                    >
                      <MonitorPlay className="w-4 h-4" /> 16:9
                    </button>
                  </div>
                  <select 
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="p-2 border border-gray-300 rounded-lg text-sm w-full font-bold"
                  >
                    <option value="15s">15 Detik</option>
                    <option value="30s">30 Detik</option>
                    <option value="60s">60 Detik</option>
                  </select>
                </div>
              </div>

              {/* CONTENT GOAL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tujuan Konten (Strategis)</label>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setFormData({...formData, contentType: 'traffic'})} className={`p-2 text-xs rounded-lg font-medium ${formData.contentType === 'traffic' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-white border border-gray-200 text-gray-500'}`}>Viral / Traffic</button>
                  <button onClick={() => setFormData({...formData, contentType: 'trust'})} className={`p-2 text-xs rounded-lg font-medium ${formData.contentType === 'trust' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-white border border-gray-200 text-gray-500'}`}>Edukasi / Trust</button>
                  <button onClick={() => setFormData({...formData, contentType: 'conversion'})} className={`p-2 text-xs rounded-lg font-medium ${formData.contentType === 'conversion' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-white border border-gray-200 text-gray-500'}`}>Jualan / Sales</button>
                  <button onClick={() => setFormData({...formData, contentType: 'engagement'})} className={`p-2 text-xs rounded-lg font-medium ${formData.contentType === 'engagement' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-white border border-gray-200 text-gray-500'}`}>Engagement</button>
                  
                  <button onClick={() => setFormData({...formData, contentType: 'authority'})} className={`p-2 text-xs rounded-lg font-medium flex items-center justify-center gap-1 ${formData.contentType === 'authority' ? 'bg-purple-100 text-purple-700 border border-purple-200' : 'bg-white border border-gray-200 text-gray-500'}`}>
                    <ShieldCheck className="w-3 h-3" /> Authority
                  </button>
                  <button onClick={() => setFormData({...formData, contentType: 'community'})} className={`p-2 text-xs rounded-lg font-medium flex items-center justify-center gap-1 ${formData.contentType === 'community' ? 'bg-purple-100 text-purple-700 border border-purple-200' : 'bg-white border border-gray-200 text-gray-500'}`}>
                    <Users className="w-3 h-3" /> Community
                  </button>
                  <button onClick={() => setFormData({...formData, contentType: 'awareness'})} className={`p-2 text-xs rounded-lg font-medium flex items-center justify-center gap-1 ${formData.contentType === 'awareness' ? 'bg-purple-100 text-purple-700 border border-purple-200' : 'bg-white border border-gray-200 text-gray-500'}`}>
                    <Megaphone className="w-3 h-3" /> Branding
                  </button>
                  <button onClick={() => setFormData({...formData, contentType: 'retention'})} className={`p-2 text-xs rounded-lg font-medium flex items-center justify-center gap-1 ${formData.contentType === 'retention' ? 'bg-purple-100 text-purple-700 border border-purple-200' : 'bg-white border border-gray-200 text-gray-500'}`}>
                    <Repeat className="w-3 h-3" /> Retention
                  </button>
                </div>
              </div>

              {/* PRODUCTION MODE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mode Produksi</label>
                <select 
                  value={formData.productionMode}
                  onChange={(e) => setFormData({...formData, productionMode: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                >
                  <option value="real">👤 Real Person (Asli)</option>
                  <option value="ai">🤖 AI Avatar (Digital)</option>
                  <option value="faceless">😶 Faceless / Stock Footage</option>
                  <option value="hybrid">✨ Hybrid (Real + AI)</option>
                  <option value="voiceover">🎙️ Voiceover & B-Roll</option>
                  <option value="screenrecord_demo">💻 Screen Record & Demo</option>
                </select>
              </div>

              {/* HOOK STYLE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gaya Hook Psikologis</label>
                <select 
                  value={formData.hookStyle}
                  onChange={(e) => setFormData({...formData, hookStyle: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                >
                  <optgroup label="🏆 Bukti & Kepercayaan">
                    <option value="bestseller">📈 The Best Seller</option>
                    <option value="testimonial">💬 User Testimonial</option>
                    <option value="authority">👨‍⚕️ Authority</option>
                  </optgroup>
                  <optgroup label="😫 Masalah & Solusi">
                    <option value="agitator">💢 The Agitator</option>
                    <option value="costofinaction">⚠️ Cost of Inaction</option>
                    <option value="shortcut">🚀 The Shortcut</option>
                  </optgroup>
                  <optgroup label="👀 Rasa Penasaran">
                    <option value="secret">🔒 The Secret</option>
                    <option value="cliffhanger">😱 The Cliffhanger</option>
                    <option value="visualhook">🧪 Visual Hook</option>
                  </optgroup>
                  <optgroup label="💰 Keuntungan & Ego">
                    <option value="transformation">✨ The Transformation</option>
                    <option value="budget">💸 Budget Friendly</option>
                    <option value="nobrainer">👍 The No-Brainer</option>
                  </optgroup>
                  <optgroup label="📖 Cerita & Emosi">
                    <option value="vulnerability">😔 The Vulnerability</option>
                    <option value="underdog">🏠 The Underdog</option>
                    <option value="plottwist">🔄 The Plot Twist</option>
                  </optgroup>
                </select>
              </div>

              {/* VIDEO FORMAT */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Format Video Strategis</label>
                <select 
                  value={formData.videoFormat}
                  onChange={(e) => setFormData({...formData, videoFormat: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                >
                  <optgroup label="💰 Promosi">
                    <option value="unboxing">📦 Unboxing</option>
                    <option value="review">⭐ Review Jujur</option>
                    <option value="battle">🆚 Battle Produk</option>
                    <option value="haul">🛍️ Haul / Spill</option>
                    <option value="weartest">🛡️ Wear Test</option>
                  </optgroup>
                  <optgroup label="🎓 Edukasi">
                    <option value="tips">💡 Tips & Tricks</option>
                    <option value="tutorial">🛠️ Tutorial</option>
                    <option value="mythfact">❌ Mitos vs Fakta</option>
                    <option value="microlearning">🧠 Micro-Learning</option>
                  </optgroup>
                  <optgroup label="🏢 Branding">
                    <option value="bts">🎬 BTS</option>
                    <option value="meetteam">👥 Meet The Team</option>
                    <option value="packing">🚚 Packing Orders</option>
                    <option value="story">📜 Story</option>
                  </optgroup>
                  <optgroup label="🔥 Viral">
                    <option value="skit">🎭 Skit / POV</option>
                    <option value="qna">💬 Q&A</option>
                    <option value="giveaway">🎁 Giveaway</option>
                  </optgroup>
                </select>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col gap-3 mt-6">
                <button 
                  onClick={generateScriptAI}
                  disabled={!formData.topic || isAiLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isAiLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Sedang Meracik Skrip...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 group-hover:animate-pulse text-yellow-300" /> Generate with Gemini AI
                    </>
                  )}
                </button>
                
                <button 
                  onClick={generateScriptTemplate}
                  disabled={!formData.topic || isAiLoading}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold py-3 rounded-xl transition-all text-sm flex justify-center items-center gap-2"
                >
                  <Copy className="w-4 h-4" /> Gunakan Template Dasar
                </button>
              </div>

              {error && (
                <div className="mt-3 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

            </div>
          </div>

          {/* RIGHT COLUMN: OUTPUT RESULT */}
          <div className="lg:col-span-7 space-y-6">
            
            {!script ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 bg-gray-50">
                <Clapperboard className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg font-medium">Storyboard/Naskah muncul di sini</p>
                <p className="text-sm">Siap untuk memproduksi video Scene-by-Scene?</p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                  {/* Script Header */}
                  <div className="bg-blue-50 p-4 border-b border-blue-100 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-blue-900 flex items-center gap-2">
                        Hasil Skrip: {formData.topic}
                        {script.source && script.source.includes('Gemini') && <Sparkles className="w-4 h-4 text-purple-600" />}
                      </h3>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 font-bold uppercase tracking-wide">
                          {formData.hookStyle}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold uppercase tracking-wide">
                          {formData.aspectRatio}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold uppercase tracking-wide">
                          {formData.productionMode}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                    >
                      <Copy className="w-4 h-4" /> Salin Skrip
                    </button>
                  </div>

                  {/* VEO PROMPT SECTION */}
                  {script.video_prompt && (
                    <div className="bg-gray-900 p-5 text-white">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider text-purple-300">
                          <Film className="w-4 h-4" /> Veo / Video Gen Prompt
                        </h4>
                        <button 
                          onClick={copyVeoPrompt}
                          className="text-xs flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-1 rounded transition-colors"
                        >
                          <Wand2 className="w-3 h-3" /> Copy Prompt
                        </button>
                      </div>
                      <p className="font-mono text-sm leading-relaxed text-gray-300 select-all border-l-2 border-purple-500 pl-3">
                        {script.video_prompt}
                      </p>
                    </div>
                  )}

                  {/* SCENES LIST */}
                  <div className="p-0">
                    {script.scenes && script.scenes.map((scene, index) => (
                      <div key={index} className="flex border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        {/* Scene Info */}
                        <div className="w-28 p-4 bg-gray-50 border-r border-gray-100 flex flex-col items-center justify-center text-center">
                          <span className="font-black text-2xl text-gray-300">#{index + 1}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wide text-gray-500 mt-1">{scene.section}</span>
                          <div className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                            <Clock className="w-3 h-3" /> {scene.duration}
                          </div>
                        </div>
                        
                        {/* Scene Content */}
                        <div className="flex-1 p-5">
                          <div className="mb-3">
                            <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                              <Mic className="w-3 h-3" /> Audio / Teks
                            </h5>
                            <p className="text-gray-800 font-medium text-lg leading-relaxed">"{scene.text}"</p>
                          </div>
                          
                          <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3">
                            <h5 className="text-xs font-bold text-yellow-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                              {formData.aspectRatio === '9:16' ? <Smartphone className="w-3 h-3" /> : <MonitorPlay className="w-3 h-3" />} Visual ({formData.aspectRatio})
                            </h5>
                            <p className="text-sm text-gray-600 italic">{scene.visual}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CAPTION GENERATOR SECTION (NEW) */}
                  <div className="p-5 border-t border-gray-100 bg-gray-50">
                    {!captionData ? (
                      <button 
                        onClick={generateCaptionAI}
                        disabled={isCaptionLoading}
                        className="w-full py-3 bg-white border-2 border-dashed border-blue-300 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                      >
                        {isCaptionLoading ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Sedang Menulis Caption...</>
                        ) : (
                          <><Hash className="w-4 h-4" /> ✨ Generate Caption & Hashtags (Gemini)</>
                        )}
                      </button>
                    ) : (
                      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm animate-fade-in">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-600" /> SEO Caption Idea
                          </h4>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">Ready to Post</span>
                        </div>
                        <div className="text-sm text-gray-700 whitespace-pre-wrap font-medium mb-4">
                          {captionData.caption}
                        </div>
                        <div className="text-blue-600 text-sm font-bold">
                          {captionData.hashtags}
                        </div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Production Tips */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 mt-6">
                  <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-yellow-800 text-sm mb-1">
                      Tips Produksi: {formData.productionMode.toUpperCase()}
                    </h4>
                    <p className="text-sm text-yellow-700 leading-snug">
                      {formData.productionMode === 'voiceover' ? "Gunakan mic eksternal (clip-on) agar suara jernih. Rekam audio di tempat sepi, lalu tempel visual B-Roll." :
                       formData.productionMode === 'screenrecord_demo' ? "Pastikan cursor mouse terlihat jelas (bisa di-highlight kuning). Zoom-in ke bagian penting agar terlihat di layar HP kecil." :
                       formData.productionMode === 'faceless' ? "Gunakan stock footage yang konsisten tone warnanya. Tambahkan teks/subtitle besar agar pesan tersampaikan tanpa suara." :
                       "Pastikan pencahayaan (lighting) cukup terang dan fokus kamera tajam ke wajah/produk."}
                    </p>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}