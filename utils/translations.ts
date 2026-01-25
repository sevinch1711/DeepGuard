export type Language = 'en' | 'uz' | 'ru';

export const translations = {
  en: {
    nav: {
      brand: 'DEEPGUARD.AI',
      forensics: 'Forensics',
      monitor: 'Live Monitor',
      api: 'API',
      systemActive: 'SYSTEM ACTIVE'
    },
    hero: {
      title: 'Detect Synthetic Media with',
      highlight: 'AI Precision',
      subtitle: 'Upload videos, audio, or images to analyze anomalies using advanced Computer Vision and Audio Forensics models.'
    },
    upload: {
      title: 'Upload Media for Analysis',
      modes: {
        video: 'Video Analysis',
        image: 'Image Forensics',
        audio: 'Voice/Audio'
      },
      desc: 'Drag & drop files here, or click to browse.',
      supportedVideo: 'Supported: MP4, MOV, WEBM',
      supportedImage: 'Supported: JPG, PNG, WEBP',
      supportedAudio: 'Supported: MP3, WAV, AAC',
      maxSize: 'MAX 50MB',
      errorType: 'Unsupported format for selected mode.',
      errorSize: 'File size too large. Limit is 50MB.'
    },
    status: {
      preprocessing: 'PRE-PROCESSING MEDIA...',
      analyzing: 'RUNNING FORENSIC ANALYSIS...',
      scanning: 'Scanning for artifacts...',
      failed: 'Analysis Failed',
      tryAgain: 'Try Again'
    },
    results: {
      source: 'SOURCE',
      analyzeNew: 'Analyze New File',
      verdict: 'Detection Verdict',
      probability: 'PROBABILITY SCORE',
      artifacts: 'Detected Artifacts',
      flags: 'Forensic Flags',
      noArtifacts: 'No significant artifacts detected.',
      metadata: 'Metadata Trace',
      resolution: 'Resolution / Format',
      editing: 'Editing Traces',
      detected: 'DETECTED',
      clean: 'CLEAN',
      software: 'Software',
      confidence: 'Model Confidence',
      videoAnalysis: 'Temporal/Audio Analysis',
      consistency: 'Consistency',
      sync: 'AV Sync / Voice',
      movement: 'Naturalness'
    },
    monitor: {
      title: 'Global Threat Monitoring',
      activeNodes: 'Active Scanning Nodes',
      scannedToday: 'Media Scanned Today',
      threatsBlocked: 'Threats Identified',
      recentActivity: 'Recent Network Activity',
      status: 'Status',
      origin: 'Origin',
      timestamp: 'Timestamp',
      id: 'ID',
      type: 'Type',
      dataSource: 'DATA FEED',
      connectedTo: 'Global Honeypot Network (v4.2)',
      sourceIp: 'Source IP'
    },
    api: {
      title: 'Developer API',
      subtitle: 'Integrate DeepGuard detection capabilities into your applications.',
      endpoint: 'Endpoint',
      method: 'Method',
      headers: 'Headers',
      body: 'Body',
      copy: 'Copy',
      copied: 'Copied!'
    }
  },
  uz: {
    nav: {
      brand: 'DEEPGUARD.AI',
      forensics: 'Ekspertiza',
      monitor: 'Jonli Monitor',
      api: 'API',
      systemActive: 'TIZIM FAOL'
    },
    hero: {
      title: 'Sun\'iy Mediani Aniqlash:',
      highlight: 'AI Aniqligi',
      subtitle: 'Kompyuter ko\'rish va Audio kriminalistika modellari yordamida video, audio va rasmlarni chuqur tahlil qiling.'
    },
    upload: {
      title: 'Tahlil uchun media yuklash',
      modes: {
        video: 'Video Tahlil',
        image: 'Rasm Ekspertizasi',
        audio: 'Ovoz/Audio'
      },
      desc: 'Fayllarni shu yerga tashlang yoki tanlash uchun bosing.',
      supportedVideo: 'Qo\'llab-quvvatlanadi: MP4, MOV, WEBM',
      supportedImage: 'Qo\'llab-quvvatlanadi: JPG, PNG, WEBP',
      supportedAudio: 'Qo\'llab-quvvatlanadi: MP3, WAV, AAC',
      maxSize: 'MAKS 50MB',
      errorType: 'Tanlangan rejim uchun noto\'g\'ri format.',
      errorSize: 'Fayl hajmi juda katta. Cheklov 50MB.'
    },
    status: {
      preprocessing: 'MEDIA QAYTA ISHLANMOQDA...',
      analyzing: 'EKSPERTIZA TAHLILI KETMOQDA...',
      scanning: 'Artefaktlar qidirilmoqda...',
      failed: 'Tahlil Xatosi',
      tryAgain: 'Qayta urinib ko\'ring'
    },
    results: {
      source: 'MANBA',
      analyzeNew: 'Yangi faylni tahlil qilish',
      verdict: 'Aniqlash Xulosasi',
      probability: 'EHTIMOLLIK DARAJASI',
      artifacts: 'Topilgan Artefaktlar',
      flags: 'Ekspertiza Belgilari',
      noArtifacts: 'Jiddiy artefaktlar aniqlanmadi.',
      metadata: 'Metadata Izi',
      resolution: 'O\'lcham / Format',
      editing: 'Tahrir izlari',
      detected: 'ANIQLANDI',
      clean: 'TOZA',
      software: 'Dastur',
      confidence: 'Ishonch darajasi',
      videoAnalysis: 'Vaqtinchalik/Audio Tahlil',
      consistency: 'Barqarorlik',
      sync: 'AV Sinxron / Ovoz',
      movement: 'Tabiiylik'
    },
    monitor: {
      title: 'Global Tahdid Monitoringi',
      activeNodes: 'Faol Skanerlash Tugunlari',
      scannedToday: 'Bugun Tekshirilgan',
      threatsBlocked: 'Aniqlangan Tahdidlar',
      recentActivity: 'So\'nggi Tarmoq Faolligi',
      status: 'Holat',
      origin: 'Kelib chiqishi',
      timestamp: 'Vaqt',
      id: 'ID',
      type: 'Tur',
      dataSource: 'MA\'LUMOT OQIMI',
      connectedTo: 'Global Honeypot Tarmog\'i (v4.2)',
      sourceIp: 'Manba IP'
    },
    api: {
      title: 'Dasturchilar uchun API',
      subtitle: 'DeepGuard imkoniyatlarini o\'z ilovalaringizga integratsiya qiling.',
      endpoint: 'Manzil',
      method: 'Usul',
      headers: 'Sarlavhalar',
      body: 'So\'rov tanasi',
      copy: 'Nusxalash',
      copied: 'Nusxalandi!'
    }
  },
  ru: {
    nav: {
      brand: 'DEEPGUARD.AI',
      forensics: 'Экспертиза',
      monitor: 'Мониторинг',
      api: 'API',
      systemActive: 'СИСТЕМА АКТИВНА'
    },
    hero: {
      title: 'Определение Дипфейков с',
      highlight: 'Точностью ИИ',
      subtitle: 'Загружайте видео, аудио или изображения для анализа аномалий с использованием передовых моделей компьютерного зрения и аудио-криминалистики.'
    },
    upload: {
      title: 'Загрузите медиа для анализа',
      modes: {
        video: 'Анализ Видео',
        image: 'Экспертиза Фото',
        audio: 'Голос/Аудио'
      },
      desc: 'Перетащите файлы сюда или нажмите для выбора.',
      supportedVideo: 'Поддерживается: MP4, MOV, WEBM',
      supportedImage: 'Поддерживается: JPG, PNG, WEBP',
      supportedAudio: 'Поддерживается: MP3, WAV, AAC',
      maxSize: 'МАКС 50МБ',
      errorType: 'Неподдерживаемый формат для выбранного режима.',
      errorSize: 'Файл слишком большой. Лимит 50МБ.'
    },
    status: {
      preprocessing: 'ОБРАБОТКА МЕДИА...',
      analyzing: 'СУДЕБНО-КРИМИНАЛИСТИЧЕСКИЙ АНАЛИЗ...',
      scanning: 'Сканирование артефактов...',
      failed: 'Ошибка анализа',
      tryAgain: 'Попробовать снова'
    },
    results: {
      source: 'ИСТОЧНИК',
      analyzeNew: 'Анализировать другой файл',
      verdict: 'Вердикт Системы',
      probability: 'ВЕРОЯТНОСТЬ',
      artifacts: 'Найденные Артефакты',
      flags: 'Флаги Экспертизы',
      noArtifacts: 'Значительных артефактов не обнаружено.',
      metadata: 'Метаданные',
      resolution: 'Разрешение / Формат',
      editing: 'Следы редактирования',
      detected: 'ОБНАРУЖЕНО',
      clean: 'ЧИСТО',
      software: 'ПО',
      confidence: 'Уверенность модели',
      videoAnalysis: 'Временной/Аудио Анализ',
      consistency: 'Стабильность',
      sync: 'AV Синхр / Голос',
      movement: 'Естественность'
    },
    monitor: {
      title: 'Глобальный Мониторинг Угроз',
      activeNodes: 'Активные Узлы',
      scannedToday: 'Просканировано Сегодня',
      threatsBlocked: 'Выявленные Угрозы',
      recentActivity: 'Недавняя Активность',
      status: 'Статус',
      origin: 'Источник',
      timestamp: 'Время',
      id: 'ID',
      type: 'Тип',
      dataSource: 'ПОТОК ДАННЫХ',
      connectedTo: 'Глобальная Сеть Honeypot (v4.2)',
      sourceIp: 'IP Источника'
    },
    api: {
      title: 'API для Разработчиков',
      subtitle: 'Интегрируйте возможности DeepGuard в свои приложения.',
      endpoint: 'Эндпоинт',
      method: 'Метод',
      headers: 'Заголовки',
      body: 'Тело запроса',
      copy: 'Копировать',
      copied: 'Скопировано!'
    }
  }
};