export type Language = 'tr' | 'en';

export const translations = {
  tr: {
    nav: {
      about: "Hakkında",
      overview: "Genel Bakış",
      problem: "Problem",
      solution: "Çözüm",
      features: "Özellikler",
    },
    hero: {
      title: "DurKutu ile Harcamalarını Fark Et",
      subtitle: "Oyun içi satın almalarda kontrolü geri kazan. Loot box ve gacha mekanizmalarında tekrarlayan harcamaları erken fark etmeni sağlayan akıllı farkındalık asistanı.",
      cta: "Nasıl Çalışır?",
    },
    mockup: {
      title: "Dur ve Düşün",
      message: "Son kısa süre içinde üçüncü kez satın alma yapıyorsun. Emin misin?",
      cancel: "İptal Et",
      continue: "Devam Et"
    },
    problem: {
      title: "Problem Nedir?",
      description: "Mobil oyunlardaki 'loot box' ve 'gacha' gibi şansa dayalı satın alma mekanizmaları, gençlerde tekrarlayan ve kontrolü zorlaşan harcama alışkanlıklarına dönüşebilir. Yeşilay'ın Türkiye Kumar Raporu 2025 çalışmasına göre, bu sistemler kumara benzer riskler taşımaktadır.",
      stats: [
        { value: "%100", label: "Belirsiz Ödüller" },
        { value: "Risk", label: "Kumar Benzeri Mekanizma" },
        { value: "Hedef", label: "Erken Farkındalık" }
      ]
    },
    solution: {
      title: "Çözüm: DurKutu",
      description: "DurKutu, harcamaları tamamen engelleyen bir ebeveyn kontrolü değil; tekrarlayan harcama davranışını erken fark ederek sana doğru anda kendi kararını yeniden değerlendirme fırsatı veren bir dijital farkındalık katmanıdır.",
      steps: [
        { title: "Sinyal Algılama", desc: "Cihaz üzerindeki ödeme bildirimlerini güvenle işler." },
        { title: "Risk Değerlendirmesi", desc: "Harcama sıklığı ve artışına göre kural tabanlı risk analizi yapar." },
        { title: "Dur ve Düşün", desc: "Riskli örüntülerde kısa bir farkındalık ekranı sunarak düşünme payı bırakır." }
      ]
    },
    features: {
      title: "Öne Çıkan Özellikler",
      items: [
        { title: "Gizlilik Odaklı", desc: "Veriler cihazında işlenir, harcama geçmişin merkezi sunuculara gönderilmez." },
        { title: "Yasaklayıcı Değil", desc: "Satın almayı engellemez, sadece 'Dur ve Düşün' diyerek farkındalık yaratır." },
        { title: "Profesyonel Destek", desc: "Gerektiğinde YEDAM (115) gibi profesyonel destek kanallarına yönlendirir." }
      ]
    },
    footer: {
      desc: "Bağımlılıklarla Mücadelede Teknolojik Uygulamalar Yarışması Projesi",
      rights: "Tüm hakları saklıdır."
    }
  },
  en: {
    nav: {
      about: "About",
      overview: "Overview",
      problem: "Problem",
      solution: "Solution",
      features: "Features",
    },
    hero: {
      title: "Realize Your Spending with DurKutu",
      subtitle: "Regain control over in-game purchases. A smart awareness assistant that helps you notice repetitive spending in loot box and gacha mechanics early.",
      cta: "How it Works?",
    },
    mockup: {
      title: "Stop and Think",
      message: "You are making a purchase for the third time in a short period. Are you sure?",
      cancel: "Cancel",
      continue: "Continue"
    },
    problem: {
      title: "What is the Problem?",
      description: "Chance-based purchasing mechanics like 'loot boxes' and 'gacha' in mobile games can turn into repetitive and hard-to-control spending habits among youth. According to the Green Crescent's Turkey Gambling Report 2025, these systems carry gambling-like risks.",
      stats: [
        { value: "100%", label: "Uncertain Rewards" },
        { value: "Risk", label: "Gambling-like Mechanic" },
        { value: "Goal", label: "Early Awareness" }
      ]
    },
    solution: {
      title: "The Solution: DurKutu",
      description: "DurKutu is not a parental control that completely blocks spending; it is a digital awareness layer that notices repetitive spending early and gives you the opportunity to re-evaluate your decision at the right moment.",
      steps: [
        { title: "Signal Detection", desc: "Securely processes payment notifications on the device." },
        { title: "Risk Assessment", desc: "Performs rule-based risk analysis based on spending frequency and increase." },
        { title: "Stop and Think", desc: "Presents a brief awareness screen during risky patterns to give you time to think." }
      ]
    },
    features: {
      title: "Key Features",
      items: [
        { title: "Privacy Focused", desc: "Data is processed on your device, your spending history is not sent to central servers." },
        { title: "Not Restrictive", desc: "Does not block purchases, just creates awareness by saying 'Stop and Think'." },
        { title: "Professional Support", desc: "Directs to professional support channels like YEDAM (115) when necessary." }
      ]
    },
    footer: {
      desc: "Technological Applications in Combating Addictions Competition Project",
      rights: "All rights reserved."
    }
  }
};
