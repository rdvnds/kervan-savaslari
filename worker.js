// Kervan Savaşları game server, built 20270102-154208 from i18n.js, data.js, engine.js, social.js, online.js, server/push.js and server/srv.js
globalThis.KV_BUILD = "20270102-154208";
/* Kervan Savaşları — translations. Add fr, de, es, ru, nl, pt as new objects with the same keys and set on:true in LANGS. */
(function (root) {
  const LANGS = [
    { c: 'tr', n: 'Türkçe', on: true },
    { c: 'en', n: 'English', on: true },
    { c: 'fr', n: 'Français' },
    { c: 'de', n: 'Deutsch' },
    { c: 'es', n: 'Español' },
    { c: 'ru', n: 'Русский' },
    { c: 'nl', n: 'Nederlands' },
    { c: 'pt', n: 'Português' }
  ];

  const tr = {
    gems: 'Mücevher', balance: 'Bakiye', speedHalf: '%50 hızlandır', finishNow: 'Hemen bitir', free: 'Ücretsiz',
    sped: 'İnşaat süresi yarıya indi', finished: 'İnşaat tamamlandı',
    'err.gems': 'Yeterli mücevher yok.', 'err.notYet': 'Hemen bitirmek için kalan süre 10 dakikanın altında olmalı.',
    gemsIntro: 'Mücevher, kaynaklardan ayrı oyun içi paradır. İnşaatları hızlandırmak için kullanılır.',
    ruleHalf: 'Kalan süreyi yarıya indirir. Ücret kalan süreye göre değişir: 2 saatlik bir inşaat 50 mücevher.',
    ruleFinish: 'Kalan süre 10 dakikanın altındaysa, mücevherle binayı anında tamamlar.',
    ruleFree: 'Kalan süre 3 dakikanın altındaysa "Hemen bitir" ücretsizdir.',
    gemsWhere: 'Nereden kazanılır?', gemsEarn: 'Oyuna 150 mücevherle başlarsın. Oyun mağazaya çıktığında mücevher satın alınabilecek.',
    gameName: 'Kervan Savaşları', mapLoading: 'Harita hazırlanıyor…', sideQuests: 'Yan görevler', mainQuests: 'Ana görevler', vhint: 'Kaydır · iki parmakla yakınlaştır',
    'sq.builds': '{n} inşaat tamamla', 'sq.trained': '{n} birlik eğit', 'sq.trades': '{n} ticaret seferi yap', 'sq.profit': 'Ticaretten {n} altın kazan',
    'sq.baseRaids': '{n} haydut kervansarayı yağmala', 'sq.spies': '{n} kez çaşıt gönder', 'sq.cvRaids': '{n} rakip kervana saldır', 'sq.looted': 'Yağmadan {n} kaynak topla',
    names: 'Adlar', realHistory: 'Gerçek tarihte', 'lg.me': 'Sen', 'lg.ai': 'Haydut', 'lg.city': 'Şehir', 'lg.cv': 'Kervan', 'lg.prot': 'Korumada',
    'sea.north': 'Kuzey Denizi', 'sea.mid': 'Orta Deniz', 'sea.south': 'Güney Denizi',
    deals: 'Fırsatlar', dealsHint: 'Şu an en kârlı al-sat yolları. Fiyatlar zamanla değişir.', buyAt: 'Al', sellAt: 'Sat', perUnit: '/adet',
    'g.amber': 'Kehribar', 'g.glass': 'Cam', 'g.fur': 'Kürk',
    'nav.home': 'Han', 'nav.map': 'Harita', 'nav.army': 'Kervan', 'nav.market': 'Pazar', 'nav.reports': 'Rapor',
    r0: 'Erzak', r1: 'Malzeme', r2: 'Altın', pop: 'Nüfus', myBase: 'Kervansarayım', points: 'puan',
    raidIncoming: 'Haydutlar {base} üzerine geliyor!',
    quest: 'Görev', 'q.all': 'Tüm görevler tamam. Bravo!', reward: 'Ödül', claim: 'Al', claimed: 'Ödül alındı',
    sceneLabel: 'Kervansarayın: binalara dokun', cancel: 'İptal', buildQueue: 'İnşaat sırası', queueEmpty: 'Şu an inşaat yok. Bir bina seç ve yükselt.',
    production: 'Üretim', perHour: '/saat', capacity: 'Ambar kapasitesi', tradeSlots: 'Ticaret yeri', maxLevel: 'Azami seviye',
    build: 'İnşa et', lvl: 'Seviye {n}', notBuilt: 'İnşa edilmedi', buildings: 'Binalar', foot: 'Kervan Savaşları · ilk sürüm',
    'map.home': 'Kervansarayım', 'map.cvs': 'Yoldaki kervanlar', 'map.cvsHint': 'Haritada yürüyen develer kervanlardır. Ne taşıdıklarını görmek için çaşıt gönder.',
    rumor: 'Söylenti: bir kervan', caravan: 'Kervan',
    'st.att': 'Saldırı', 'st.def': 'Savunma (piyade/süvari/okçu)', 'st.carry': 'Taşıma', 'st.spd': 'Bir kareyi geçme süresi (dk:sn)',
    'mv.incoming': 'Baskın geliyor: {from}', 'mv.back': 'Dönüyor', 'mv.trade': 'Ticaret', 'mv.spy': 'Çaşıtlar', 'mv.raid': 'Yağma', 'mv.hijack': 'Kaçırma', 'mv.conquer': 'Fetih',
    nextUnit: 'Sıradaki:', max: 'En çok', train: 'Eğit', atHome: 'Kervansaraydaki birlikler',
    armyHint: 'Katır ve develer yük taşır; muhafızlar kervanı ve kervansarayı korur; akıncılar yağmalar.',
    movements: 'Hareketler', noMoves: 'Yolda kimse yok.',
    city: 'Şehir', cheapHere: 'burada ucuz', dearHere: 'burada pahalı', trade: 'Ticaret',
    tradeIntro: 'Kervanını bir şehre gönder: yanındaki malları satar, aldığın altınla o şehrin ucuz malını alıp döner.',
    newTrade: 'Kervan gönder', inventory: 'Ambardaki mallar', bestSell: 'En iyi satış', noGoods: 'Henüz mal yok. İlk seferde bir şehirden ucuz mal al.',
    onRoad: 'Yoldaki ticaret kervanların', prices: 'Şehir fiyatları',
    'rp.trade': 'Ticaret: {city}', 'rp.ambushWin': 'Pusu püskürtüldü', 'rp.ambushLose': 'Kervanın yağmalandı',
    'rp.gone': 'Hedef bulunamadı', 'rp.spyOk': 'Çaşıt raporu: {n}', 'rp.spyFail': 'Çaşıtlar yakalandı: {n}',
    'rp.conquered': '{n} fethedildi!', 'rp.captured': 'Kervan ele geçirildi: {n}', 'rp.raid': 'Yağma: {n}', 'rp.hijack': 'Kaçırma: {n}', 'rp.conquer': 'Fetih: {n}',
    'rp.defWin': 'Baskın püskürtüldü', 'rp.defLose': 'Kervansarayın yağmalandı', victory: 'Zafer', defeat: 'Yenilgi',
    reports: 'Raporlar', quests: 'Görevler', readAll: 'Hepsini okundu say', noReports: 'Henüz rapor yok.', close: 'Kapat',
    'ef.main': 'İnşaat süresi −%{p}', 'ef.prod': '{r}: {n}/saat', 'ef.store': 'Her kaynaktan {n}', 'ef.dorm': 'Nüfus sınırı {n}',
    'ef.slaughter': 'Katır {m}, deve {c} sürede kesilir', 'ef.market': '{n} kervan aynı anda yolda', 'ef.wall': 'Savunma +%{p}, temel savunma {n}', 'ef.train': 'Eğitim süresi −%{p}', 'ef.none': 'Henüz etkisi yok',
    requires: 'Gerekli', costFor: '{n}. seviye maliyeti', duration: 'Süre', upgradeTo: '{n}. seviyeye yükselt', goTrain: 'Birlik eğit',
    now: 'Şimdi', next: 'Sonraki', building: 'İnşa ediliyor',
    cityMarket: 'Şehir pazarı', route: 'Yol', muleTime: 'Katırla {t}', sellsCheap: 'ucuza satar', buysDear: 'pahalıya alır', sendHere: 'Buraya kervan gönder',
    banditInn: 'Haydut kervansarayı', aiIntro: 'Haydutların ele geçirdiği bir kervansaray. Yağmalayıp kaynaklarını alabilir ya da bir Vali ile fethedebilirsin.',
    distance: 'Uzaklık', raiderTime: 'akıncıyla {t}', spearTime: 'mızraklıyla {t}', intel: 'İstihbarat', intelFrom: '{a} alınan bilgi', resources: 'Kaynaklar',
    loyalty: 'Refah', noIntel: 'Bilgi yok. Askerlerini ve kaynaklarını görmek için çaşıt gönder.',
    'act.spy': 'Çaşıt gönder', 'act.raid': 'Yağmala', 'act.conquer': 'Fethet', 'act.hijack': 'Kaçır',
    needSpies: 'Çaşıt göndermek için Çaşıt Hanesi kurup çaşıt eğitmelisin.', needGov: 'Fetih için Divanhane\'de Vali eğitmelisin.',
    cvGone: 'Bu kervan artık yolda değil.', arrives: 'Şehre varış', size: 'Büyüklük', cargo: 'Yük', guards: 'Muhafızlar ve hayvanlar',
    rumorText: 'Bu kervanın kimin olduğunu ve nereye gittiğini görüyorsun ama ne taşıdığını ve kaç muhafızı olduğunu bilmiyorsun. Çaşıt gönderirsen içini görürsün ve kervan ürküp yavaşlar. İstersen çaşıtsız da yağmalayabilir ya da kaçırabilirsin.',
    hijackHint: 'Yağma yükün bir kısmını alır. Kaçırmada her Kervanbaşı refahı düşürür; sıfırlanınca hayvanlar ve tüm yük senin olur.',
    spyIntro: 'Çaşıtlar hedefe ulaşıp bilgi toplar. Köylerde sadece çaşıtlar çaşıtlarla karşılaşır: köydeki her çaşıt bir buçuk çaşıt sayılır. Yakalananlar geri dönmez; ne kadar çok çaşıt dönerse o kadar çok şey görülür.',
    all: 'Tümü', sendSpies: 'Çaşıtları gönder', 'actHint.raid': 'Kazanırsan taşıyabildiğin kadarını alırsın.',
    'actHint.hijack': 'Kazanırsan her Kervanbaşı refahı 25–40 düşürür. Refah sıfırlanırsa kervan senin olur; bir Kervanbaşı ona liderlik etmek için kalır.',
    'actHint.conquer': 'Kazanırsan refah 20–35 düşer. Bir saldırıda kaç Vali olursa olsun yalnız biri sayılır; Valileri ayrı dalgalarla gönder (4 dalga çoğu zaman yeter, 5 dalga kesin fetih). Sıfırlanınca kervansaray senin olur; bir Vali orada kalır.',
    noSoldiers: 'Evde savaşçı yok. Talimhanede ya da Ahırda birlik eğit.', sendArmy: 'Orduyu gönder',
    tradeSub: 'Sat, al, kârla dön', destination: 'Hedef şehir', animalsGuards: 'Hayvanlar ve muhafızlar', noAnimals: 'Evde hayvan ya da muhafız yok.',
    toSell: 'Satılacak mallar', noGoodsSell: 'Satacak malın yok; bu sefer sadece alım yapabilirsin.', goldToBuy: 'Alım için altın', buyThere: 'Orada ne alınsın?',
    buyNothing: 'Hiçbir şey', cheapTag: 'ucuz', sendCaravan: 'Kervanı yola çıkar',
    sold: 'Satılanlar', bought: 'Alınanlar', goldBack: 'Eve dönen (harcanmayan) altın',
    ambushWinText: 'Haydutlar kervanına saldırdı ama muhafızların onları püskürttü.', ambushLoseText: 'Haydutlar kervanını bastı. Muhafızların düştü, yükünün bir kısmı gitti.',
    powers: 'Güçler', bandits: 'Haydutlar', yourCaravan: 'Kervanın', lost: 'Kayıp', goneText: 'Birliklerin vardığında hedef artık orada değildi ve geri döndüler.',
    spyFailText: '{n} çaşıtın yakalandı. Daha çok çaşıtla tekrar dene.', spyCvText: '{a} → {b} yolundaki kervan bulundu. Şehre varana kadar haritada görünecek.',
    toTarget: 'Hedefe git', defenders: 'Savunanlar', conqText: '{n} artık senin! Üstteki addan kervansaraylar arasında geçiş yapabilirsin.',
    captText: 'Kervan artık senin! Hayvanlar ve yük eve dönüyor.', yourArmy: 'Ordun', loot: 'Ganimet', capturedAnimals: 'Ele geçen hayvanlar',
    lostAll: 'Saldırı başarısız oldu, birliklerin geri dönmedi.', defWinText: '{from} haydutları kervansarayına saldırdı ama geri püskürtüldü.',
    defLoseText: '{from} haydutları kervansarayını bastı.', defTip: 'İpucu: Evde mızraklı ve yeniçeri tut, Suru yükselt.',
    settings: 'Ayarlar', language: 'Dil', soon: 'yakında', soonText: 'Bu dil yakında geliyor.', baseName: 'Kervansaray adı', save: 'Kaydet', saved: 'Kaydedildi',
    help: 'Yardım', howTo: 'Nasıl oynanır', newGame: 'Yeni oyun', resetGame: 'Yeniden başla', resetSure: 'Emin misin? Tüm ilerleme silinir.', resetYes: 'Evet, sıfırla',
    version: 'Sürüm 0.5 (online) · Türkçe ve İngilizce. Fransızca, Almanca, İspanyolca, Rusça, Hollandaca ve Portekizce yakında.',
    myBases: 'Kervansaraylarım', welcome: 'Kervan Savaşları\'na hoş geldin', welcomeSub: 'Ticaret yollarında kervanını büyüt',
    h1t: 'Kervansarayını büyüt', h1: 'Erzak, Malzeme ve Altın binaları adlarındaki kaynağı üretir. Yükselttikçe üretim artar.',
    h2t: 'Ucuza al, pahalıya sat', h2: 'Menü → Pazar\'dan kervan gönder. Her şehir bazı malları ucuza satar, bazılarını pahalıya alır.',
    h3t: 'Kervanını koru', h3: 'Diğer oyuncular kervanını çaşıtlayıp yağmalayabilir. Kervanının yanına muhafız kat.',
    h4t: 'Kervan avı', h4: 'Haritada yürüyen develer rakip kervanlardır. Doğrudan yağmalayabilir ya da Kervanbaşı ile kaçırabilirsin; önce çaşıt gönderirsen muhafızları görür, kervanı yavaşlatırsın.',
    h5t: 'Fethet', h5: 'Divanhane\'de Vali yetiştir ve haydut kervansaraylarını fethet. Baskınlara karşı evde Sur ve muhafız tut.',
    proto: 'Bu dünya bizim: şehirler hayali ama her biri gerçek tarihteki bir yerden esinlendi. Haritada arkadaşların ve haydut kervansarayları var. İlerlemen hesabına kaydedilir.', start: 'Başla',
    awayTitle: 'Sen yokken', awayFor: '{t} boyunca kervansarayın çalıştı', awayFull: 'Ambarın dolu ({c}). Ambar dolunca üretim durur; ambarı yükselt ya da kaynakları harca.', awayFullN: '{n} köyünde ambar dolu. Ambar dolunca üretim durur.', awayStoreUp: 'Ambarı yükselt', awayBuilt: 'Biten inşaat', awayTrained: 'Eğitilen', gained: 'Üretilen', newReports: 'Yeni rapor', continue: 'Devam',
    arrival: 'Varış', spyOdds: 'Hedefte çaşıt varsa yakalanma şansı artar.', load: 'Yük', estSale: 'Tahmini satış', estBuy: 'Tahmini alım',
    travel: 'Yol (tek yön)', roundTrip: 'gidiş-dönüş', road: 'Yol durumu', dangerHint: 'Bu yolda pusu riski var. Yanına mızraklı ve yeniçeri katmak iyi olur.',
    danger0: 'Güvenli yol', danger1: 'Az tehlikeli', danger2: 'Tehlikeli', danger3: 'Çok tehlikeli',
    queued: '{b} sıraya alındı', training: '{n} {u} eğitiliyor', sent: 'Yola çıktılar', caravanLeft: 'Kervan {c} yolunda',
    none: 'Yok',
    'ago.now': 'az önce', 'ago.m': '{n} dk önce', 'ago.h': '{n} sa önce', 'ago.d': '{n} gün önce',
    'err.max': 'Azami seviyede.', 'err.req': 'Önce gereken binaları kur.', 'err.queue': 'İnşaat sırası dolu. Premium ile sıra 10\'a çıkar.', 'err.res': 'Yeterli kaynak yok.', 'err.pop': 'Nüfus dolu. Daha fazla birlik için Koğuş\'u yükselt.',
    'err.num': 'Bir sayı gir.', 'err.noUnits': 'Birlik seçmedin.', 'err.units': 'Evde o kadar birlik yok.', 'err.noPack': 'Yük taşımak için katır ya da deve lazım.',
    'err.goods': 'Ambarda o kadar mal yok.', 'err.cap': 'Hayvanların bu kadar yükü taşıyamaz.', 'err.gold': 'O kadar altının yok.',
    'err.slots': 'Tüm ticaret yerleri dolu. Pazarı yükselt.', 'err.gone': 'Hedef artık orada değil.', 'err.late': 'Bu kervana yetişemezsin; şehre senden önce varır.',
    'err.intel': 'Saldırmadan önce çaşıt gönderip kervanı bulmalısın.', 'err.noAtt': 'Saldırı gücü olan birlik seç.',
    'err.needLeader': 'Kaçırmak için en az 1 Kervanbaşı gerekli.', 'err.needGov': 'Fetih için en az 1 Vali gerekli.', 'err.x': 'Olmadı.',
    'b.main': 'Ana Han', 'b.farm': 'Erzak', 'b.lumber': 'Malzeme', 'b.inn': 'Altın', 'b.store': 'Ambar', 'b.treasury': 'Hazine', 'b.dorm': 'Koğuş',
    'b.market': 'Pazar', 'b.stable': 'Ahır', 'b.slaughter': 'Kesimhane', 'b.barracks': 'Talimhane', 'b.wall': 'Sur', 'b.spies': 'Çaşıt Hanesi', 'b.divan': 'Divanhane',
    'bs.main': 'Han', 'bs.farm': 'Erzak', 'bs.lumber': 'Malzeme', 'bs.inn': 'Altın', 'bs.store': 'Ambar', 'bs.treasury': 'Hazine', 'bs.dorm': 'Koğuş',
    'bs.market': 'Pazar', 'bs.stable': 'Ahır', 'bs.barracks': 'Talimhane', 'bs.wall': 'Sur', 'bs.spies': 'Çaşıtlar', 'bs.divan': 'Divan',
    'bd.main': 'Kervansarayın kalbi. Seviyesi arttıkça inşaatlar hızlanır ve yeni binalar açılır.',
    'bd.farm': 'Kervanlarını ve askerlerini besleyen erzakı üretir.',
    'bd.lumber': 'Kereste, demir ve deriyi işleyip malzeme üretir.',
    'bd.inn': 'Yolcular burada konaklar ve altın bırakır. Kervansarayların asıl geliri buydu.',
    'bd.store': 'Kaynakların ve ticaret mallarının ne kadar birikebileceğini belirler. Dolunca üretim durur; kervandan ve yağmadan gelenler Hazine binasında bekler ve yer açılınca ambara geçer.',
    'bd.treasury': 'Ambar doluyken kervandan, yağmadan, ödüllerden ve iadelerden gelenleri saklar; hiçbiri çöpe gitmez. Ambarda yer açıldıkça kendiliğinden ambara geçer. Hazine yağmalanamaz; seviyesi arttıkça daha çok alır.',
    'ef.treasury': 'Her kaynaktan {n} saklar',
    'bd.dorm': 'Askerlerin ve katırcıların kaldığı yer. Nüfus sınırını belirler.',
    'bd.market': 'Her seviye, aynı anda yolda olabilecek bir ticaret kervanı daha demek.',
    'bd.stable': 'Katır ve deve yetiştirir. Akıncılar için de gereklidir.',
    'bd.slaughter': 'Katır ve deveyi keser, karşılığında et verir. Et şehirlerde satılır ya da Kaynak dönüştür ile erzağa veya altına çevrilir. Kesilen hayvanın Koğuştaki yeri açılır.',
    'bd.barracks': 'Muhafızları, akıncıları ve kervanbaşılarını eğitir.',
    'bd.wall': 'Kervansarayın savunmasını güçlendirir; haydut baskınlarına karşı ilk kalkan.',
    'bd.spies': 'Rakip kervanların rotasını ve yükünü öğrenecek çaşıtları yetiştirir.',
    'bd.divan': 'Kervansaray fethedebilen valileri atar.',
    'u.mule': 'Katır', 'u.camel': 'Deve', 'u.spear': 'Mızraklı', 'u.sword': 'Yeniçeri', 'u.axe': 'Baltacı', 'u.archer': 'Kemankeş',
    'u.raider': 'Akıncı', 'u.harcher': 'Sipahi', 'u.spy': 'Çaşıt', 'u.leader': 'Kervanbaşı', 'u.gov': 'Vali',
    'ud.mule': '50 yük taşır, hızlıdır.', 'ud.camel': '150 yük taşır; yavaş ama güçlü.', 'ud.spear': 'Süvarilere karşı güçlü savunma.',
    'ud.sword': 'Piyade ve okçulara karşı sağlam savunma.', 'ud.axe': 'Ucuz ve sert piyade saldırısı.', 'ud.archer': 'Piyadeye karşı iyi savunma.',
    'ud.raider': 'Hızlı süvari; yağmanın ustası, çok yük taşır.', 'ud.harcher': 'Hızlı okçu saldırısı; süvari savunmasını aşar.',
    'ud.spy': 'Hedefin askerlerini, yükünü ve rotasını öğrenir.', 'ud.leader': 'Kazanılan saldırıda kervanın refahını düşürür.',
    'ud.gov': 'Kazanılan saldırıda kervansarayın refahını düşürür.',
    'g.silk': 'İpek', 'g.spice': 'Baharat', 'g.carpet': 'Halı', 'g.oil': 'Zeytinyağı', 'g.salt': 'Tuz', 'g.meat': 'Et',
    'q.farm2': 'Erzak binasını 2. seviyeye yükselt', 'q.lumber2': 'Malzeme binasını 2. seviyeye yükselt', 'q.inn2': 'Altın binasını 2. seviyeye yükselt',
    'q.trade1': 'İlk ticaret kervanını gönder (Menü → Kervan seferi)', 'q.main3': 'Ana Han\'ı 3. seviyeye yükselt', 'q.dorm5': 'Koğuşu 5. seviyeye yükselt', 'q.res5': 'Erzak, Malzeme ve Altın binalarını 5. seviyeye yükselt', 'q.wall3': 'Suru 3. seviyeye yükselt', 'q.axe30': '30 baltacıya ulaş', 'q.store10': 'Ambarı 10. seviyeye yükselt', 'q.res10': 'Erzak, Malzeme ve Altın binalarını 10. seviyeye yükselt', 'q.main10': 'Ana Han\'ı 10. seviyeye yükselt', 'q.dorm10': 'Koğuşu 10. seviyeye yükselt', 'q.army100': '100 askere ulaş (mızraklı, yeniçeri, baltacı, kemankeş, akıncı ve sipahi)', 'q.market10': 'Pazarı 10. seviyeye yükselt', 'q.res15': 'Erzak, Malzeme ve Altın binalarını 15. seviyeye yükselt', 'q.store20': 'Ambarı 20. seviyeye yükselt (Vali için yer açılır)', 'q.main20': 'Ana Han\'ı 20. seviyeye yükselt', 'q.lumber20': 'Malzeme binasını 20. seviyeye yükselt', 'q.gov1': 'Bir Vali eğit', 'q.store3': 'Ambarı 3. seviyeye yükselt', 'q.trade2': 'İlk ticaretini tamamla (kervanın şehre varsın)', 'q.stable1': 'Ahır inşa et', 'q.mule10': '10 katıra ulaş', 'q.barracks1': 'Talimhane inşa et',
    'q.spear15': '15 mızraklıya ulaş', 'q.raid1': 'Bir haydut kervansarayını yağmala', 'q.spies1': 'Çaşıt Hanesi inşa et', 'q.spy1': 'Çaşıt gönder',
    'q.cvraid1': 'Bir rakip kervanı yağmala', 'q.store6': 'Ambarı 6. seviyeye yükselt', 'q.leader1': 'Bir Kervanbaşı eğit', 'q.hijack1': 'Bir kervanı kaçır',
    'q.divan1': 'Divanhane inşa et', 'q.conquer1': 'Vali ile bir kervansarayı fethet'
  };

  const en = {
    gems: 'Gems', balance: 'Balance', speedHalf: 'Speed up 50%', finishNow: 'Finish now', free: 'Free',
    sped: 'Build time halved', finished: 'Construction complete',
    'err.gems': 'Not enough gems.', 'err.notYet': 'You can finish instantly once less than 10 minutes are left.',
    gemsIntro: 'Gems are an in-game currency, separate from resources. You use them to speed up construction.',
    ruleHalf: 'Halves the time left. The price depends on the time left: a 2-hour build costs 50 gems.',
    ruleFinish: 'With less than 10 minutes left, completes the building at once for gems.',
    ruleFree: 'With less than 3 minutes left, "Finish now" is free.',
    gemsWhere: 'Where do gems come from?', gemsEarn: 'You start with 150 gems. Once the game is in the app stores, gems can be bought.',
    gameName: 'Caravan Wars', mapLoading: 'Preparing the map…', sideQuests: 'Side quests', mainQuests: 'Main quests', vhint: 'Drag to move · pinch to zoom',
    'sq.builds': 'Complete {n} constructions', 'sq.trained': 'Train {n} units', 'sq.trades': 'Make {n} trade runs', 'sq.profit': 'Earn {n} gold from trade',
    'sq.baseRaids': 'Plunder {n} merchant caravanserais', 'sq.spies': 'Send spies {n} times', 'sq.cvRaids': 'Attack {n} rival caravans', 'sq.looted': 'Loot {n} resources',
    names: 'Names', realHistory: 'In real history', 'lg.me': 'You', 'lg.ai': 'Bandits', 'lg.city': 'City', 'lg.cv': 'Caravan', 'lg.prot': 'Shielded',
    'sea.north': 'Northern Sea', 'sea.mid': 'Middle Sea', 'sea.south': 'Southern Sea',
    deals: 'Best deals', dealsHint: 'The most profitable buy-and-sell runs right now. Prices change over time.', buyAt: 'Buy', sellAt: 'Sell', perUnit: '/unit',
    'g.amber': 'Amber', 'g.glass': 'Glass', 'g.fur': 'Fur',
    'nav.home': 'Inn', 'nav.map': 'Map', 'nav.army': 'Caravan', 'nav.market': 'Market', 'nav.reports': 'Reports',
    r0: 'Provisions', r1: 'Materials', r2: 'Gold', pop: 'Population', myBase: 'My Caravanserai', points: 'points',
    raidIncoming: 'Bandits are riding on {base}!',
    quest: 'Quest', 'q.all': 'All quests done. Well played!', reward: 'Reward', claim: 'Claim', claimed: 'Reward claimed',
    sceneLabel: 'Your caravanserai: tap a building', cancel: 'Cancel', buildQueue: 'Build queue', queueEmpty: 'Nothing is being built. Pick a building and upgrade it.',
    production: 'Production', perHour: '/hour', capacity: 'Storage', tradeSlots: 'Trade slots', maxLevel: 'Max level',
    build: 'Build', lvl: 'Level {n}', notBuilt: 'Not built', buildings: 'Buildings', foot: 'Caravan Wars · first version',
    'map.home': 'My caravanserai', 'map.cvs': 'Caravans on the road', 'map.cvsHint': 'The walking camels on the map are caravans. Send spies to see what they carry.',
    rumor: 'Rumour: a caravan', caravan: 'Caravan',
    'st.att': 'Attack', 'st.def': 'Defence (infantry/cavalry/archer)', 'st.carry': 'Carry', 'st.spd': 'Time to cross one field (min:s)',
    'mv.incoming': 'Raid incoming: {from}', 'mv.back': 'Returning', 'mv.trade': 'Trade', 'mv.spy': 'Spies', 'mv.raid': 'Plunder', 'mv.hijack': 'Hijack', 'mv.conquer': 'Conquest',
    nextUnit: 'Next:', max: 'Max', train: 'Train', atHome: 'Units at the caravanserai',
    armyHint: 'Mules and camels carry goods; guards protect your caravan and caravanserai; raiders plunder.',
    movements: 'Movements', noMoves: 'Nobody is on the road.',
    city: 'City', cheapHere: 'cheap here', dearHere: 'dear here', trade: 'Trade',
    tradeIntro: 'Send your caravan to a city: it sells the goods it carries, buys that city\'s cheap goods with the gold and comes back.',
    newTrade: 'Send caravan', inventory: 'Goods in storage', bestSell: 'Best price', noGoods: 'No goods yet. On your first trip, buy something cheap in a city.',
    onRoad: 'Your trade caravans on the road', prices: 'City prices',
    'rp.trade': 'Trade: {city}', 'rp.ambushWin': 'Ambush beaten off', 'rp.ambushLose': 'Your caravan was robbed',
    'rp.gone': 'Target not found', 'rp.spyOk': 'Spy report: {n}', 'rp.spyFail': 'Spies caught: {n}',
    'rp.conquered': '{n} conquered!', 'rp.captured': 'Caravan captured: {n}', 'rp.raid': 'Plunder: {n}', 'rp.hijack': 'Hijack: {n}', 'rp.conquer': 'Conquest: {n}',
    'rp.defWin': 'Raid beaten off', 'rp.defLose': 'Your caravanserai was plundered', victory: 'Victory', defeat: 'Defeat',
    reports: 'Reports', quests: 'Quests', readAll: 'Mark all read', noReports: 'No reports yet.', close: 'Close',
    'ef.main': 'Build time −{p}%', 'ef.prod': '{r}: {n}/hour', 'ef.store': '{n} of each resource', 'ef.dorm': 'Population limit {n}',
    'ef.slaughter': 'A mule takes {m}, a camel {c}', 'ef.market': '{n} caravans on the road at once', 'ef.wall': 'Defence +{p}%, base defence {n}', 'ef.train': 'Training time −{p}%', 'ef.none': 'No effect yet',
    requires: 'Requires', costFor: 'Cost for level {n}', duration: 'Time', upgradeTo: 'Upgrade to level {n}', goTrain: 'Train units',
    now: 'Now', next: 'Next', building: 'Building',
    cityMarket: 'City market', route: 'Road', muleTime: '{t} by mule', sellsCheap: 'sells cheap', buysDear: 'pays well', sendHere: 'Send a caravan here',
    banditInn: 'Bandit caravanserai', aiIntro: 'A caravanserai held by bandits. Plunder it for resources, or take it over with a Governor.',
    distance: 'Distance', raiderTime: '{t} with raiders', spearTime: '{t} with spearmen', intel: 'Intelligence', intelFrom: 'From {a}', resources: 'Resources',
    loyalty: 'Prosperity', noIntel: 'No information. Send spies to see its troops and resources.',
    'act.spy': 'Send spies', 'act.raid': 'Plunder', 'act.conquer': 'Conquer', 'act.hijack': 'Hijack',
    needSpies: 'To send spies, build the Spy House and train spies.', needGov: 'To conquer, train a Governor in the Council Hall.',
    cvGone: 'This caravan is no longer on the road.', arrives: 'Reaches the city in', size: 'Size', cargo: 'Cargo', guards: 'Guards and animals',
    rumorText: 'You can see whose caravan this is and where it is heading, but not what it carries or how many guards it has. Spies show what is inside and spook it so it slows down. You can also plunder or hijack it without spying.',
    hijackHint: 'Plunder takes part of the cargo. When hijacking, each Caravan Master lowers prosperity; at zero, the animals and all the cargo are yours.',
    spyIntro: 'Spies reach the target and gather information. In villages only spies meet spies: each spy in the village counts as one and a half. Caught spies don\'t come back; the more come back, the more they see.',
    all: 'All', sendSpies: 'Send the spies', 'actHint.raid': 'If you win, you take as much as you can carry.',
    'actHint.hijack': 'If you win, each Caravan Master lowers prosperity by 25–40. At zero the caravan is yours; one Caravan Master stays to lead it.',
    'actHint.conquer': 'If you win, prosperity drops by 20–35. However many Governors ride in one attack, only one counts; send them in separate waves (4 waves usually do it, 5 always conquer). At zero the caravanserai is yours; one Governor stays there.',
    noSoldiers: 'No fighters at home. Train some in the Drill Hall or the Stable.', sendArmy: 'Send the army',
    tradeSub: 'Sell, buy, come back richer', destination: 'Destination', animalsGuards: 'Animals and guards', noAnimals: 'No animals or guards at home.',
    toSell: 'Goods to sell', noGoodsSell: 'Nothing to sell yet; this trip can only buy.', goldToBuy: 'Gold for buying', buyThere: 'What to buy there?',
    buyNothing: 'Nothing', cheapTag: 'cheap', sendCaravan: 'Send the caravan',
    sold: 'Sold', bought: 'Bought', goldBack: 'Unspent gold coming home',
    ambushWinText: 'Bandits attacked your caravan, but your guards drove them off.', ambushLoseText: 'Bandits overran your caravan. Your guards fell and part of the cargo is gone.',
    powers: 'Strength', bandits: 'Bandits', yourCaravan: 'Your caravan', lost: 'Lost', goneText: 'When your troops arrived the target was gone, so they turned back.',
    spyFailText: '{n} of your spies were caught. Try again with more spies.', spyCvText: 'Found the caravan on the {a} → {b} road. It stays visible on the map until it reaches the city.',
    toTarget: 'Go to target', defenders: 'Defenders', conqText: '{n} is yours! Switch between caravanserais from the name at the top.',
    captText: 'The caravan is yours! Its animals and cargo are heading home.', yourArmy: 'Your army', loot: 'Loot', capturedAnimals: 'Captured animals',
    lostAll: 'The attack failed and your troops did not return.', defWinText: 'Bandits from {from} attacked your caravanserai and were driven off.',
    defLoseText: 'Bandits from {from} plundered your caravanserai.', defTip: 'Tip: keep spearmen and Janissaries at home and upgrade your Walls.',
    settings: 'Settings', language: 'Language', soon: 'soon', soonText: 'This language is coming soon.', baseName: 'Caravanserai name', save: 'Save', saved: 'Saved',
    help: 'Help', howTo: 'How to play', newGame: 'New game', resetGame: 'Start again', resetSure: 'Are you sure? All progress will be erased.', resetYes: 'Yes, reset',
    version: 'Version 0.5 (online) · Turkish and English. French, German, Spanish, Russian, Dutch and Portuguese coming soon.',
    myBases: 'My caravanserais', welcome: 'Welcome to Caravan Wars', welcomeSub: 'Grow your caravan along the trade roads',
    h1t: 'Grow your caravanserai', h1: 'The Provisions, Materials and Gold buildings produce the resource they are named after. Upgrade them to produce more.',
    h2t: 'Buy low, sell high', h2: 'Send caravans from Menu → Market. Each city sells some goods cheaply and pays well for others.',
    h3t: 'Guard your caravan', h3: 'Other players can spy on your caravan and raid it. Send guards along with your caravan.',
    h4t: 'Caravan hunting', h4: 'The walking camels on the map are rival caravans. Plunder them or hijack them with a Caravan Master; spy first to see the guards and slow the caravan down.',
    h5t: 'Conquer', h5: 'Raise Governors in the Council Hall and take over merchant caravanserais. Keep walls and guards at home against raids.',
    proto: 'This world is our own: the cities are invented, but each is inspired by a real place in history. Your friends and bandit strongholds share the map. Your progress is saved to your account.', start: 'Start',
    awayTitle: 'While you were away', awayFor: 'Your caravanserai kept working for {t}', awayFull: 'Your storehouse is full ({c}). Production stops when it is full; upgrade it or spend resources.', awayFullN: 'The storehouse is full in {n} of your villages. Production stops when it is full.', awayStoreUp: 'Upgrade storehouse', awayBuilt: 'Finished building', awayTrained: 'Trained', gained: 'Produced', newReports: 'New reports', continue: 'Continue',
    arrival: 'Arrival', spyOdds: 'Spies at the target raise the risk of being caught.', load: 'Load', estSale: 'Estimated sale', estBuy: 'Estimated purchase',
    travel: 'Travel (one way)', roundTrip: 'round trip', road: 'Road', dangerHint: 'There is a risk of ambush on this road. Taking spearmen and Janissaries along is wise.',
    danger0: 'Safe road', danger1: 'Low risk', danger2: 'Dangerous', danger3: 'Very dangerous',
    queued: '{b} added to the queue', training: 'Training {n} {u}', sent: 'They\'re on their way', caravanLeft: 'Caravan on its way to {c}',
    none: 'None',
    'ago.now': 'just now', 'ago.m': '{n} min ago', 'ago.h': '{n} h ago', 'ago.d': '{n} d ago',
    'err.max': 'Already at max level.', 'err.req': 'Build the required buildings first.', 'err.queue': 'The build queue is full. Premium raises it to 10.', 'err.res': 'Not enough resources.', 'err.pop': 'Population is full. Upgrade the Lodgings to train more.',
    'err.num': 'Enter a number.', 'err.noUnits': 'No units selected.', 'err.units': 'You don\'t have that many units at home.', 'err.noPack': 'You need mules or camels to carry goods.',
    'err.goods': 'Not that many goods in storage.', 'err.cap': 'Your animals can\'t carry that much.', 'err.gold': 'You don\'t have that much gold.',
    'err.slots': 'All trade slots are in use. Upgrade the Market.', 'err.gone': 'The target is gone.', 'err.late': 'You can\'t catch this caravan; it reaches the city first.',
    'err.intel': 'Send spies to find this caravan before you attack.', 'err.noAtt': 'Choose units with attack power.',
    'err.needLeader': 'Hijacking needs at least 1 Caravan Master.', 'err.needGov': 'Conquest needs at least 1 Governor.', 'err.x': 'That didn\'t work.',
    'b.main': 'Main Hall', 'b.farm': 'Provisions', 'b.lumber': 'Materials', 'b.inn': 'Gold', 'b.store': 'Storehouse', 'b.treasury': 'Treasury', 'b.dorm': 'Lodgings',
    'b.market': 'Market', 'b.stable': 'Stable', 'b.slaughter': 'Slaughterhouse', 'b.barracks': 'Drill Hall', 'b.wall': 'Walls', 'b.spies': 'Spy House', 'b.divan': 'Council Hall',
    'bs.main': 'Hall', 'bs.farm': 'Provisions', 'bs.lumber': 'Materials', 'bs.inn': 'Gold', 'bs.store': 'Store', 'bs.treasury': 'Treasury', 'bs.dorm': 'Lodging',
    'bs.market': 'Market', 'bs.stable': 'Stable', 'bs.barracks': 'Drill Hall', 'bs.wall': 'Walls', 'bs.spies': 'Spies', 'bs.divan': 'Council',
    'bd.main': 'The heart of your caravanserai. Higher levels build faster and unlock new buildings.',
    'bd.farm': 'Produces the provisions that feed your caravans and soldiers.',
    'bd.lumber': 'Works timber, iron and leather into building materials.',
    'bd.inn': 'Travellers stay the night and pay in gold, the original income of every caravanserai.',
    'bd.store': 'Sets how many resources and trade goods you can keep. When full, production stops; what caravans and loot bring waits in the Treasury building and moves in as room appears.',
    'bd.treasury': 'Keeps what caravans, loot, rewards and refunds bring while the storehouse is full, so nothing is thrown away. It moves into the storehouse by itself as room appears. The Treasury cannot be looted and holds more at higher levels.',
    'ef.treasury': 'Keeps {n} of each resource',
    'bd.dorm': 'Where soldiers and drivers sleep. Sets your population limit.',
    'bd.market': 'Each level lets one more trade caravan be on the road at once.',
    'bd.stable': 'Breeds mules and camels. Raiders need it too.',
    'bd.slaughter': 'Slaughters mules and camels for meat. Meat sells in the cities or turns into provisions or gold (Convert resources). A slaughtered animal frees its room in the Dormitory.',
    'bd.barracks': 'Trains guards, raiders and caravan masters.',
    'bd.wall': 'Strengthens your caravanserai\'s defence: the first shield against bandit raids.',
    'bd.spies': 'Trains spies who find out where rival caravans go and what they carry.',
    'bd.divan': 'Appoints governors who can take over caravanserais.',
    'u.mule': 'Mule', 'u.camel': 'Camel', 'u.spear': 'Spearman', 'u.sword': 'Janissary', 'u.axe': 'Axeman', 'u.archer': 'Bowman',
    'u.raider': 'Raider', 'u.harcher': 'Sipahi', 'u.spy': 'Spy', 'u.leader': 'Caravan Master', 'u.gov': 'Governor',
    'ud.mule': 'Carries 50, quick.', 'ud.camel': 'Carries 150; slow but strong.', 'ud.spear': 'Strong defence against cavalry.',
    'ud.sword': 'Solid defence against infantry and archers.', 'ud.axe': 'Cheap, hard-hitting infantry attack.', 'ud.archer': 'Good defence against infantry.',
    'ud.raider': 'Fast cavalry; master of plunder, carries a lot.', 'ud.harcher': 'Fast archer attack; gets past cavalry defence.',
    'ud.spy': 'Learns a target\'s troops, cargo and route.', 'ud.leader': 'Lowers a caravan\'s prosperity after a won battle.',
    'ud.gov': 'Lowers a caravanserai\'s prosperity after a won battle.',
    'g.silk': 'Silk', 'g.spice': 'Spices', 'g.carpet': 'Carpets', 'g.oil': 'Olive oil', 'g.salt': 'Salt', 'g.meat': 'Meat',
    'q.farm2': 'Upgrade the Provisions building to level 2', 'q.lumber2': 'Upgrade the Materials building to level 2', 'q.inn2': 'Upgrade the Gold building to level 2',
    'q.trade1': 'Send your first trade caravan (Menu → New caravan)', 'q.main3': 'Upgrade the Main Hall to level 3', 'q.dorm5': 'Upgrade the Lodgings to level 5', 'q.res5': 'Upgrade the Provisions, Materials and Gold buildings to level 5', 'q.wall3': 'Upgrade the Walls to level 3', 'q.axe30': 'Own 30 axemen', 'q.store10': 'Upgrade the Storehouse to level 10', 'q.res10': 'Upgrade the Provisions, Materials and Gold buildings to level 10', 'q.main10': 'Upgrade the Main Hall to level 10', 'q.dorm10': 'Upgrade the Lodgings to level 10', 'q.army100': 'Own 100 soldiers (spearmen, Janissaries, axemen, bowmen, raiders and Sipahis)', 'q.market10': 'Upgrade the Market to level 10', 'q.res15': 'Upgrade the Provisions, Materials and Gold buildings to level 15', 'q.store20': 'Upgrade the Storehouse to level 20 (room for a Governor)', 'q.main20': 'Upgrade the Main Hall to level 20', 'q.lumber20': 'Upgrade the Materials building to level 20', 'q.gov1': 'Train a Governor', 'q.store3': 'Upgrade the Storehouse to level 3', 'q.trade2': 'Complete your first trade (your caravan reaches the city)', 'q.stable1': 'Build a Stable', 'q.mule10': 'Own 10 mules', 'q.barracks1': 'Build the Drill Hall',
    'q.spear15': 'Own 15 spearmen', 'q.raid1': 'Plunder a merchant caravanserai', 'q.spies1': 'Build the Spy House', 'q.spy1': 'Send spies',
    'q.cvraid1': 'Plunder a rival caravan', 'q.store6': 'Upgrade the Storehouse to level 6', 'q.leader1': 'Train a Caravan Master', 'q.hijack1': 'Hijack a caravan',
    'q.divan1': 'Build the Council Hall', 'q.conquer1': 'Conquer a caravanserai with a Governor'
  };

  Object.assign(tr, {
    'nav.clan': 'Ocak', account: 'Hesap', accGuest: 'Misafir hesap', accGoogle: 'Google hesabı', accGuestNote: 'Misafir ilerlemen sadece bu tarayıcıda. Google hesabına bağlarsan her cihazdan devam edersin.', accLink: 'Google hesabına bağla', accId: 'Oyuncu kimliğin', accCopy: 'Kimliği kopyala', accOut: 'Çıkış yap', accLinked: 'Google hesabına bağlandı!', accInUse: 'Bu Google hesabı başka bir oyuncuya bağlı.', accCopied: 'Kopyalandı.', adminMe: 'Kendi kervansarayım', aProtO: 'Korumasını kaldır', aProtOD: 'Yeni oyuncu korumasını bitirir; ona saldırılabilir.', adminOthers: 'Diğer oyuncular', adminOthersD: 'Test için arkadaşlarının kervansaraylarını güçlendir. Onlar oyunu açınca uygulanır.', adminAll: 'Tüm oyuncular', playersN: 'oyuncu', noPlayers: 'Henüz başka oyuncu yok.', back: 'Geri',
    grantHow: 'Binalar, ambar, ordu ve sıra aşağıda seçtiğin kervansaraylara uygulanır; mücevher ve koruma hesaba uygulanır. Oyunu açık değilse açtığında uygulanır.', grantSent: '{n} için gönderildi.', grantSentV: '{n} · {v} kervansaray için gönderildi.',
    agVils: 'Kervansaraylar', agAllV: 'Hepsi', agPicked: '{n} / {m} seçili', agNone: 'Önce en az bir kervansaray seç.', agNoVils: 'Bu oyuncunun kervansarayı görünmüyor.', 'agM.all': 'Her oyuncunun bütün kervansarayları', 'agMH.all': 'Hediye her oyuncunun tüm kervansaraylarına uygulanır.', 'agM.cur': 'Sadece açık olan kervansaray', 'agMH.cur': 'Her oyuncuda o an seçili olan kervansaraya uygulanır.', grantVils: '{n} kervansarayına uygulandı: {v}',
    'rp.grant': 'Padişahtan hediye', 'grantText.max': 'Padişah kervansarayındaki tüm binaları en üst seviyeye çıkardı.', 'grantText.res': 'Padişah ambarlarını doldurdu.', 'grantText.gems': 'Padişah sana {n} mücevher gönderdi.',
    'grantText.army': 'Padişah kervansarayına bir ordu gönderdi.', 'grantText.udef': 'Padişah kervansarayına savunma birlikleri gönderdi.', 'grantText.uoff': 'Padişah kervansarayına saldırı birlikleri gönderdi.', 'grantText.uspy': 'Padişah kervansarayına çaşıt gönderdi.', 'grantText.ugov': 'Padişah kervansarayına bir Vali gönderdi.', 'grantText.ulead': 'Padişah kervansarayına bir Kervanbaşı gönderdi.', 'grantText.upack': 'Padişah kervansarayına katır ve deve gönderdi.', 'grantText.queue': 'Padişah inşaat ve asker sıralarını anında bitirdi.', 'grantText.prot': 'Padişah yeni oyuncu korumanı kaldırdı.', shop: 'Mağaza', shopSoon: 'Satın alma, oyun App Store ve Google Play\'e çıkınca açılacak. Şimdilik vitrin; fiyatlar örnek.', starter: 'Başlangıç paketi', starterD: '500 mücevher + her kaynaktan 5.000 + 10 deve · tek seferlik',
    gemPacks: 'Mücevher paketleri', firstBuy: 'İlk alışverişte paketteki mücevher iki katı.', guild: 'Üyelik', guildT: 'Tüccar Loncası', guild1: 'Aynı anda 3 bina inşa et (+1 sıra)', guild2: '+1 ticaret yeri', guild3: 'Her gün 20 mücevher', guild4: 'Adının yanında altın tuğ', month: 'ay',
    looks: 'Görünümler', 'look.l1': 'Lâl kırmızısı kervan', 'look.l2': 'Firuze tuğ', 'look.l3': 'Altın işlemeli bayrak', 'look.l4': 'Mermer kervansaray', shopFair: 'Mağaza asker ya da kaynak satmaz: savaşları parası olan değil, iyi oynayan kazanır.', pricesEx: 'Fiyatlar örnektir; mağazaya çıkarken birlikte belirleriz.',
    admin: 'Yönetici paneli', adminOpen: 'Yönetici panelini aç', adminSub: 'Sadece oyunun sahibi görür',
    aGoods: 'Mal ekle', aGoodsD: 'Seçili köye istediğin maldan istediğin kadar ekle ya da çıkar.', aGoT: 'Mallar', aGoS: 'ambarda {n} / {m} mal', aGoHint: 'Eklemek ya da çıkarmak istediğin malın yanına miktarı yaz. Ambara sığmayan mal, yer varsa Hazine\'ye geçer; Hazine de doluysa köyde kalır.', aGoAdded: '{n} çeşit mal eklendi.', aGoDeleted: '{n} çeşit mal çıkarıldı.', aMax: 'Binaları fulle', aBlds: 'Binalar', aBldsD: 'Her binanın seviyesini ayrı ayrı seç.', aBldT: 'Bina seviyeleri', aBldS: 'istediğin binaya yeni seviyesini yaz', aBldGo: 'Seviyeleri uygula', aBldDone: '{n} binanın seviyesi değişti.', aMaxAll: 'Hepsi en üst seviye', aUnits: 'Ordu ekle / sil', aUnitsD: 'Her birimden istediğin kadar ekle ya da sil.', aUnT: 'Ordu ekle / sil', aUnS: 'miktarları yaz, sonra Ekle ya da Sil', aUnDef: 'Savunma birimleri', aUnOff: 'Saldırı birimleri', aUnSpec: 'Özel birimler', aUnPack: 'Yük hayvanları', aUnHome: 'Köyde {n}', aUnAll: 'Hepsi', aUnAdd: 'Ekle', aUnDel: 'Sil', aUnAdded: '{n} birim türü eklendi.', aUnDeleted: '{n} birim türü silindi.', 'err.adNone': 'Hiçbir şey değişmedi: önce miktar ya da seviye yaz.', aMaxD: 'Bu kervansaraydaki tüm binalar en üst seviyeye çıkar.', aMaxOD: 'Seçili kervansaraylardaki tüm binalar en üst seviyeye çıkar.', aRes: 'Ambarları doldur', aResD: 'Erzak, malzeme, altın ve mallar ambar kapasitesine kadar dolar.', aGems: '+1.000 mücevher', aGemsD: 'Hızlandırmaları denemek için.',
    aArmy: 'Ordu ekle', aArmyD: 'Her birimden asker, çaşıt, Kervanbaşı, Vali, katır ve deve gelir.', aUnitsH: 'Asker ekle', aUeach: 'Her seçili kervansaraya: {u}', aUdef: 'Savunma birlikleri', aUoff: 'Saldırı birlikleri', aUspy: 'Çaşıt', aUgov: 'Vali', aUlead: 'Kervanbaşı', aUpack: 'Katır ve deve', aQueue: 'Sırayı bitir', aQueueD: 'İnşaat ve asker sıraları anında tamamlanır.', aProt: 'Korumamı kaldır', aProtD: 'Yeni oyuncu korumanı bitirir; sana saldırılabilir.',
    adRecT: 'Yoldaki askerlerim', adRecD: 'Gönderdiğin saldırı, çaşıt ya da destek henüz varmadıysa buradan askerleri hemen köye çekebilirsin: hiç yola çıkmamış gibi olur, hedefe hiçbir şey ulaşmaz ve hedefin gelen saldırı uyarısı kalkar. Dönüş yolundakiler burada görünmez.', adRecBtn: 'Hemen köye çek', adRecDone: 'Askerler köye döndü.', adRecNone: 'Yolda giden askerin yok.', 'err.adNoMove': 'Bu hareket artık yolda değil (vardı ya da dönüyor).', aDone: 'Tamam!', testTag: 'test', bSkip: 'Atla', bReplay: 'Tekrar izle', bVictory: 'ZAFER!', bDefeat: 'YENİLGİ', bAttWon: '{n} kazandı', bDefWon: '{n} dayandı', bAria: 'Savaş sahnesi', sim: 'Savaş simülatörü', simSub: 'İki orduyu gir, sonucu gör', simNoIntel: 'Bu hedefin çaşıt raporu yok: savunmayı tahmin edip kendin gir ya da önce çaşıt gönder.', simOpen: 'Simülatör', simCard: 'Saldırmadan önce kimin kazanacağını, kayıpları ve ganimeti gör.', simBase: 'Kervansaraya', simCv: 'Kervana', simHome: 'Evdeki askerlerim', simIntel: 'Çaşıt raporundan', simClear: 'Temizle', simGo: 'Bu orduyla saldır', simNote: 'Simülatör ortalamayı gösterir; gerçek savaşta kayıplar ±1 asker oynayabilir. Savunanların bilgisi çaşıt raporu kadar günceldir.', simEmpty: 'Saldıran tarafa asker gir.', simWin: 'Saldıran kazanır', simLose: 'Savunan kazanır', simCarry: 'Taşınabilecek ganimet', simNeed: 'Kazanmak için en az', simWhich: 'Savunanlar {k} saldırısına karşı savunma değerleriyle sayıldı.', 'cls.i': 'piyade', 'cls.c': 'atlı', 'cls.a': 'okçu', you: 'Sen', attPow: 'Saldırı', defPow: 'Savunma', whyAtt: 'Saldırı gücü ({a}) savunmadan ({d}) büyüktü, saldıran kazandı. Savunanların hepsi düştü; saldıranlar güçler birbirine ne kadar yakınsa o kadar kayıp verdi ve taşıyabildikleri kadar ganimet aldı.', whyDef: 'Savunma gücü ({d}) saldırıdan ({a}) büyüktü, savunan kazandı. Saldıran birliklerin hepsi düştü; savunanlar güçler birbirine ne kadar yakınsa o kadar kayıp verdi. Ganimet yok.', wallNote: 'Sur seviyesi {n}: savunmaya %{p} ekledi.', renameP: 'Adını değiştir', today: 'Bugün', yesterday: 'Dün', pBase: '{n} kervansarayı', playerTag: 'oyuncu', arrAt: 'varış {t}', cvTo: '{c} kervanın',
    pIncoming: '{from} saldırıyor → {base}', pCvIncoming: '{from} kervanına saldırıyor → {base}', 'mv.pinc': '{from} saldırıyor',
    connecting: 'Dünyaya bağlanılıyor…', roTitle: 'Sadece izleyebiliyorsun', roText: 'Oyunu online oynamak için oyunun sahibi seni e-postanla "Düzenleyici" olarak davet etmeli. O zamana kadar tek başına oynarsın.',
    joinTitle: 'Online dünyaya katıl', joinText: 'Arkadaşlarınla aynı haritada oyna: kervanlar, saldırılar, takas ve ocaklar.', joinBtn: 'Dünyaya katıl',
    incTitle: '{n} saldırı geliyor!', incTip: 'Kervansarayında asker tut, surunu yükselt ya da kaynaklarını harca ki yağmalanmasın.',
    pricesPick: 'Bir şehre dokununca varış yeri olur.', qDoneN: '{n} görev tamamlandı', qShow: 'Göster', qHide: 'Gizle',
    vmvCvT: 'Kervan hareketleri', vmvArT: 'Asker hareketleri', vmvGo: 'Gidenler', vmvBack: 'Dönenler', vmvInc: 'Köyüne gelen saldırılar', vmvIncC: 'Kervanlarına gelen saldırılar', vmvCvNone: 'Yolda kervanın yok.', vmvArNone: 'Yolda askerin yok.',
    protTitle: 'Yeni oyuncu koruması', protShort: 'Korumadasın: bitene kadar sana saldırılamaz. Bir oyuncu köyüne ya da kervanına saldırırsan biter.', protText: 'Koruma bitene kadar sana saldırılamaz. Bir oyuncu köyüne ya da oyuncu kervanına saldırırsan ya da bir oyuncu köyüne çaşıt gönderirsen koruman hemen biter; haydut köylerine ve tüccar kervanlarına saldırmak korumanı bitirmez.', protAskT: 'Emin misin? Koruma kalkanın kalkacak.', protAskD: 'Bu bir oyuncu köyü. Saldırırsan yeni oyuncu koruman hemen biter (kalan süre: {t}) ve artık sana da saldırılabilir. Haydut köylerine ve tüccar kervanlarına saldırmak korumanı bitirmez.', protAskC: 'Bu bir oyuncu kervanı. Saldırırsan yeni oyuncu koruman hemen biter (kalan süre: {t}) ve artık sana da saldırılabilir. Haydut köylerine ve tüccar kervanlarına saldırmak korumanı bitirmez.', protYes: 'Evet, saldır', protNo: 'Hayır', protAskS: 'Bu bir oyuncu köyü. Çaşıt gönderirsen yeni oyuncu koruman hemen biter (kalan süre: {t}) ve artık sana da saldırılabilir. Haydut köylerine ve kervanlara çaşıt göndermek korumanı bitirmez.', protYesS: 'Evet, çaşıt gönder',
    'lg.clan': 'Ocak', 'lg.pl': 'Oyuncu',
    pMarket: 'Oyuncu pazarı', pMarketJoin: 'Diğer oyuncularla takas yapmak için dünyaya katıl.', pMarketHint: 'Teklifler diğer oyunculardan. Kabul edince mallar katırla yola çıkar; varış süresi uzaklığa bağlı.',
    yourOffer: 'Senin teklifin', acceptOffer: 'Kabul et', noOffers: 'Şu an teklif yok. İlk teklifi sen ver!', myOffers: 'Tekliflerim', deliveries: 'Yoldaki teslimatlar',
    newOffer: 'Yeni teklif', iGive: 'Veriyorum', iWant: 'İstiyorum', postOffer: 'Teklif ver', offerLock: 'Verdiğin mal teklif süresince ayrılır; iptal edersen geri gelir. En fazla 5 teklif.',
    offerPosted: 'Teklif pazara kondu.', offerCancelled: 'Teklif iptal edildi, mal geri geldi.', offerDone: 'Anlaşma tamam! Mallar {t} gibi gelir.',
    offTitle: 'Online kapalı', offText: 'Online özellikler (ocak, sohbet, oyuncu saldırıları, takas) Claude içinde, oturum açmış olarak açınca çalışır. Şu an tek başına oynuyorsun.',
    clan: 'Ocak', chat: 'Sohbet', ranking: 'Sıralama', topPlayers: 'Oyuncular', topClans: 'Ocaklar', basesN: 'kervansaray', membersN: 'üye', noClans: 'Henüz ocak yok.',
    chatEmpty: 'Henüz mesaj yok. İlk selamı sen ver!', chatNoClan: 'Ocak sohbeti için önce bir ocağa katıl ya da ocak kur.', chatPh: 'Mesaj yaz…', send: 'Gönder',
    reqWaiting: '{c} ocağına başvurdun, lider onayı bekleniyor.', cancelReq: 'Başvuruyu geri çek',
    noClanTitle: 'Bir ocağa katıl', noClanText: 'Ocak üyeleri birbirine saldıramaz, haritada mavi görünür ve kendi sohbetleri olur. Açık ocağa hemen girersin; kapalı ocağa başvurursun.',
    clans: 'Ocaklar', openClan: 'açık', closedClan: 'başvuruyla', join: 'Katıl', apply: 'Başvur', createClan: 'Ocak kur', clanName: 'Ocak adı (3-24 harf)', clanTag: 'Kısaltma (2-5 harf)',
    clanRules: 'Ocak üyeleri birbirine saldıramaz ve haritada mavi görünür.', requests: 'Başvurular', reject: 'Reddet', accept: 'Kabul et', members: 'Üyeler',
    onlineNow: 'çevrimiçi', lastSeen: 'son: {t}', kick: 'Çıkar', clanSettings: 'Ocak ayarları', clanDesc: 'Ocak açıklaması', makeClosed: 'Başvuruyla yap', makeOpen: 'Herkese aç',
    leaveSure: 'Ocaktan ayrılmak istediğine emin misin?', leaveClan: 'Ocaktan ayrıl', clanMade: 'Ocak kuruldu!', clanJoined: 'Ocağa katıldın!', reqSent: 'Başvuru gönderildi.',
    accepted: 'Üye kabul edildi.', clanLeft: 'Ocaktan ayrıldın.', noClan: 'ocaksız',
    'rp.pLost': '{from} kervansarayını fethetti!', 'rp.pdefWin': '{from} saldırısını püskürttün', 'rp.pdefLose': '{from} seni yağmaladı',
    'rp.pcvCapt': '{from} kervanını kaçırdı!', 'rp.pcvWin': '{from} kervanına saldırdı, kervan dayandı', 'rp.pcvLose': '{from} kervanını yağmaladı', 'rp.pspy': '{from} çaşıtları yakalandı ({n})', 'rp.pay': 'Takas teslimatı geldi · {from}',
    pdefGone: '{from} saldırdı ama o kervansaray artık senin değildi.', pLostText: '{from} kervansarayını fethetti. Oradaki her şey artık onun.',
    pdefWinText: 'Askerlerin {from} oyuncusunun saldırısını püskürttü.', pdefLoseText: '{from} savunmanı aştı ve ambarlarını yağmaladı.', attackers: 'Saldıranlar',
    pcvGone: '{from} kervanına saldırdı ama kervan çoktan dönmüştü.', pcvCaptText: '{from} kervanını kaçırdı: yük hayvanları ve tüm yük onun oldu.',
    pcvWinText: 'Muhafızların {from} saldırısını püskürttü. Kervan yoluna devam ediyor.', pcvLoseText: '{from} muhafızlarını yendi ve yükün bir kısmını aldı.',
    pspyText: '{from} oyuncusunun {n} çaşıtını yakaladık. Seni gözetliyor olabilir!', payText: '{from} ile yaptığın takasın malları geldi.', received: 'Gelen',
    spyPCvText: '{n} kervanının içini gördük.', pCvText: 'Bu, {n} oyuncusunun kervanı. Yağmalarsan yük senin olur; kaçırırsan bütün kervan.',
    clanMate: 'Ocak arkadaşın. Ona saldıramazsın.', protLeft: 'Yeni oyuncu korumasında: {t}', coords: 'Koordinat', noIntelP: 'Bilgi yok. İçeride ne olduğunu görmek için çaşıt gönder.',
    lastBaseHint: 'Oyuncunun tek kervansarayı fethedilemez; ama yağmalanabilir.', playerProfile: 'Oyuncu profili',
    pnameT: 'Oyuncu adı', pnameS: 'Diğer oyuncular seni bu adla görür', pnameL: 'Oyuncu adın', pnameRule: '3-16 harf; harf, rakam, boşluk, nokta, tire.',
    protInfo: 'Yeni gelenlere 3 gün koruma verilir: bu sürede kimse sana saldıramaz. Sen bir oyuncuya saldırırsan koruman biter.', trTime: 'Türkiye saati',
    clockText: 'Oyun gerçek zamanlıdır: inşaatlar, birlikler ve kervanlar gerçek saatle ilerler. Tüm oyuncular aynı saati görür; varış saatleri bu saate göre yazılır.',
    onlineStatus: 'Bağlantı', 'st.on': 'Online: diğer oyuncularla aynı dünyadasın.', 'st.wait': 'Bağlanıyor…', 'st.ro': 'Sadece izleme: oyunun sahibi seni Düzenleyici olarak davet etmeli.', 'st.none': 'Çevrimdışı: tek başına oynuyorsun.', 'st.off': 'Çevrimdışı',
    onlineNowN: 'Şu an çevrimiçi ({n})', inviteTitle: 'Arkadaş davet et',
    inviteText: 'Oyunun sahibi Claude\'da oyunu açıp Paylaş menüsünden arkadaşının e-postasını "Düzenleyici" olarak ekler. Arkadaşın linke tıklayıp Claude hesabıyla girer, adını seçer ve haritada yerini alır.',
    joined: 'Hoş geldin {n}! Dünyadaki yerin hazır.', cloudLoaded: 'Buluttaki daha yeni kaydın yüklendi.',
    'err.prot': 'Bu oyuncu yeni oyuncu korumasında.', 'err.clan': 'Ocak arkadaşına saldıramazsın.', 'err.self': 'Bu senin.', 'err.lastBase': 'Bir oyuncunun tek kervansarayı fethedilemez.',
    'err.pname': 'Ad 3-16 harf olmalı (harf, rakam, boşluk, . _ -).', 'err.ptaken': 'Bu ad alınmış.', 'err.offline': 'Online değilsin.', 'err.cname': 'Ocak adı 3-24 harf olmalı.',
    'err.ctag': 'Kısaltma 2-5 harf ya da rakam olmalı.', 'err.ctaken': 'Bu kısaltma alınmış.', 'err.inclan': 'Zaten bir ocaktasın.', 'err.net': 'Bağlantı hatası, tekrar dene.',
    'err.offer': 'Teklifi kontrol et: iki farklı mal ve miktar seç.', 'err.offers': 'En fazla 5 teklifin olabilir.', 'err.reqPending': 'Zaten bekleyen bir başvurun var.'
  });

  Object.assign(en, {
    'nav.clan': 'Clan', account: 'Account', accGuest: 'Guest account', accGoogle: 'Google account', accGuestNote: 'As a guest your progress lives only in this browser. Link Google to continue on any device.', accLink: 'Link Google account', accId: 'Your player ID', accCopy: 'Copy ID', accOut: 'Sign out', accLinked: 'Linked to Google!', accInUse: 'That Google account belongs to another player.', accCopied: 'Copied.', adminMe: 'My caravanserai', aProtO: 'Remove their protection', aProtOD: 'Ends their new-player protection; they can be attacked.', adminOthers: 'Other players', adminOthersD: "Boost your friends' caravanserais for testing. It applies when they open the game.", adminAll: 'All players', playersN: 'players', noPlayers: 'No other players yet.', back: 'Back',
    grantHow: "Buildings, stores, army and queues go to the caravanserais you pick below; gems and protection go to the account. If they are not playing, it applies when they open the game.", grantSent: 'Sent to {n}.', grantSentV: 'Sent to {n} · {v} caravanserais.',
    agVils: 'Caravanserais', agAllV: 'All', agPicked: '{n} / {m} picked', agNone: 'Pick at least one caravanserai first.', agNoVils: "This player's caravanserais are not visible.", 'agM.all': "Every player's caravanserais", 'agMH.all': "The gift goes to all of each player's caravanserais.", 'agM.cur': 'Only the open caravanserai', 'agMH.cur': 'It goes to the caravanserai each player has open at the time.', grantVils: 'Given to {n} caravanserais: {v}',
    'rp.grant': 'A gift from the Sultan', 'grantText.max': 'The Sultan raised every building in your caravanserai to its top level.', 'grantText.res': 'The Sultan filled your stores.', 'grantText.gems': 'The Sultan sent you {n} gems.',
    'grantText.army': 'The Sultan sent an army to your caravanserai.', 'grantText.udef': 'The Sultan sent defensive troops to your caravanserai.', 'grantText.uoff': 'The Sultan sent attack troops to your caravanserai.', 'grantText.uspy': 'The Sultan sent spies to your caravanserai.', 'grantText.ugov': 'The Sultan sent a Governor to your caravanserai.', 'grantText.ulead': 'The Sultan sent a Caravan Master to your caravanserai.', 'grantText.upack': 'The Sultan sent mules and camels to your caravanserai.', 'grantText.queue': 'The Sultan finished your building and training queues.', 'grantText.prot': 'The Sultan removed your new-player protection.', shop: 'Shop', shopSoon: 'Purchases open once the game is on the App Store and Google Play. For now this is a preview; prices are examples.', starter: 'Starter pack', starterD: '500 gems + 5,000 of each resource + 10 camels · one time only',
    gemPacks: 'Gem packs', firstBuy: 'Your first purchase gives double gems.', guild: 'Membership', guildT: "Merchants' Guild", guild1: 'Build 3 buildings at once (+1 queue)', guild2: '+1 trade slot', guild3: '20 gems every day', guild4: 'Gold tugh next to your name', month: 'month',
    looks: 'Looks', 'look.l1': 'Ruby-red caravan', 'look.l2': 'Turquoise tugh', 'look.l3': 'Gold-embroidered flag', 'look.l4': 'Marble caravanserai', shopFair: 'The shop sells no troops or resources: battles are won by good play, not money.', pricesEx: 'Prices are examples; we will set them together before launch.',
    admin: 'Admin panel', adminOpen: 'Open admin panel', adminSub: 'Only the game owner sees this',
    aGoods: 'Add goods', aGoodsD: 'Add or take away any amount of any trade good in the selected village.', aGoT: 'Goods', aGoS: '{n} / {m} goods in store', aGoHint: 'Write the amount next to each good you want to add or take away. Goods the store cannot hold move to the Treasury if it has room; if not, they stay in the village.', aGoAdded: '{n} kinds of goods added.', aGoDeleted: '{n} kinds of goods taken away.', aMax: 'Max all buildings', aBlds: 'Buildings', aBldsD: 'Pick each building\'s level one by one.', aBldT: 'Building levels', aBldS: 'write the new level for the buildings you want', aBldGo: 'Apply levels', aBldDone: '{n} buildings changed level.', aMaxAll: 'All to the top level', aUnits: 'Add / remove troops', aUnitsD: 'Add or remove as many of each unit as you like.', aUnT: 'Add / remove troops', aUnS: 'write the amounts, then Add or Remove', aUnDef: 'Defence units', aUnOff: 'Attack units', aUnSpec: 'Special units', aUnPack: 'Pack animals', aUnHome: 'At home {n}', aUnAll: 'All', aUnAdd: 'Add', aUnDel: 'Remove', aUnAdded: '{n} unit types added.', aUnDeleted: '{n} unit types removed.', 'err.adNone': 'Nothing changed: write an amount or a level first.', aMaxD: 'Every building in this caravanserai goes to its top level.', aMaxOD: 'Every building in the picked caravanserais goes to its top level.', aRes: 'Fill the stores', aResD: 'Provisions, materials, gold and goods fill up to capacity.', aGems: '+1,000 gems', aGemsD: 'To try speed-ups.',
    aArmy: 'Add an army', aArmyD: 'Troops of every kind, spies, a Caravan Master, a Governor, mules and camels.', aUnitsH: 'Add troops', aUeach: 'To each picked caravanserai: {u}', aUdef: 'Defensive troops', aUoff: 'Attack troops', aUspy: 'Spies', aUgov: 'Governor', aUlead: 'Caravan Master', aUpack: 'Mules and camels', aQueue: 'Finish queues', aQueueD: 'Building and training queues complete at once.', aProt: 'Remove my protection', aProtD: 'Ends your new-player protection; you can be attacked.',
    adRecT: 'My troops on the way', adRecD: 'If an attack, spies or support you sent has not arrived yet, you can bring the troops home at once here: as if they never left, nothing reaches the target and the target\'s incoming warning goes away. Troops already on their way back are not listed.', adRecBtn: 'Bring home now', adRecDone: 'The troops are back home.', adRecNone: 'You have no troops on the way.', 'err.adNoMove': 'This is no longer on the way (it arrived or is coming back).', aDone: 'Done!', testTag: 'test', bSkip: 'Skip', bReplay: 'Replay', bVictory: 'VICTORY!', bDefeat: 'DEFEAT', bAttWon: '{n} won', bDefWon: '{n} held', bAria: 'Battle scene', sim: 'Battle simulator', simSub: 'Enter both armies, see the result', simNoIntel: 'No spy report for this target: guess the defence yourself or send spies first.', simOpen: 'Simulator', simCard: 'See who wins, the losses and the loot before you attack.', simBase: 'Caravanserai', simCv: 'Caravan', simHome: 'My troops at home', simIntel: 'From spy report', simClear: 'Clear', simGo: 'Attack with this army', simNote: 'The simulator shows the average; in a real battle losses can differ by ±1 unit. Defender data is only as fresh as your spy report.', simEmpty: 'Enter troops for the attacker.', simWin: 'Attacker wins', simLose: 'Defender wins', simCarry: 'Loot it can carry', simNeed: 'To win you need at least', simWhich: 'Defenders counted with their defence against {k} attacks.', 'cls.i': 'infantry', 'cls.c': 'cavalry', 'cls.a': 'archer', you: 'You', attPow: 'Attack', defPow: 'Defence', whyAtt: 'Attack power ({a}) beat defence ({d}), so the attacker won. All defenders fell; the attackers lost more the closer the two powers were, and carried off as much loot as they could.', whyDef: 'Defence power ({d}) beat attack ({a}), so the defender won. All attacking units fell; the defenders lost more the closer the two powers were. No loot.', wallNote: 'Wall level {n}: added {p}% to the defence.', renameP: 'Change name', today: 'Today', yesterday: 'Yesterday', pBase: "{n}'s caravanserai", playerTag: 'player', arrAt: 'arrives {t}', cvTo: 'your caravan to {c}',
    pIncoming: '{from} is attacking → {base}', pCvIncoming: '{from} is attacking your caravan → {base}', 'mv.pinc': '{from} is attacking',
    connecting: 'Connecting to the world…', roTitle: 'You can only watch', roText: 'To play online, the game owner must invite you by email as an "Editor". Until then you play on your own.',
    joinTitle: 'Join the online world', joinText: 'Play on the same map as your friends: caravans, attacks, trading and clans.', joinBtn: 'Join the world',
    incTitle: '{n} attack(s) incoming!', incTip: 'Keep soldiers at home, raise your wall or spend your resources so they cannot be plundered.',
    pricesPick: 'Tap a city to make it the destination.', qDoneN: '{n} quests done', qShow: 'Show', qHide: 'Hide',
    vmvCvT: 'Caravan movements', vmvArT: 'Troop movements', vmvGo: 'On the way', vmvBack: 'Returning', vmvInc: 'Attacks coming at your village', vmvIncC: 'Attacks coming at your caravans', vmvCvNone: 'No caravans on the road.', vmvArNone: 'No troops on the road.',
    protTitle: 'New-player protection', protShort: 'You are shielded: nobody can attack you until it ends. Attacking a player\'s village or caravan ends it.', protText: 'Nobody can attack you until it ends. If you attack a player\'s village or caravan, or spy on a player\'s village, it ends at once; attacking bandit villages and merchant caravans does not end it.', protAskT: 'Are you sure? Your shield will drop.', protAskD: 'This is a player\'s village. If you attack, your new-player protection ends at once (time left: {t}) and others can attack you too. Attacking bandit villages and merchant caravans does not end it.', protAskC: 'This is a player\'s caravan. If you attack, your new-player protection ends at once (time left: {t}) and others can attack you too. Attacking bandit villages and merchant caravans does not end it.', protYes: 'Yes, attack', protNo: 'No', protAskS: 'This is a player\'s village. If you send spies, your new-player protection ends at once (time left: {t}) and others can attack you too. Spying on bandit villages and caravans does not end it.', protYesS: 'Yes, send spies',
    'lg.clan': 'Clan', 'lg.pl': 'Player',
    pMarket: 'Player market', pMarketJoin: 'Join the world to trade with other players.', pMarketHint: 'Offers from other players. Once accepted, the goods travel by mule; the time depends on distance.',
    yourOffer: 'Your offer', acceptOffer: 'Accept', noOffers: 'No offers right now. Post the first one!', myOffers: 'My offers', deliveries: 'Deliveries on the road',
    newOffer: 'New offer', iGive: 'I give', iWant: 'I want', postOffer: 'Post offer', offerLock: 'What you offer is set aside while the offer is up; cancel to get it back. Up to 5 offers.',
    offerPosted: 'Offer posted.', offerCancelled: 'Offer cancelled, goods returned.', offerDone: 'Deal done! Goods arrive around {t}.',
    offTitle: 'Online is off', offText: 'Online features (clans, chat, player attacks, trading) work when the game is opened in Claude while signed in. For now you play on your own.',
    clan: 'Clan', chat: 'Chat', ranking: 'Ranking', topPlayers: 'Players', topClans: 'Clans', basesN: 'caravanserais', membersN: 'members', noClans: 'No clans yet.',
    chatEmpty: 'No messages yet. Say hello first!', chatNoClan: 'Join or found a clan to use clan chat.', chatPh: 'Write a message…', send: 'Send',
    reqWaiting: 'You applied to {c}; waiting for the leader.', cancelReq: 'Withdraw application',
    noClanTitle: 'Join a clan', noClanText: 'Clan members cannot attack each other, show in blue on the map and share a chat. Open clans let you in at once; closed ones need an application.',
    clans: 'Clans', openClan: 'open', closedClan: 'by application', join: 'Join', apply: 'Apply', createClan: 'Found a clan', clanName: 'Clan name (3-24 letters)', clanTag: 'Tag (2-5 letters)',
    clanRules: 'Clan members cannot attack each other and show in blue on the map.', requests: 'Applications', reject: 'Reject', accept: 'Accept', members: 'Members',
    onlineNow: 'online', lastSeen: 'last: {t}', kick: 'Remove', clanSettings: 'Clan settings', clanDesc: 'Clan description', makeClosed: 'Require applications', makeOpen: 'Open to all',
    leaveSure: 'Are you sure you want to leave the clan?', leaveClan: 'Leave clan', clanMade: 'Clan founded!', clanJoined: 'You joined the clan!', reqSent: 'Application sent.',
    accepted: 'Member accepted.', clanLeft: 'You left the clan.', noClan: 'no clan',
    'rp.pLost': '{from} conquered your caravanserai!', 'rp.pdefWin': 'You repelled {from}', 'rp.pdefLose': '{from} plundered you',
    'rp.pcvCapt': '{from} hijacked your caravan!', 'rp.pcvWin': '{from} attacked your caravan; it held', 'rp.pcvLose': '{from} plundered your caravan', 'rp.pspy': 'Caught spies of {from} ({n})', 'rp.pay': 'Trade delivery arrived · {from}',
    pdefGone: '{from} attacked, but that caravanserai was no longer yours.', pLostText: '{from} conquered your caravanserai. Everything there is now theirs.',
    pdefWinText: 'Your soldiers repelled the attack of {from}.', pdefLoseText: '{from} broke your defence and plundered your stores.', attackers: 'Attackers',
    pcvGone: '{from} attacked your caravan, but it had already returned.', pcvCaptText: '{from} hijacked your caravan: the animals and all the cargo are theirs now.',
    pcvWinText: 'Your guards repelled {from}. The caravan goes on.', pcvLoseText: '{from} beat your guards and took part of the cargo.',
    pspyText: 'We caught {n} spies of {from}. They may be watching you!', payText: 'The goods from your trade with {from} have arrived.', received: 'Received',
    spyPCvText: 'We saw inside the caravan of {n}.', pCvText: 'This caravan belongs to player {n}. Plunder it for the cargo, or hijack the whole caravan.',
    clanMate: 'Your clan mate. You cannot attack them.', protLeft: 'New-player protection: {t}', coords: 'Coordinates', noIntelP: 'No intel. Send spies to see inside.',
    lastBaseHint: "A player's only caravanserai cannot be conquered, but it can be plundered.", playerProfile: 'Player profile',
    pnameT: 'Player name', pnameS: 'Other players see you by this name', pnameL: 'Your player name', pnameRule: '3-16 characters: letters, digits, space, dot, dash.',
    protInfo: 'Newcomers get 3 days of protection: nobody can attack you during that time. Attacking a player ends it.', trTime: 'Turkey time',
    clockText: 'The game runs in real time: buildings, units and caravans move with the real clock. All players see the same time, and arrival times are written in it.',
    onlineStatus: 'Connection', 'st.on': 'Online: you share the world with other players.', 'st.wait': 'Connecting…', 'st.ro': 'Watch only: the game owner must invite you as an Editor.', 'st.none': 'Offline: playing on your own.', 'st.off': 'Offline',
    onlineNowN: 'Online now ({n})', inviteTitle: 'Invite friends',
    inviteText: 'The game owner opens the game in Claude and, from the Share menu, adds a friend\'s email as an "Editor". The friend opens the link with their Claude account, picks a name and takes a spot on the map.',
    joined: 'Welcome {n}! Your spot in the world is ready.', cloudLoaded: 'Loaded your newer save from the cloud.',
    'err.prot': 'This player is under new-player protection.', 'err.clan': 'You cannot attack a clan mate.', 'err.self': 'That is yours.', 'err.lastBase': "A player's only caravanserai cannot be conquered.",
    'err.pname': 'Name must be 3-16 characters (letters, digits, space, . _ -).', 'err.ptaken': 'That name is taken.', 'err.offline': 'You are not online.', 'err.cname': 'Clan name must be 3-24 characters.',
    'err.ctag': 'Tag must be 2-5 letters or digits.', 'err.ctaken': 'That tag is taken.', 'err.inclan': 'You are already in a clan.', 'err.net': 'Connection problem, try again.',
    'err.offer': 'Check the offer: choose two different goods and amounts.', 'err.offers': 'You can have at most 5 offers.', 'err.reqPending': 'You already have a pending application.'
  });

  root.KL = { LANGS, tr, en };
})(typeof window !== 'undefined' ? window : globalThis);

/* Kervan Savaşları — game data: our own world (map coordinates are in "fields") */
(function (root) {
  const W = 260, H = 170;

  // Resources: 0 = provisions (erzak), 1 = materials (malzeme), 2 = gold (altın)
  const B = {
    main:     { max: 20, cost: [90, 80, 70],       f: 1.26,  t: 30,  req: {}, cat: 'infra' },
    farm:     { max: 30, cost: [45, 60, 30],       f: 1.26,  t: 18,  req: {}, cat: 'eco' },
    lumber:   { max: 30, cost: [60, 45, 35],       f: 1.26,  t: 18,  req: {}, cat: 'eco' },
    inn:      { max: 30, cost: [70, 70, 30],       f: 1.26,  t: 22,  req: {}, cat: 'eco' },
    store:    { max: 30, cost: [60, 50, 40],       f: 1.265, t: 20,  req: {}, cat: 'infra' },
    treasury: { max: 20, cost: [140, 120, 160],    f: 1.26,  t: 40,  req: { main: 3, store: 3 }, cat: 'infra' },
    dorm:     { max: 30, cost: [50, 60, 40],       f: 1.28,  t: 22,  req: {}, cat: 'infra' },
    market:   { max: 20, cost: [100, 100, 100],    f: 1.27,  t: 40,  req: {}, cat: 'trade' },
    stable:   { max: 20, cost: [150, 120, 80],     f: 1.26,  t: 45,  req: { main: 2 }, cat: 'mil' },
    slaughter: { max: 10, cost: [120, 150, 60],    f: 1.3,   t: 40,  req: { stable: 2 }, cat: 'eco' },
    barracks: { max: 25, cost: [200, 170, 90],     f: 1.26,  t: 60,  req: { main: 3 }, cat: 'mil' },
    wall:     { max: 20, cost: [60, 120, 30],      f: 1.26,  t: 50,  req: { barracks: 1 }, cat: 'mil' },
    spies:    { max: 10, cost: [220, 180, 240],    f: 1.3,   t: 80,  req: { main: 4 }, cat: 'intel' },
    divan:    { max: 3,  cost: [15000, 25000, 10000], f: 2,  t: 7200, req: { main: 20, lumber: 20, market: 10 }, cat: 'intel' }
  };
  const BORDER = ['main', 'farm', 'lumber', 'inn', 'store', 'treasury', 'dorm', 'market', 'stable', 'slaughter', 'barracks', 'wall', 'spies', 'divan'];

  // att: attack, cls: i infantry / c cavalry / a archer, def: [vs inf, vs cav, vs archer]
  // carry: load, spd: seconds per field (lower = faster), t: training seconds
  const U = {
    mule:    { bld: 'stable',   req: { stable: 1 },               cost: [40, 30, 20],       pop: 1,  att: 0,   cls: null, def: [5, 5, 5],       carry: 50,  spd: 12, t: 20,  pts: 1,  pack: true },
    camel:   { bld: 'stable',   req: { stable: 3 },               cost: [100, 60, 60],      pop: 2,  att: 0,   cls: null, def: [10, 10, 10],    carry: 150, spd: 15, t: 45,  pts: 3,  pack: true },
    spear:   { bld: 'barracks', req: { barracks: 1 },             cost: [50, 30, 10],       pop: 1,  att: 10,  cls: 'i',  def: [15, 45, 20],    carry: 25,  spd: 18, t: 25,  pts: 1 },
    sword:   { bld: 'barracks', req: { barracks: 2 },             cost: [30, 30, 70],       pop: 1,  att: 25,  cls: 'i',  def: [50, 15, 40],    carry: 15,  spd: 22, t: 35,  pts: 1 },
    axe:     { bld: 'barracks', req: { barracks: 2 },             cost: [60, 30, 40],       pop: 1,  att: 40,  cls: 'i',  def: [10, 5, 10],     carry: 10,  spd: 18, t: 30,  pts: 1 },
    archer:  { bld: 'barracks', req: { barracks: 3 },             cost: [100, 30, 60],      pop: 1,  att: 15,  cls: 'a',  def: [50, 40, 5],     carry: 10,  spd: 18, t: 35,  pts: 1 },
    raider:  { bld: 'stable', req: { barracks: 4, stable: 2 },  cost: [120, 90, 200],     pop: 3,  att: 130, cls: 'c',  def: [30, 40, 30],    carry: 80,  spd: 10, t: 70,  pts: 4 },
    harcher: { bld: 'stable', req: { barracks: 6, stable: 5 },  cost: [200, 120, 160],    pop: 4,  att: 120, cls: 'a',  def: [40, 30, 50],    carry: 50,  spd: 10, t: 90,  pts: 5 },
    ram:     { bld: 'lumber',   req: { lumber: 5, barracks: 3 },  cost: [300, 200, 200],    pop: 5,  att: 2,   cls: 'i',  def: [20, 50, 20],    carry: 0,   spd: 30, t: 120, pts: 5,  siege: true },
    cat:     { bld: 'lumber',   req: { lumber: 10, barracks: 5 }, cost: [320, 400, 100],    pop: 8,  att: 100, cls: 'i',  def: [100, 50, 100],  carry: 0,   spd: 30, t: 180, pts: 8,  siege: true },
    spy:     { bld: 'spies',    req: { spies: 1 },                cost: [50, 50, 40],       pop: 2,  att: 0,   cls: null, def: [2, 1, 2],       carry: 0,   spd: 9,  t: 30,  pts: 2 },
    leader:  { bld: 'market', req: { barracks: 10, market: 10 },  cost: [8000, 10000, 12000], pop: 40, att: 30,  cls: 'i',  def: [100, 50, 100],  carry: 0,   spd: 20, t: 3600, pts: 20 },
    gov:     { bld: 'divan',    req: { divan: 1 },                cost: [40000, 50000, 50000], pop: 100, att: 30,  cls: 'i',  def: [100, 50, 100],  carry: 0,   spd: 45, t: 10800, pts: 50 }
  };
  // world pace: the table above holds the base values; marches (armies, spies and caravans alike, so armies can still
  // catch caravans) run MARCH_F times slower, and troops train TRAIN_F times slower. Kervanbaşı and Governor train in
  // half their table time (30 min, 1.5 h). The Governor (spd 45) is the heaviest unit on the road.
  const MARCH_F = 8 / 3, TRAIN_F = 3;   // marches: a raider crosses a field in 40 s, a Governor in 3 min
  for (const k of Object.keys(U)) { U[k].spd *= MARCH_F; U[k].t *= (k === 'leader' || k === 'gov') ? 0.5 : TRAIN_F; }
  const UORDER = ['mule', 'camel', 'spear', 'sword', 'axe', 'archer', 'raider', 'harcher', 'ram', 'cat', 'spy', 'leader', 'gov'];
  const SIEGE = ['ram', 'cat'];
  const MIL = ['spear', 'sword', 'axe', 'archer', 'raider', 'harcher'];

  // Base price per unit in gold
  const GOODS = { silk: 6, spice: 5, carpet: 4.5, amber: 4, glass: 3.5, fur: 3, meat: 2.5, oil: 2, salt: 1.5 };
  const GORDER = ['silk', 'spice', 'carpet', 'amber', 'glass', 'fur', 'meat', 'oil', 'salt'];

  const REGIONS = {
    north:    { n: { tr: 'Buzul Kıyısı', en: 'Frost Coast' },     c: '#3f7fd6', l: [56, 40] },
    woods:    { n: { tr: 'Kuzey Ormanları', en: 'Northern Woods' }, c: '#23804a', l: [92, 54] },
    steppe:   { n: { tr: 'Bozkır', en: 'The Steppe' },             c: '#a3870f', l: [210, 40] },
    silk:     { n: { tr: 'İpek Diyarı', en: 'Silk Realm' },        c: '#c8312a', l: [226, 72] },
    middle:   { n: { tr: 'Orta Diyar', en: 'Middle Lands' },       c: '#0e9c8b', l: [176, 104] },
    marble:   { n: { tr: 'Mermer Kıyı', en: 'Marble Coast' },      c: '#7b4fc4', l: [56, 74] },
    sands:    { n: { tr: 'Altın Kumlar', en: 'Golden Sands' },     c: '#d17a00', l: [108, 152] },
    saltroad: { n: { tr: 'Tuz Yolu', en: 'Salt Road' },            c: '#9a4a1c', l: [52, 158] },
    spice:    { n: { tr: 'Baharat Kıyısı', en: 'Spice Coast' },    c: '#e0461d', l: [232, 136] }
  };

  // exp: sells cheap here · imp: pays well here · mx: special multipliers
  // ins: the real place that inspired the city · h: a real-history note about it
  const CITIES = {
    raven: { p: [38, 31], r: 'north', n: { tr: 'Kuzgun Limanı', en: 'Raven Harbour' }, exp: ['fur', 'amber'], imp: ['silk', 'spice'],
      ins: { tr: 'Birka (İsveç)', en: 'Birka (Sweden)' },
      h: { tr: 'Birka, 8. ve 10. yüzyıllar arasında Viking ticaretinin en önemli merkezlerinden biriydi. Bugün UNESCO Dünya Mirası listesinde.',
           en: 'Birka was one of the main centres of Viking trade between the 8th and 10th centuries. It is now a UNESCO World Heritage Site.' } },
    amber: { p: [86, 30], r: 'north', n: { tr: 'Kehribar Koyu', en: 'Amber Bay' }, exp: ['amber'], imp: ['oil', 'glass'],
      ins: { tr: 'Baltık kıyıları', en: 'The Baltic coast' },
      h: { tr: 'Baltık kehribarı Roma döneminde Kehribar Yolu üzerinden ta Akdeniz\'e kadar taşınırdı.',
           en: 'In Roman times, Baltic amber was carried all the way to the Mediterranean along the Amber Road.' } },
    fur: { p: [128, 43], r: 'woods', n: { tr: 'Kürk Panayırı', en: 'Fur Fair' }, exp: ['fur'], imp: ['spice', 'salt'],
      ins: { tr: 'Novgorod', en: 'Novgorod' },
      h: { tr: 'Novgorod, Hansa Birliği\'nin en doğudaki ticaret ofisine ev sahipliği yaptı ve kürk ticaretiyle zenginleşti.',
           en: 'Novgorod hosted the Hanseatic League\'s easternmost trading post and grew rich on the fur trade.' } },
    wind: { p: [176, 46], r: 'steppe', n: { tr: 'Rüzgâr Otağı', en: 'Wind Camp' }, exp: ['fur'], imp: ['glass', 'carpet'],
      ins: { tr: 'Karakurum', en: 'Karakorum' },
      h: { tr: 'Karakurum, 13. yüzyılda Moğol İmparatorluğu\'nun başkentiydi; surları 1235\'te Ögeday Han döneminde yapıldı.',
           en: 'Karakorum was the capital of the Mongol Empire in the 13th century; its walls were built in 1235 under Ögedei Khan.' } },
    jade: { p: [208, 70], r: 'silk', n: { tr: 'Yeşim Kapı', en: 'Jade Gate' }, exp: ['silk'], imp: ['carpet', 'salt'],
      ins: { tr: 'Yumen Geçidi (Çin)', en: 'Yumen Pass (China)' },
      h: { tr: 'Çin\'in batı sınırındaki Yumen Geçidi\'nin adı "Yeşim Kapısı" demektir; Hotan\'dan gelen yeşim buradan geçerdi.',
           en: 'The Yumen Pass on China\'s western frontier means "Jade Gate": jade from Khotan passed through it.' } },
    dragon: { p: [237, 96], r: 'silk', n: { tr: 'Ejder Sarayı', en: 'Dragon Court' }, exp: ['silk'], imp: ['amber', 'fur'],
      ins: { tr: 'Çangan (bugünkü Şian)', en: 'Chang\'an (today\'s Xi\'an)' },
      h: { tr: 'Çangan, Tang hanedanı döneminde İpek Yolu\'nun doğu ucuydu ve dünyanın en kalabalık şehirlerinden biriydi.',
           en: 'Under the Tang dynasty, Chang\'an was the eastern end of the Silk Road and one of the largest cities in the world.' } },
    turq: { p: [172, 84], r: 'middle', n: { tr: 'Turkuaz Kubbe', en: 'Turquoise Dome' }, exp: ['carpet'], imp: ['amber', 'oil'],
      ins: { tr: 'Semerkant', en: 'Samarkand' },
      h: { tr: 'Semerkant İpek Yolu\'nun kavşağıydı. Timur 1370\'te burayı başkenti yaptı ve mavi kubbelerle süsledi.',
           en: 'Samarkand sat at the crossroads of the Silk Road. Timur made it his capital in 1370 and filled it with blue domes.' } },
    cross: { p: [122, 86], r: 'middle', n: { tr: 'Kervan Kavşağı', en: 'Caravan Cross' }, exp: ['salt'], imp: ['silk', 'glass'],
      ins: { tr: 'Sultanhanı (Aksaray)', en: 'Sultanhanı (Aksaray)' },
      h: { tr: 'Konya–Aksaray yolundaki Sultanhanı 1229\'da yapıldı ve Anadolu\'nun en büyük Selçuklu kervansaraylarından biridir.',
           en: 'Sultanhanı on the Konya–Aksaray road was built in 1229 and is one of the largest Seljuk caravanserais in Anatolia.' } },
    blue: { p: [150, 113], r: 'middle', n: { tr: 'Mavi Çarşı', en: 'Blue Bazaar' }, exp: ['carpet'], imp: ['fur', 'glass'],
      ins: { tr: 'Tebriz', en: 'Tabriz' },
      h: { tr: 'Tebriz\'in kapalı çarşısı İpek Yolu\'nun en büyük pazarlarından biriydi; 2010\'da UNESCO Dünya Mirası oldu.',
           en: 'Tabriz\'s covered bazaar was one of the great markets of the Silk Road; it became a UNESCO World Heritage Site in 2010.' } },
    seven: { p: [102, 78], r: 'marble', n: { tr: 'Yedi Tepe', en: 'Seven Hills' }, exp: ['oil', 'glass'], imp: ['silk', 'spice'],
      ins: { tr: 'Konstantinopolis (İstanbul)', en: 'Constantinople (Istanbul)' },
      h: { tr: 'Konstantinopolis\'in de Roma gibi yedi tepe üzerine kurulduğu söylenir. Kapalıçarşı 15. yüzyılda Fatih Sultan Mehmed döneminde kuruldu.',
           en: 'Like Rome, Constantinople was said to stand on seven hills. Its Grand Bazaar was founded in the 15th century under Mehmed II.' } },
    glass: { p: [21, 86], r: 'marble', n: { tr: 'Cam Liman', en: 'Glass Harbour' }, exp: ['glass', 'oil'], imp: ['silk', 'carpet'],
      ins: { tr: 'Venedik', en: 'Venice' },
      h: { tr: 'Venedik, 1291\'de yangın tehlikesi yüzünden cam ustalarını Murano adasına taşıdı. Murano camı bugün hâlâ ünlü.',
           en: 'In 1291 Venice moved its glassmakers to the island of Murano because of the fire risk. Murano glass is still famous.' } },
    incense: { p: [130, 146], r: 'sands', n: { tr: 'Tütsü Vahası', en: 'Incense Oasis' }, exp: ['spice'], imp: ['glass', 'oil', 'meat'],
      ins: { tr: 'Petra (Ürdün)', en: 'Petra (Jordan)' },
      h: { tr: 'Petra, Nebatilerin başkentiydi ve Arabistan\'dan günlük ile mür taşıyan kervanların durağıydı.',
           en: 'Petra was the Nabataean capital and a stop for caravans carrying frankincense and myrrh from Arabia.' } },
    river: { p: [82, 124], r: 'sands', n: { tr: 'Nehir Kapısı', en: 'River Gate' }, exp: ['spice'], imp: ['amber', 'fur'],
      ins: { tr: 'Kahire', en: 'Cairo' },
      h: { tr: 'Kahire\'nin Han el-Halili çarşısı 1382\'de kuruldu. Hint baharatı Kızıldeniz\'den buraya, oradan Avrupa\'ya taşınırdı.',
           en: 'Cairo\'s Khan el-Khalili bazaar was founded in 1382. Indian spices came up the Red Sea to Cairo and on to Europe.' } },
    gold: { p: [30, 157], r: 'saltroad', n: { tr: 'Altın Pazar', en: 'Gold Market' }, exp: [], imp: ['salt', 'glass', 'silk'], mx: { salt: 2.4 },
      ins: { tr: 'Timbuktu (Mali)', en: 'Timbuktu (Mali)' },
      h: { tr: 'Timbuktu, Mali İmparatorluğu döneminde Sahra ötesi altın ve tuz ticaretinin merkeziydi. Mansa Musa 1324\'teki hac yolculuğunda Kahire\'de o kadar çok altın harcadı ki altının değeri düştü.',
           en: 'Under the Mali Empire, Timbuktu was a hub of the trans-Saharan gold and salt trade. On his 1324 pilgrimage, Mansa Musa spent so much gold in Cairo that its value fell.' } },
    salt: { p: [54, 140], r: 'saltroad', n: { tr: 'Tuz Ocakları', en: 'Salt Pans' }, exp: ['salt'], imp: ['oil', 'carpet', 'meat'],
      ins: { tr: 'Taghaza (Sahra)', en: 'Taghaza (Sahara)' },
      h: { tr: 'Sahra\'daki Taghaza tuz madenlerinde evler bile tuz bloklarından yapılırdı; İbn Battuta 1352\'de burayı böyle anlattı.',
           en: 'At the Taghaza salt mines in the Sahara even the houses were built of salt blocks, as Ibn Battuta described in 1352.' } },
    pepper: { p: [203, 140], r: 'spice', n: { tr: 'Biber Limanı', en: 'Pepper Port' }, exp: ['spice'], imp: ['glass', 'salt', 'meat'],
      ins: { tr: 'Kalikut (Hindistan)', en: 'Calicut (India)' },
      h: { tr: 'Kalikut, Malabar kıyısının büyük karabiber limanıydı; Vasco da Gama 1498\'de buraya ulaştı.',
           en: 'Calicut was the great pepper port of the Malabar Coast; Vasco da Gama reached it in 1498.' } }
  };
  const CORDER = ['raven', 'amber', 'fur', 'wind', 'jade', 'dragon', 'turq', 'cross', 'blue', 'seven', 'glass', 'incense', 'river', 'gold', 'salt', 'pepper'];

  // [a, b, danger 0-3, waypoints]
  const ROADS = [
    ['raven', 'amber', 1], ['amber', 'fur', 0], ['raven', 'glass', 2, [[30, 60]]],
    ['fur', 'wind', 2], ['fur', 'cross', 1, [[124, 64]]],
    ['wind', 'turq', 1], ['wind', 'jade', 2], ['jade', 'dragon', 1], ['jade', 'turq', 2, [[194, 74]]],
    ['turq', 'cross', 0], ['turq', 'blue', 1], ['cross', 'seven', 0], ['cross', 'blue', 0],
    ['seven', 'glass', 1, [[62, 80]]],
    ['blue', 'incense', 2], ['blue', 'pepper', 2, [[186, 122], [197, 128]]], ['dragon', 'pepper', 2, [[226, 114]]],
    ['incense', 'river', 2], ['river', 'salt', 2], ['salt', 'gold', 3]
  ];

  // Bandit-held caravanserais [x, y, level]
  const AIB = [
    [112, 97, 1], [140, 73, 1], [138, 122, 2], [70, 80, 2], [106, 36, 2], [60, 32, 3], [150, 54, 3], [106, 136, 3],
    [186, 100, 4], [30, 70, 4], [196, 40, 5], [70, 140, 5], [160, 134, 5], [220, 86, 6], [40, 148, 7], [216, 128, 7]
  ];
  const AINAMES = ['Kızılhan', 'Yelhan', 'Taşhan', 'Karahan', 'Boranhan', 'Tozhan', 'Demirhan', 'Kumhan', 'Kurthan', 'Çölhan', 'Serinhan', 'Sislihan', 'Kartalhan', 'Ayazhan', 'Yılanhan', 'Akrephan'];

  const PLAYER = [128, 101];

  // ----- geography (field coordinates) -----
  const LAND = [[12, 48], [16, 36], [24, 28], [32, 22], [38, 26], [44, 18], [54, 22], [62, 16], [72, 20], [80, 16], [86, 26], [92, 18], [104, 14], [118, 18], [132, 14], [148, 20], [164, 16], [180, 22], [196, 18], [212, 24], [228, 24], [240, 34], [248, 48], [252, 64], [248, 80], [254, 94], [248, 108], [238, 116], [228, 124], [224, 138], [218, 152], [210, 160], [202, 152], [198, 140], [194, 130], [186, 132], [180, 144], [172, 154], [160, 160], [146, 164], [128, 162], [112, 166], [96, 162], [80, 166], [62, 164], [46, 166], [30, 164], [18, 156], [10, 144], [14, 130], [8, 118], [12, 104], [8, 92], [12, 80], [6, 66], [10, 56]];
  const INSEA = [[2, 99], [16, 97], [20, 92], [27, 89], [38, 90], [50, 86], [64, 88], [78, 84], [92, 86], [100, 82], [105, 86], [99, 92], [104, 99], [99, 108], [88, 114], [74, 118], [60, 116], [46, 120], [34, 114], [24, 106], [16, 104], [2, 105]];
  const ISLANDS = [[[184, 152], [190, 148], [195, 153], [189, 158]], [[248, 140], [255, 136], [258, 146], [251, 150]], [[62, 6], [72, 4], [76, 9], [66, 11]], [[58, 100], [64, 98], [68, 102], [61, 104]]];
  // biome polygons (drawn clipped to land); order matters: later ones paint over earlier ones
  const BIOMES = [
    ['temperate', [[0, 60], [50, 62], [90, 58], [140, 54], [152, 62], [150, 96], [130, 108], [104, 112], [70, 124], [40, 124], [0, 126]]],
    ['snow', [[0, 0], [260, 0], [260, 32], [210, 34], [160, 28], [120, 26], [80, 30], [40, 38], [0, 42]]],
    ['taiga', [[0, 42], [40, 38], [80, 30], [120, 26], [160, 28], [158, 40], [140, 54], [110, 58], [80, 60], [50, 64], [20, 66], [0, 66]]],
    ['steppe', [[158, 30], [210, 34], [244, 40], [252, 60], [230, 66], [200, 64], [172, 66], [152, 62], [140, 54], [158, 40]]],
    ['plateau', [[152, 62], [172, 66], [200, 64], [190, 80], [200, 96], [190, 112], [170, 120], [150, 126], [130, 124], [130, 108], [150, 96]]],
    ['lush', [[200, 64], [230, 66], [252, 60], [260, 80], [260, 116], [236, 118], [220, 110], [200, 96], [190, 80]]],
    ['desert', [[10, 128], [40, 124], [70, 124], [104, 112], [130, 108], [130, 124], [150, 126], [170, 120], [190, 112], [196, 130], [186, 140], [176, 154], [150, 170], [100, 170], [60, 156], [30, 142], [10, 140]]],
    ['savanna', [[0, 140], [30, 142], [60, 156], [90, 170], [0, 170]]],
    ['tropic', [[196, 118], [236, 118], [260, 118], [260, 170], [200, 170], [196, 140]]]
  ];
  // [x, y, rx, ry]
  const LAKES = [[164, 62, 5, 3], [58, 50, 4, 2.5]];
  const RIVERS = [
    [[140, 60], [134, 52], [128, 44], [124, 32], [118, 19]],
    [[92, 164], [88, 150], [84, 136], [82, 124], [80, 117]],
    [[198, 94], [212, 97], [226, 103], [240, 101], [250, 104]],
    [[162, 94], [158, 106], [163, 118], [175, 127], [186, 131]],
    [[148, 98], [150, 110], [158, 120], [170, 126]]
  ];
  const MOUNTAINS = [
    [[22, 44], [27, 52], [29, 60], [26, 68], [29, 76]],
    [[102, 46], [110, 50], [118, 48]],
    [[134, 64], [142, 70], [152, 68], [158, 72]],
    [[190, 52], [194, 62], [192, 72], [197, 82], [195, 94], [199, 104]],
    [[38, 128], [48, 132], [60, 130], [68, 134]],
    [[214, 122], [216, 132], [212, 142]]
  ];
  const SEALABELS = [['sea.north', 150, 8], ['sea.mid', 66, 103], ['sea.south', 150, 168]];

  root.KD = { W, H, xy: (x, y) => [x, y], MARCH_F, TRAIN_F, B, BORDER, U, UORDER, MIL, SIEGE, GOODS, GORDER, REGIONS, CITIES, CORDER, ROADS, AIB, AINAMES, PLAYER, LAND, INSEA, ISLANDS, BIOMES, LAKES, RIVERS, MOUNTAINS, SEALABELS };
})(typeof window !== 'undefined' ? window : globalThis);

/* Kervan Savaşları — game engine (no DOM). Time unit: seconds (Date.now()/1000). */
(function (root) {
  const D = root.KD;
  const G = {};

  // ---------- random (seeded, saved with the game)
  function rnd(s) {
    let t = (s.seed = (s.seed + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const ri = (s, a, b) => a + Math.floor(rnd(s) * (b - a + 1));
  const pick = (s, arr) => arr[Math.floor(rnd(s) * arr.length)];
  const sround = (s, x) => { const f = Math.floor(x); return f + (rnd(s) < x - f ? 1 : 0); };
  const hash = str => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; };

  // ---------- geometry
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function pointAt(pts, d) {
    if (d <= 0) return pts[0].slice();
    for (let i = 1; i < pts.length; i++) {
      const l = dist(pts[i - 1], pts[i]);
      if (d <= l) { const k = l ? d / l : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; }
      d -= l;
    }
    return pts[pts.length - 1].slice();
  }
  G.dist = dist; G.pointAt = pointAt;
  // ---------- day and night on the map: Istanbul's real sunrise and sunset (the game clock is Istanbul time).
  // G.sun(ts) → [sunrise, sunset] of that Istanbul day (seconds); G.night(ts) → 0 by day, 1 at night, and a 10-minute
  // change in between: it gets light in the 10 minutes before sunrise and dark in the 10 minutes after sunset
  G.NIGHT_FADE = 600;
  const sunMemo = {};
  G.sun = ts => {
    const day = Math.floor((ts + 3 * 3600) / 86400);
    if (sunMemo[day]) return sunMemo[day];
    const R = Math.PI / 180, lat = 41.01, lon = 28.98, noon = day * 86400 - 3 * 3600 + 12 * 3600;
    const n = Math.round(noon / 86400 + 2440587.5 - 2451545.0 + 0.0008), J = n - lon / 360;
    const M = (357.5291 + 0.98560028 * J) % 360, C = 1.9148 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R) + 0.0003 * Math.sin(3 * M * R);
    const L = (M + C + 180 + 102.9372) % 360, Jt = 2451545.0 + J + 0.0053 * Math.sin(M * R) - 0.0069 * Math.sin(2 * L * R);
    const sd = Math.sin(L * R) * Math.sin(23.44 * R), cd = Math.cos(Math.asin(sd));
    const w = Math.acos((Math.sin(-0.833 * R) - Math.sin(lat * R) * sd) / (Math.cos(lat * R) * cd)) / R;
    const toTs = j => (j - 2440587.5) * 86400;
    const keys = Object.keys(sunMemo); if (keys.length > 6) delete sunMemo[keys[0]];
    return (sunMemo[day] = [toTs(Jt - w / 360), toTs(Jt + w / 360)]);
  };
  G.night = ts => {
    const [up, down] = G.sun(ts), F = G.NIGHT_FADE;
    if (ts < up - F || ts > down + F) return 1;
    if (ts < up) return (up - ts) / F;
    if (ts > down) return (ts - down) / F;
    return 0;
  };
  // every village keeps a zone around it (7 fields across, 10 up and down) that no other village may stand in:
  // the village pictures and names on the map need the room
  G.ZONE = [7, 10];
  G.crowd = (p, q) => Math.abs(p[0] - q[0]) < G.ZONE[0] && Math.abs(p[1] - q[1]) < G.ZONE[1];
  // a move aimed at another player's village or caravan, or a clan caravan: the server settles these
  G.remoteMove = (m, s) => {
    if (!(m && m.tgt && typeof m.tgt.id === 'string' && (m.tgt.id.startsWith('r~') || m.tgt.id.startsWith('cc~')))) return false;
    if (s && m.tgt.t !== 'cv') { const b = s.bases.find(x => x.id === m.tgt.id); if (b && b.owner === 'me') return false; } // a village I took from a player keeps its id
    return true;
  };
  G.remoteUid = (m, s) => (G.remoteMove(m, s) && m.tgt.id.startsWith('r~') ? m.tgt.id.split('~')[1] : null);
  // online hooks (set by the online layer): canHit(uid) -> null | 'prot' | 'clan' | 'self'
  G.hooks = {};
  G.PERK = { prod: 0, build: 0, train: 0, cvspd: 0, loot: 0, conq: 0 };
  // Premium: +10% production in all villages while it lasts (G.PREM is set for the player being worked out, in accrue)
  G.PREM_PROD = 0.1; G.PREM = 0;
  const outbox = (s, x) => { (s.outbox || (s.outbox = [])).push(x); };
  const DEFU = units => { const o = {}; for (const u of [...D.MIL, ...D.SIEGE, 'leader', 'gov']) { const n = Math.floor(units[u] || 0); if (n > 0) o[u] = n; } return o; };
  G.DEFU = DEFU;

  // ---------- road graph
  const CXY = {}; for (const c of D.CORDER) CXY[c] = D.CITIES[c].p.slice();
  G.CXY = CXY;
  const ADJ = {}; for (const c of D.CORDER) ADJ[c] = [];
  const ROADPTS = [];
  for (const [a, b, d, via] of D.ROADS) {
    const pts = [CXY[a], ...(via || []).map(v => v.slice()), CXY[b]];
    let len = 0; for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
    ADJ[a].push({ to: b, pts, len, d });
    ADJ[b].push({ to: a, pts: pts.slice().reverse(), len, d });
    ROADPTS.push({ a, b, d, pts });
  }
  G.ROADPTS = ROADPTS;

  function dijkstra(startEdges, target) {
    const dm = {}, prev = {}, Q = new Set(D.CORDER);
    for (const c of D.CORDER) dm[c] = Infinity;
    for (const e of startEdges) if (e.len < dm[e.to]) { dm[e.to] = e.len; prev[e.to] = { from: null, e }; }
    while (Q.size) {
      let u = null, best = Infinity;
      for (const c of Q) if (dm[c] < best) { best = dm[c]; u = c; }
      if (u === null) break;
      Q.delete(u);
      if (u === target) break;
      for (const e of ADJ[u]) { const nd = dm[u] + e.len; if (nd < dm[e.to]) { dm[e.to] = nd; prev[e.to] = { from: u, e }; } }
    }
    if (dm[target] === Infinity) return null;
    const edges = []; let c = target;
    while (c !== null && prev[c]) { edges.unshift(prev[c].e); c = prev[c].from; }
    const pts = [edges[0].pts[0].slice()], segs = []; let acc = 0;
    for (const e of edges) {
      for (let i = 1; i < e.pts.length; i++) pts.push(e.pts[i].slice());
      if (e.len > 0) segs.push({ a: acc, b: acc + e.len, d: e.d });
      acc += e.len;
    }
    return { pts, segs, L: acc };
  }
  function nearestCities(xy, n) {
    return D.CORDER.map(c => ({ c, l: dist(xy, CXY[c]) })).sort((a, b) => a.l - b.l).slice(0, n);
  }
  G.pathToCity = (base, c) => dijkstra(nearestCities(base.xy, 2).map(o => ({ to: o.c, pts: [base.xy, CXY[o.c]], len: o.l, d: 0 })), c);
  const cityPath = (a, b) => dijkstra([{ to: a, pts: [CXY[a], CXY[a]], len: 0, d: 0 }], b);
  const revSegs = (segs, L) => segs.map(g => ({ a: L - g.b, b: L - g.a, d: g.d })).reverse();

  // ---------- bases
  const EMPTYB = () => { const b = {}; for (const k of D.BORDER) b[k] = 0; return b; };
  const EMPTYRQ = () => ({ stable: [], barracks: [], spies: [], divan: [], lumber: [], market: [], slaughter: [] });
  function mkBase(id, owner, p, name, b, res, units) {
    return { id, owner, xy: p.slice(), name, b: Object.assign(EMPTYB(), b), res: res.slice(), goods: {}, units: Object.assign({}, units), bq: [], rq: EMPTYRQ(), loy: 100, lvl: 0, gmax: null, intel: null };
  }
  function aiBase(i, x, y, L) {
    const lv = x => Math.min(30, x);
    const b = { main: Math.min(20, L + 1), farm: lv(2 + L * 2), lumber: lv(2 + L * 2), inn: lv(2 + L * 2), store: lv(3 + L * 2), dorm: lv(2 + L * 2), market: L, stable: L > 1 ? L : 0, barracks: L + 1, wall: Math.floor(L * 1.2), spies: Math.floor(L / 2) };
    const g = { spear: 8 * L + 4 };
    if (L >= 2) { g.sword = 5 * L; g.axe = 3 * L; }
    if (L >= 3) g.archer = 4 * L;
    if (L >= 4) g.raider = 2 * L;
    if (L >= 2) g.spy = Math.floor(L / 2);
    const base = mkBase('a' + i, 'ai', [x, y], D.AINAMES[i % D.AINAMES.length], b, [0, 0, 0], g);
    base.lvl = L; base.gmax = Object.assign({}, g);
    const cap = G.cap(base); base.res = [cap * 0.5, cap * 0.5, cap * 0.5];
    return base;
  }

  G.newGame = function (now, opts = {}) {
    const s = {
      v: 2, seed: opts.seed != null ? opts.seed : (Math.random() * 2147483647) | 0, t: now, start: now,
      bases: [], moves: [], cvs: [], reports: [], press: {}, nextSpawn: now + 60, nextRaid: now + 3600, nid: 1,
      stats: { trades: 0, spies: 0, baseRaids: 0, cvRaids: 0, hijacks: 0, conquests: 0, profit: 0, gemsSpent: 0 }, quest: 0, qv: 3, cur: 'p0', gems: G.START_GEMS,
      inv: { tele: 1, sc: {} }
    };
    s.bases.push(mkBase('p0', 'me', opts.xy || D.PLAYER, opts.name || '', { main: 1, farm: 1, lumber: 1, inn: 1, store: 1, dorm: 1, market: 1 }, [500, 500, 600], { mule: 5, spear: 5 }));
    D.AIB.forEach((a, i) => s.bases.push(aiBase(i, a[0], a[1], a[2])));
    for (const c of D.CORDER) { s.press[c] = {}; for (const g of D.GORDER) s.press[c][g] = 0; }
    for (let i = 0; i < 5; i++) spawnCaravan(s, now, true);
    return s;
  };

  G.mkBase = mkBase; G.EMPTYRQ = EMPTYRQ; G.aiBase = aiBase;
  // a bandit fort (the computer's caravanserai): its own (offline game, owner 'ai') or, with the server, one shared fort that a hidden
  // holder keeps for everybody (b.fort = its level). Forts make 60% of the resources and their troops grow back in half an hour.
  G.isFort = b => !!b && (b.owner === 'ai' || !!b.fort);
  G.base = (s, id) => s.bases.find(b => b.id === id);
  G.myBases = s => s.bases.filter(b => b.owner === 'me');
  G.aiBases = s => s.bases.filter(b => b.owner === 'ai');

  // ---------- economy
  const prodLvl = l => (l <= 0 ? 2 : 8 * Math.pow(1.165, l - 1)) / 60;
  G.prod = b => [prodLvl(b.b.farm), prodLvl(b.b.lumber), prodLvl(b.b.inn)].map(x => x * (b.owner === 'ai' || b.fort ? 0.6 : b.owner === 'me' ? 1 + G.PERK.prod + G.scVal(b, 'prod') + G.PREM : 1) * G.W.prod);
  G.cap = b => Math.round(1000 * Math.pow(1.23, Math.max(1, b.b.store) - 1));
  // Lodgings: 120 people at level 1, about 50,000 at level 30
  G.popCap = b => Math.round(120 * Math.pow(1.2313, Math.max(1, b.b.dorm) - 1) * (1 + G.scVal(b, 'pop')));
  G.goodsTotal = b => Object.values(b.goods).reduce((a, x) => a + x, 0);
  G.bCost = (k, l) => D.B[k].cost.map(c => Math.round(c * Math.pow(D.B[k].f, l - 1)));
  // Tribal Wars-like pace: the first levels stay quick, later ones take hours; each Main Hall level speeds building up by 4%
  G.BUILD_K = 6.5; G.BUILD_G = 1.26;   // Main Hall 2 about 2 min, 10 about 18 min, 20 about 2 h
  const earlyF = l => (l <= 1 ? 0.45 : Math.min(1, 0.35 + 0.065 * l));
  G.bTime = (k, l, base) => Math.max(3, Math.round(D.B[k].t * G.BUILD_K * Math.pow(G.BUILD_G, l - 1) * earlyF(l) * Math.pow(0.96, base.b.main) * (base.owner === 'me' ? 1 - G.PERK.build : 1)));
  G.bNext = (base, k) => base.b[k] + base.bq.filter(q => q.k === k).length + 1;
  G.reqOk = (base, req) => Object.keys(req).every(k => base.b[k] >= req[k]);
  G.uTime = (u, base) => G.W.train ? (u === 'gov' && G.W.trainGov ? G.W.trainGov : G.W.train) : Math.max(2, Math.round(D.U[u].t * Math.pow(0.92, Math.max(0, base.b[D.U[u].bld] - 1)) * (base.owner === 'me' ? (1 - G.PERK.train) / (1 + G.scVal(base, 'train')) : 1)));
  G.tradeSlots = base => Math.max(1, base.b.market);
  G.activeTrades = (s, base) => s.moves.filter(m => m.home === base.id && m.kind === 'trade').length;
  G.cargoCap = units => Object.keys(units).reduce((a, u) => a + (D.U[u].pack ? D.U[u].carry * (units[u] || 0) : 0), 0);
  G.carry = units => Object.keys(units).reduce((a, u) => a + (D.U[u].pack ? 0 : D.U[u].carry * (units[u] || 0)), 0);
  G.attack = units => Object.keys(units).reduce((a, u) => a + D.U[u].att * (units[u] || 0), 0);
  G.speed = units => Object.keys(units).reduce((a, u) => (units[u] > 0 ? Math.max(a, D.U[u].spd) : a), 0);
  // trade caravans travel faster than their animals' base pace, armies slower (a marching army is heavy)
  G.TRADE_SPD = 0.6; G.ATK_SPD = 1.5;
  // ---------- the world's own settings. Kervan Dünyası 1 uses the defaults; Kervan Dünyası 2 (a short war world) sets
  // its own on the server and on the phone (G.setWorld). atk: march time factor (1/6: a Governor crosses 10 fields in
  // 5 minutes); train: seconds per unit (0 = normal); prod: production factor; night: night bonus on; trade: caravans on;
  // lastVil: a player's last village can be taken; prot0 / protRe: shield at the start / after starting again (seconds)
  G.WDEF = { no: 1, atk: 1, train: 0, trainGov: 0, gemSell: true, prod: 1, night: true, trade: true, lastVil: false, respawn: false, maxb: false, prot0: 0, protRe: 0, open: 0, end: 0, max: 0 };
  G.W = Object.assign({}, G.WDEF);
  G.setWorld = c => { G.W = Object.assign({}, G.WDEF, c || {}); G.ATK_SPD = 1.5 * G.W.atk; return G.W; };
  // road danger 0 safe … 3 very dangerous: how strong spies count on that road, and what the market pays
  //   def = power of each spy riding with the caravan, att = power of each enemy spy, sell = sale price factor
  //   open = the caravan is visible to everyone (cargo, guards, destination) without spying
  G.DNG = [
    { def: 3, att: 0.5, sell: 1 },          // safe roads sell at the price in the table (they used to sell 10% under it)
    { def: 2, att: 0.75, sell: 1 },
    { def: 1, att: 1, sell: 1.25 },
    { def: 1, att: 1, sell: 1.6, open: true }
  ];
  G.dng = d => G.DNG[Math.max(0, Math.min(3, Math.floor(+d || 0)))];
  G.segsDng = segs => (segs || []).reduce((a, g) => Math.max(a, g.d || 0), 0);
  const mvDng = m => (m.dng != null ? m.dng : G.segsDng(m.segs));
  // troops of a village that are away from home (caravans, attacks, spies on the road)
  // support (Tribal Wars rally point): troops of one of my villages stationed in another of my villages.
  //   b.sup = [{ from: <home village id>, units }]. They defend the village they stand in, cannot attack from it,
  //   and can be sent back home. The wave that conquers a village stays there this way.
  G.supUnits = b => { const o = {}; for (const g of b.sup || []) for (const u in g.units) { const n = Math.floor(g.units[u] || 0); if (n > 0) o[u] = (o[u] || 0) + n; } return o; };
  G.defUnits = b => { const o = {}; for (const src of [b.units, G.supUnits(b)]) for (const u in src) { const n = Math.floor(src[u] || 0); if (n > 0) o[u] = (o[u] || 0) + n; } return o; };
  G.supAway = (s, baseId) => { const out = []; for (const b of s.bases) if (b.owner === 'me') (b.sup || []).forEach((g, i) => { if (g.from === baseId) out.push({ at: b.id, i, units: g.units }); }); return out; };
  // losses of a village's defenders, spread over its own troops and every support group in proportion
  function lossSplit(b, loss) {
    const groups = [b.units, ...(b.sup || []).map(g => g.units)];
    for (const u in loss) {
      const L = Math.floor(loss[u] || 0); if (L <= 0) continue;
      const tot = groups.reduce((a, gr) => a + Math.floor(gr[u] || 0), 0); if (tot <= 0) continue;
      if (L >= tot) { for (const gr of groups) delete gr[u]; continue; }
      let left = L;
      for (const gr of groups) { const n = Math.floor(gr[u] || 0), k = Math.min(n, Math.floor(n * L / tot)); gr[u] = n - k; left -= k; }
      for (const gr of groups) { if (left <= 0) break; const n = Math.floor(gr[u] || 0), k = Math.min(n, left); gr[u] = n - k; left -= k; }
    }
    clean(b.units);
    if (b.sup) { for (const g of b.sup) clean(g.units); b.sup = b.sup.filter(g => Object.keys(g.units).length); }
  }
  G._lossSplit = lossSplit;
  // send a support group home; if its home is no longer mine it joins the village it stands in
  G.sendSupBack = (s, hostId, i, now) => {
    G.advance(s, now);
    const host = G.base(s, hostId);
    if (!host || host.owner !== 'me' || !host.sup || !host.sup[i]) return { ok: false, err: 'x' };
    const g = host.sup[i], home = G.base(s, g.from), units = snap(g.units);
    host.sup.splice(i, 1);
    if (g.uid) { outbox(s, { type: 'hit', to: g.uid, at: now, k: 'supret', sid: g.sid, units, from: host.id }); return { ok: true, player: true }; }
    if (!home || home.owner !== 'me') { for (const u in units) host.units[u] = (host.units[u] || 0) + units[u]; return { ok: true, merged: true }; }
    const spd = G.speed(units) * G.ATK_SPD, t2 = now + Math.max(1, dist(host.xy, home.xy) * spd);
    s.moves.push({ id: s.nid++, kind: 'atk', action: 'sup', home: home.id, tgt: { t: 'base', id: host.id }, units, pts: [host.xy, home.xy], spd, legT0: now, t0: now, t1: now, t2, phase: 'back', amb: [], loot: { res: [0, 0, 0], goods: {} } });
    return { ok: true, t2, to: home.id };
  };
  // ---------- support (TW): troops sent to stand in one of my other villages or in a clan mate's village
  //   my troops in a clan mate's village are kept in s.psup = [{ sid, uid, bid, home, units, name, pn, xy }]
  G.supOk = units => Object.keys(units).every(u => D.U[u] && !D.U[u].pack);
  G.planSup = (s, baseId, tgt, units, now) => {
    const base = G.base(s, baseId); if (!base || base.owner !== 'me') return { ok: false, err: 'gone' };
    const e = checkUnits(base, units); if (e) return { ok: false, err: e === 'none' ? 'noUnits' : 'units' };
    if (!G.supOk(units)) return { ok: false, err: 'supPack' };
    const tb = tgt && tgt.t === 'base' ? G.base(s, tgt.id) : null;
    if (!tb || tb.id === baseId) return { ok: false, err: 'gone' };
    // players on the same internet connection may not support each other (the admin can allow a pair)
    if (tb.owner === 'pl' && tb.uid && G.hooks.sameIp && G.hooks.sameIp(tb.uid)) return { ok: false, err: 'sameip' };
    // support may set out for any player's or bandit village: who holds the village when it arrives decides (supArrive),
    // so it can follow a Governor to a village that a clan mate is taking. (The offline game's own forts take none.)
    if (tb.owner !== 'me' && !(tb.owner === 'pl' && tb.uid)) return { ok: false, err: 'supClan' };
    const spd = G.speed(units) * G.ATK_SPD;
    return { ok: true, t1: now + Math.max(1, dist(base.xy, tb.xy) * spd), spd, units };
  };
  G.sendSup = (s, baseId, tgt, units, now) => {
    G.advance(s, now);
    const p = G.planSup(s, baseId, tgt, units, now); if (!p.ok) return p;
    const base = G.base(s, baseId), tb = G.base(s, tgt.id), u = {};
    for (const k in units) { const n = Math.floor(units[k] || 0); if (n > 0) { u[k] = n; base.units[k] -= n; } }
    clean(base.units);
    s.moves.push({ id: s.nid++, kind: 'atk', action: 'sup', home: baseId, tgt: { t: 'base', id: tb.id }, units: u, pts: [base.xy.slice(), tb.xy.slice()], spd: p.spd, legT0: now, t0: now, t1: p.t1, phase: 'out', amb: [], loot: { res: [0, 0, 0], goods: {} } });
    return { ok: true, t1: p.t1 };
  };
  function supArrive(s, m) {
    let tb = G.base(s, m.tgt.id); const units = snap(m.units);
    // the village may have changed hands on the way (conquered): whoever holds that spot now is who the support meets
    const at = m.pts && m.pts.length ? m.pts[m.pts.length - 1] : null;
    if (at) { const here = s.bases.find(b => dist(b.xy, at) < 0.5); if (here) tb = here; }
    if (tb && tb.owner === 'me') {
      tb.sup = tb.sup || [];
      const g = tb.sup.find(x => x.from === m.home && !x.uid);
      if (g) for (const u in units) g.units[u] = (g.units[u] || 0) + units[u]; else tb.sup.push({ from: m.home, units });
      s.moves.splice(s.moves.indexOf(m), 1);
      report(s, { type: 'sup', home: m.home, to: tb.id, name: tb.name, units, ok: true });
      return;
    }
    if (tb && tb.owner === 'pl' && tb.uid) {
      // a clan mate's village takes all of it; a bandit village keeps only the spies; anyone else's sends it all home unharmed
      const same = !!(G.hooks.sameIp && G.hooks.sameIp(tb.uid)), mate = !same && (!G.hooks.canSup || G.hooks.canSup(tb.uid));
      const stay = mate ? units : tb.bd && !same && units.spy > 0 ? { spy: units.spy } : null;
      if (stay) {
        const sid = m.home + ':' + m.id + ':' + Math.floor(s.t), back = {};
        for (const u in units) if (!stay[u]) back[u] = units[u];
        outbox(s, { type: 'hit', to: tb.uid, at: s.t, k: 'sup', bid: tb.bid != null ? tb.bid : tb.id, sid, units: stay, from: m.home });
        (s.psup = s.psup || []).push({ sid, uid: tb.uid, bid: tb.bid != null ? tb.bid : tb.id, home: m.home, units: stay, name: tb.name || '', pn: tb.pname || '', xy: tb.xy.slice(), t: s.t });
        report(s, { type: 'sup', home: m.home, name: tb.name, pname: tb.pname || null, units: stay, back: Object.keys(back).length ? back : undefined, ok: true });
        if (Object.keys(back).length) { m.units = back; goBack(s, m); } else s.moves.splice(s.moves.indexOf(m), 1);
        return;
      }
    }
    report(s, { type: 'sup', home: m.home, name: tb ? tb.name : '', pname: tb && tb.pname || null, units, ok: false, why: !tb ? 'gone' : tb.owner === 'pl' && tb.uid ? 'notMate' : 'gone' });
    goBack(s, m);
  }
  // a march home from where a group stood (my village, or a clan mate's)
  function supReturn(s, from, homeId, units, now) {
    let home = G.base(s, homeId);
    if (!home || home.owner !== 'me') home = G.myBases(s)[0];
    if (!home || !Object.keys(units).length) return null;
    const spd = G.speed(units) * G.ATK_SPD, t2 = now + Math.max(1, dist(from, home.xy) * spd);
    s.moves.push({ id: s.nid++, kind: 'atk', action: 'sup', home: home.id, tgt: { t: 'base', id: home.id }, units, pts: [from.slice(), home.xy.slice()], spd, legT0: now, t0: now, t1: now, t2, phase: 'back', amb: [], loot: { res: [0, 0, 0], goods: {} } });
    return home.id;
  }
  // I call my troops back from a clan mate's village
  G.recallSup = (s, sid, now) => {
    G.advance(s, now);
    const i = (s.psup || []).findIndex(g => g.sid === sid); if (i < 0) return { ok: false, err: 'x' };
    const g = s.psup[i]; s.psup.splice(i, 1);
    outbox(s, { type: 'hit', to: g.uid, at: now, k: 'supgone', bid: g.bid, sid: g.sid, from: g.home });
    const to = supReturn(s, g.xy, g.home, snap(g.units), now);
    return { ok: true, to };
  };
  // ---------- resources from one of my villages to another, carried by mules and camels (they walk back empty)
  G.SHIP_U = ['mule', 'camel'];
  G.shipCap = b => G.SHIP_U.reduce((a, u) => a + Math.floor((b && b.units[u]) || 0) * D.U[u].carry, 0);
  // fewest animals for a load: mules first (they are faster), then camels
  G.shipAnimals = (b, tot) => {
    if (!b || !(tot > 0)) return null;
    const hm = Math.floor(b.units.mule || 0), hc = Math.floor(b.units.camel || 0);
    if (hm * D.U.mule.carry >= tot) return { mule: Math.ceil(tot / D.U.mule.carry) };
    const left = tot - hm * D.U.mule.carry, c = Math.ceil(left / D.U.camel.carry);
    if (c > hc) return null;
    const o = {}; if (hm > 0) o.mule = hm; o.camel = c;
    // with camels along the mules no longer set the pace: use as few mules as the load needs
    const m2 = Math.max(0, Math.ceil((tot - c * D.U.camel.carry) / D.U.mule.carry));
    if (m2 > 0) o.mule = m2; else delete o.mule;
    return o;
  };
  G.planShip = (s, fromId, toId, res, now) => {
    const a = G.base(s, fromId), b = G.base(s, toId);
    if (!a || a.owner !== 'me' || !b || b.owner !== 'me' || a === b) return { ok: false, err: 'shipTo' };
    res = [0, 1, 2].map(i => Math.max(0, Math.floor(+(res || [])[i] || 0)));
    const tot = res[0] + res[1] + res[2];
    if (tot <= 0) return { ok: false, err: 'shipNone' };
    for (let i = 0; i < 3; i++) if (res[i] > Math.floor(a.res[i])) return { ok: false, err: 'res', tot };
    const units = G.shipAnimals(a, tot);
    if (!units) return { ok: false, err: 'shipCap', tot, cap: G.shipCap(a) };
    const spd = G.speed(units) * G.ATK_SPD;
    return { ok: true, t1: now + Math.max(1, dist(a.xy, b.xy) * spd), spd, units, res, tot, cap: G.cargoCap(units) };
  };
  G.sendShip = (s, fromId, toId, res, now) => {
    G.advance(s, now);
    const p = G.planShip(s, fromId, toId, res, now); if (!p.ok) return p;
    const a = G.base(s, fromId), b = G.base(s, toId);
    for (let i = 0; i < 3; i++) a.res[i] -= p.res[i];
    for (const u in p.units) a.units[u] -= p.units[u];
    clean(a.units);
    s.moves.push({ id: s.nid++, kind: 'atk', action: 'ship', home: fromId, tgt: { t: 'base', id: toId }, units: p.units, ship: p.res.slice(), pts: [a.xy.slice(), b.xy.slice()], spd: p.spd, legT0: now, t0: now, t1: p.t1, phase: 'out', amb: [], loot: { res: [0, 0, 0], goods: {} } });
    return { ok: true, t1: p.t1, units: p.units };
  };
  function shipArrive(s, m) {
    const tb = G.base(s, m.tgt.id), load = (m.ship || [0, 0, 0]).map(x => Math.floor(x || 0)), got = [0, 0, 0];
    m.ship = null;
    if (tb && tb.owner === 'me') {
      const cap = G.cap(tb);
      for (let i = 0; i < 3; i++) { got[i] = Math.max(0, Math.min(load[i], Math.floor(cap - tb.res[i]))); tb.res[i] += got[i]; }
    }
    const back = load.map((x, i) => x - got[i]);
    m.loot = { res: back, goods: {} };
    report(s, { type: 'ship', home: m.home, to: m.tgt.id, name: tb ? tb.name : '', got, back, ok: !!(tb && tb.owner === 'me') });
    goBack(s, m);
  }
  // defender losses, spread over every group; a clan mate whose troops died here is told how many
  // ---------- opponents defeated: points for every enemy unit killed. Attacking (ODA): the defender's units you kill;
  // defending (ODD): the attackers killed at your village or caravan; supporting (ODS): your support troops' share of the attackers
  // killed in someone else's village. Points per unit as in the classic game; pack animals 1 and 2, the caravan leader like a hero
  G.OD_A = { mule: 1, camel: 2, spear: 4, sword: 5, axe: 1, archer: 5, raider: 5, harcher: 6, ram: 4, cat: 12, spy: 1, leader: 40, gov: 200 };
  G.OD_D = { mule: 1, camel: 2, spear: 1, sword: 2, axe: 4, archer: 2, raider: 13, harcher: 12, ram: 8, cat: 10, spy: 2, leader: 20, gov: 200 };
  G.odPts = (loss, tbl) => { let p = 0; for (const u in loss || {}) p += Math.max(0, Math.floor(+loss[u] || 0)) * (tbl[u] || 0); return p; };
  const odAdd = (s, k, n) => { if (n > 0) { s.stats = s.stats || {}; s.stats[k] = (s.stats[k] || 0) + n; } return n; };
  // the attackers killed at a village: shared by the troops standing in it (by population); other players' support gets its part as ODS
  function odDefend(s, b, attLoss) {
    const P = G.odPts(attLoss, G.OD_D); if (!(P > 0)) return 0;
    const pop = u => { let n = 0; for (const k in u || {}) n += Math.max(0, Math.floor(u[k] || 0)) * (D.U[k] ? D.U[k].pop : 0); return n; };
    const own = pop(DEFU(b.units)), gs = (b.sup || []).map(g => ({ g, n: pop(g.units) }));
    let tot = own; for (const x of gs) tot += x.n;
    if (!(tot > 0)) return odAdd(s, 'odd', P);
    let mine = own;
    for (const x of gs) {
      if (!x.g.uid) { mine += x.n; continue; }   // my own troops from my other villages count as mine
      const q = Math.round(P * x.n / tot);
      if (q > 0) outbox(s, { type: 'hit', to: x.g.uid, at: s.t, k: 'ods', pts: q, from: b.id });
    }
    return odAdd(s, 'odd', Math.round(P * mine / tot));
  }
  function lossSplitHits(s, b, loss) {
    const before = (b.sup || []).filter(g => g.uid).map(g => ({ g, u: snap(g.units) }));
    lossSplit(b, loss);
    for (const x of before) {
      const now = (b.sup || []).includes(x.g) ? x.g.units : {}, lost = {};
      for (const u in x.u) { const d = Math.floor(x.u[u]) - Math.floor(now[u] || 0); if (d > 0) lost[u] = d; }
      if (Object.keys(lost).length) outbox(s, { type: 'hit', to: x.g.uid, at: s.t, k: 'suploss', bid: b.id, sid: x.g.sid, loss: lost, from: b.id });
    }
  }
  // a village I lose sends every group standing in it home
  function supEvict(s, b) {
    for (const g of b.sup || []) {
      if (g.uid) outbox(s, { type: 'hit', to: g.uid, at: s.t, k: 'supret', sid: g.sid, units: snap(g.units), from: b.id });
      else supReturn(s, b.xy, g.from, snap(g.units), s.t);
    }
    b.sup = [];
  }
  G.supEvict = supEvict;
  G.awayUnits = (s, baseId) => {
    const o = {}, add = units => { for (const u in units) { const n = Math.floor(units[u] || 0); if (n > 0) o[u] = (o[u] || 0) + n; } };
    for (const m of s.moves) if (m.home === baseId && m.kind !== 'raid') add(m.units);
    for (const g of G.supAway(s, baseId)) add(g.units);
    for (const g of s.psup || []) if (g.home === baseId) add(g.units);
    return o;
  };
  // seeing a player's troops outside the village takes at least G.SPY_DEF (1.5) times as many spies as wait there (or none waiting)
  G.spyAwayOk = (n, es) => !(es > 0) || n >= G.SPY_DEF * es;
  // a spy contest at a caravan: true when my spies win (ties go to the caravan)
  G.spyCvWin = (n, es, d) => { const k = G.dng(d); return n * k.att > (es || 0) * k.def; };
  G.tradeF = b => G.TRADE_SPD * (1 - G.PERK.cvspd) / (1 + G.scVal(b, 'cvspd'));   // caravan march factor (also shown on the city sheet)
  const kindSpd = (k, b) => (k === 'trade' ? G.tradeF(b) : k === 'atk' ? G.ATK_SPD : 1);
  G.unitPts = units => Object.keys(units).reduce((a, u) => a + D.U[u].pts * Math.floor(units[u] || 0), 0);
  // points come from buildings only: every building has its own value for every level (cumulative table)
  const BPW = { main: 14, farm: 5, lumber: 5, inn: 5, store: 6, treasury: 8, dorm: 5, market: 12, stable: 12, slaughter: 10, barracks: 10, wall: 12, spies: 40, divan: 300 };
  const BPT = {};
  for (const k of D.BORDER) { const a = [0]; let c = 0; for (let l = 1; l <= 40; l++) { c += Math.max(1, Math.round((BPW[k] || 5) * Math.pow(1.12, l - 1))); a.push(c); } BPT[k] = a; }
  G.bPts = (k, l) => (BPT[k] ? BPT[k][Math.max(0, Math.min(40, Math.floor(l || 0)))] : 0);
  G.basePts = b => D.BORDER.reduce((a, k) => a + G.bPts(k, b.b[k]), 0);
  G.points = s => G.myBases(s).reduce((a, b) => a + G.basePts(b), 0);
  G.popUsed = (s, base) => {
    let p = 0;
    const add = units => { for (const u in units) p += D.U[u].pop * Math.floor(units[u] || 0); };
    add(base.units);
    for (const m of s.moves) if (m.home === base.id && m.kind !== 'raid') add(m.units);
    for (const g of G.supAway(s, base.id)) add(g.units);
    for (const g of s.psup || []) if (g.home === base.id) add(g.units);
    for (const k in base.rq) for (const it of base.rq[k]) p += D.U[it.u].pop * (it.n - it.done);
    return p;
  };
  G.unitCount = (s, u) => {
    let n = 0;
    for (const b of G.myBases(s)) n += Math.floor(b.units[u] || 0);
    for (const m of s.moves) if (m.kind !== 'raid') n += m.units[u] || 0;
    return n;
  };
  // ---------- storage: production stops at the storehouse limit; whatever arrives on top (caravans, loot, rewards,
  // refunds) waits in the depot and flows into the storehouse by itself as room appears
  // the Treasury building keeps the overflow; nothing is kept until it is built
  G.tCap = l => (l > 0 ? Math.round(2000 * Math.pow(1.26, l - 1)) : 0);
  G.depCap = b => G.tCap((b.b && b.b.treasury) || 0);
  const depot = b => b.depot || (b.depot = [0, 0, 0]);
  const dgoods = b => b.dgoods || (b.dgoods = {});
  G.depotGoods = b => Object.values(b.dgoods || {}).reduce((a, x) => a + x, 0);
  function addRes(base, arr) {
    const cap = G.cap(base), dc = G.depCap(base);
    for (let i = 0; i < 3; i++) {
      let q = Math.max(0, arr[i] || 0); const a = Math.min(Math.max(0, cap - base.res[i]), q);
      base.res[i] += a; q -= a;
      if (q > 0 && base.owner === 'me') { const d = depot(base); d[i] = Math.min(dc, d[i] + q); }
    }
  }
  // what a caravan or a player's payment brings home is never lost: it all goes in, even over the limit; the Treasury
  // takes the part over the limit as far as it has room (kept safe), the rest stays over the limit (production of it
  // stops, and raids can take it) until it is spent
  function addResFree(base, arr) { for (let i = 0; i < 3; i++) base.res[i] += Math.max(0, arr[i] || 0); flowDepot(base); }
  function addGoods(base, goods) {
    let room = Math.max(0, G.cap(base) - G.goodsTotal(base)), droom = Math.max(0, G.depCap(base) - G.depotGoods(base));
    for (const g of D.GORDER) {
      let q = Math.floor(goods[g] || 0); if (q <= 0) continue;
      const a = Math.min(room, q); if (a > 0) { base.goods[g] = (base.goods[g] || 0) + a; room -= a; q -= a; }
      if (q > 0 && base.owner === 'me' && droom > 0) { const k = Math.min(droom, q), dg = dgoods(base); dg[g] = (dg[g] || 0) + k; droom -= k; }
    }
  }
  function addGoodsFree(base, goods) {
    for (const g of D.GORDER) { const q = Math.floor((goods || {})[g] || 0); if (q > 0) base.goods[g] = (base.goods[g] || 0) + q; }
    flowDepot(base);
  }
  function flowDepot(b) {
    const cap = G.cap(b);
    for (let i = 0; i < 3; i++) {
      if (b.res[i] > cap + 0.5) { const d = depot(b), mv = Math.min(b.res[i] - cap, Math.max(0, G.depCap(b) - d[i])); if (mv > 0) { d[i] += mv; b.res[i] -= mv; } }   // over the limit: into the Treasury as far as it has room
      else if (b.depot && b.depot[i] > 0 && b.res[i] < cap) { const mv = Math.min(b.depot[i], cap - b.res[i]); b.res[i] += mv; b.depot[i] -= mv; if (b.depot[i] < 1e-6) b.depot[i] = 0; }
    }
    let tot = G.goodsTotal(b);
    if (tot > cap) { const dg = dgoods(b); let droom = Math.max(0, G.depCap(b) - G.depotGoods(b)); for (const g of D.GORDER.slice().reverse()) { if (tot <= cap || droom <= 0) break; const n = Math.min(b.goods[g] || 0, Math.ceil(tot - cap), droom); if (n > 0) { droom -= n; b.goods[g] -= n; if (b.goods[g] <= 0) delete b.goods[g]; dg[g] = (dg[g] || 0) + n; tot -= n; } } }
    else if (b.dgoods) for (const g of D.GORDER) { const n = Math.min(b.dgoods[g] || 0, Math.floor(cap - tot)); if (n > 0) { b.goods[g] = (b.goods[g] || 0) + n; b.dgoods[g] -= n; tot += n; if (b.dgoods[g] <= 0) delete b.dgoods[g]; } }
  }
  const clean = units => { for (const u in units) if (!(units[u] > 0)) delete units[u]; return units; };

  // ---------- prices
  // importers pay more than before so a well-loaded caravan is worth the trip (and worth robbing)
  G.IMP_MULT = 2.1;
  const mult = (c, g) => { const C = D.CITIES[c]; return C.mx && C.mx[g] ? (C.mx[g] > 1 ? C.mx[g] * G.IMP_MULT / 1.7 : C.mx[g]) : C.exp.includes(g) ? 0.55 : C.imp.includes(g) ? G.IMP_MULT : 1; };
  const drift = (c, g, t) => 1 + 0.12 * Math.sin(t / 21600 * 2 * Math.PI + (hash(c + g) % 1000) / 1000 * 2 * Math.PI);
  const priceAt = (s, c, g, p) => D.GOODS[g] * mult(c, g) * drift(c, g, s.t) * Math.exp(-p / 4000);
  G.price = (s, c, g) => priceAt(s, c, g, s.press[c][g]);
  // a load sells and buys at the price in the table for every unit, whatever its size (a caravan keeps the prices shown when
  // it left); afterwards the city's price moves (s.press: down after a sale, up after a purchase) and comes back within about
  // half an hour
  G.sellValue = (s, c, g, q) => (q > 0 ? priceAt(s, c, g, s.press[c][g]) * q : 0);
  G.trend = (c, g) => mult(c, g);

  // ---------- city reputation: trading with a city earns standing, standing gives better prices
  G.REP_STEPS = [0, 10, 30, 70, 150];
  G.repLvl = (s, c) => { const r = (s.rep && s.rep[c]) || 0; let l = 0; for (let i = 1; i < G.REP_STEPS.length; i++) if (r >= G.REP_STEPS[i]) l = i; return l; };
  G.repSell = (s, c) => 1 + 0.03 * G.repLvl(s, c);
  G.repBuy = (s, c) => 1 - 0.03 * G.repLvl(s, c);
  const addRep = (s, c, n) => { s.rep = s.rep || {}; s.rep[c] = (s.rep[c] || 0) + n; };

  // ---------- buying provisions / materials in cities (gold per unit, by region)
  const RMULT = { north: [1.3, 0.6], woods: [1.1, 0.5], steppe: [0.55, 1.2], silk: [0.9, 1], middle: [0.7, 0.8], marble: [1, 0.7], sands: [1.4, 1.3], saltroad: [1.2, 1.1], spice: [0.65, 1.1] };
  const rpressOf = (s, c) => { s.rpress = s.rpress || {}; return (s.rpress[c] = s.rpress[c] || [0, 0]); };
  const rprAt = (s, c, i, p) => (RMULT[D.CITIES[c].r] || [1, 1])[i] * drift(c, 'res' + i, s.t) * Math.exp(-p / 4000);
  G.rprice = (s, c, i) => rprAt(s, c, i, rpressOf(s, c)[i]) * G.repBuy(s, c);
  G.isRes = k => k === 'r0' || k === 'r1';
  G.buyPrice = (s, c, k) => (G.isRes(k) ? G.rprice(s, c, +k[1]) : G.price(s, c, k) * G.repBuy(s, c));

  // ---------- city orders: a city asks for a good and pays well for it
  G.ORDER_MAX = 3;
  function newOrder(s) {
    const b = G.myBases(s)[0]; if (!b) return null;
    const taken = new Set((s.orders || []).map(o => o.c));
    const near = D.CORDER.filter(c => !taken.has(c)).map(c => ({ c, L: G.pathToCity(b, c).L })).sort((x, y) => x.L - y.L).slice(0, 8);
    if (!near.length) return null;
    const c = pick(s, near).c, C = D.CITIES[c];
    const used = new Set((s.orders || []).map(o => o.g));
    let pool = (C.imp && C.imp.length ? C.imp : D.GORDER.filter(g => !C.exp.includes(g))).filter(g => !used.has(g));
    if (!pool.length) pool = D.GORDER.filter(g => !C.exp.includes(g) && !used.has(g));
    if (!pool.length) return null;
    const g = pick(s, pool);
    const carry = Math.max(250, G.cargoCap(b.units));
    const q = Math.max(40, Math.min(400, Math.round(carry * (0.35 + rnd(s) * 0.35) / 10) * 10));
    const value = q * D.GOODS[g] * 1.7 * 1.5;
    return { id: s.nid++, c, g, q, gold: Math.round(value * 0.6), res: [Math.round(value * 0.25), Math.round(value * 0.25), 0], rep: 3, exp: s.t + 86400 };
  }
  G.orders = s => {
    s.orders = (s.orders || []).filter(o => o.exp > s.t);
    if (s.nextOrder == null) s.nextOrder = s.t;
    while (s.orders.length < G.ORDER_MAX && s.t >= s.nextOrder) { const o = newOrder(s); if (!o) break; s.orders.push(o); s.nextOrder = s.orders.length < G.ORDER_MAX ? s.nextOrder : s.t; if (s.orders.length >= G.ORDER_MAX) break; }
    return s.orders;
  };
  G.orderFor = (s, c) => (s.orders || []).find(o => o.c === c && o.exp > s.t) || null;
  // ---------- big orders: one city wants a lot of one good within two days; every delivery pays well and finishing pays a big bonus
  G.BIG_DUR = 48 * 3600; G.BIG_GAP = 8 * 3600;
  function newBig(s) {
    const b = G.myBases(s)[0]; if (!b) return null;
    const near = D.CORDER.map(c => ({ c, L: G.pathToCity(b, c).L })).sort((x, y) => x.L - y.L).slice(2, 10);
    if (!near.length) return null;
    const c = pick(s, near).c, C = D.CITIES[c];
    const pool = D.GORDER.filter(g => !C.exp.includes(g));
    const g = pick(s, pool.length ? pool : D.GORDER);
    const carry = Math.max(500, G.cargoCap(b.units));
    const q = Math.max(300, Math.min(20000, Math.round(carry * (2.5 + rnd(s) * 2) / 50) * 50));
    const v = q * D.GOODS[g];
    return { id: s.nid++, c, g, q, got: 0, per: +(D.GOODS[g] * 1.6).toFixed(2), gold: Math.round(v * 1.2), res: [Math.round(v * 0.5), Math.round(v * 0.5), 0], rep: 10, t0: s.t, exp: s.t + G.BIG_DUR };
  }
  G.bigOrders = s => {
    s.big = (s.big || []).filter(o => o.exp > s.t && o.got < o.q);
    const b = G.myBases(s)[0];
    if (s.nextBig == null) s.nextBig = s.t + 2 * 3600;
    if (!s.big.length && b && (b.b.market || 0) >= 3 && s.t >= s.nextBig) { const o = newBig(s); if (o) { s.big.push(o); s.nextBig = o.exp + G.BIG_GAP; } }
    return s.big;
  };
  G.bigFor = (s, c) => (s.big || []).find(o => o.c === c && o.exp > s.t && o.got < o.q) || null;
  G.orderBonus = (s, c) => 1 + 0.1 * G.repLvl(s, c);
  G.deals = s => D.GORDER.map(g => {
    let lo = null, hi = null;
    for (const c of D.CORDER) { const p = G.price(s, c, g); if (!lo || p < lo.p) lo = { c, p }; if (!hi || p > hi.p) hi = { c, p }; }
    return { g, buy: lo, sell: hi, gain: hi.p - lo.p };
  }).sort((a, b) => b.gain - a.gain);

  // ---------- reports
  function report(s, r) {
    r.id = s.nid++; r.t = s.t; r.read = false;
    s.reports.unshift(r);
    if (s.reports.length > 15) s.reports.length = 15;
  }
  G.report = report;


  // ---------- time
  function accrue(s, t) {
    if ((s.prem || 0) > s.t && s.prem < t) accrue(s, s.prem);   // Premium ran out inside this stretch: the part before the end has the bonus
    const dt = t - s.t; G.PREM = (s.prem || 0) > s.t ? G.PREM_PROD : 0; if (dt <= 0) return;
    for (const b of s.bases) {
      if (b.owner === 'me') flowDepot(b);
      const p = G.prod(b), cap = G.cap(b);
      for (let i = 0; i < 3; i++) if (b.res[i] < cap) b.res[i] = Math.min(cap, b.res[i] + p[i] * dt);
      if ((b.owner === 'ai' || b.fort) && b.gmax) {
        for (const u in b.gmax) { const mx = b.gmax[u], n = b.units[u] || 0; if (n < mx) b.units[u] = Math.min(mx, n + mx / 1800 * dt); }
      }
      b.loy = Math.min(100, b.loy + dt / 360);
    }
    const k = Math.exp(-dt / 1800);
    for (const c in s.press) for (const g in s.press[c]) s.press[c][g] *= k;
    if (s.rpress) for (const c in s.rpress) { s.rpress[c][0] *= k; s.rpress[c][1] *= k; }
    for (const c of s.cvs) c.loy = Math.min(100, c.loy + dt / 180);
    s.t = t;
  }

  function moveNext(m) {
    const end = m.phase === 'out' ? m.t1 : m.phase === 'back' ? m.t2 : null;
    if (end == null) return null;
    let t = end;
    for (const a of m.amb) if (!a.done && a.t < t) t = a.t;
    return t;
  }
  function nextEv(s) {
    let best = null;
    const consider = (t, f) => { if (best === null || t < best.t) best = { t, f }; };
    for (const b of s.bases) {
      if (b.bq.length) consider(b.bq[0].end, () => finishBuild(s, b));
      for (const k in b.rq) { const q = b.rq[k]; if (q.length) { const it = q[0]; consider(it.start + it.per * (it.done + 1), () => finishUnit(s, b, k)); } }
    }
    for (const m of s.moves) { if (G.hooks.hold && G.hooks.hold(m, s)) continue; const t = moveNext(m); if (t != null) consider(t, () => moveEvent(s, m)); }
    for (const c of s.cvs) consider(c.t1, () => cvArrive(s, c));
    consider(s.nextSpawn, () => spawnTick(s));
    consider(s.nextRaid, () => raidTick(s));
    return best;
  }
  G.advance = function (s, now) {
    let n = 0;
    for (const b of s.bases) { if (b.rq && !b.rq.lumber) b.rq.lumber = []; if (b.rq && !b.rq.market) b.rq.market = []; if (b.rq && !b.rq.slaughter) b.rq.slaughter = []; if (b.b && b.b.treasury == null) b.b.treasury = 0; if (b.b && b.b.slaughter == null) b.b.slaughter = 0; }
    // a village I took from the bandits is an ordinary village of mine (older conquests kept the bandit mark)
    if (!s.bandit) for (const b of s.bases) if (b.owner === 'me' && (b.bd || b.fort)) { delete b.bd; delete b.fort; }
    if (!G.BANDIT_RAIDS && s.moves.some(m => m.kind === 'raid')) s.moves = s.moves.filter(m => m.kind !== 'raid');
    if (!G.AMBUSH) for (const m of s.moves) if (m.amb && m.amb.length) m.amb = [];
    if (s.qv !== 3) G.questMigrate(s);
    G.inv(s);
    if (s.reports && s.reports.length > 15) s.reports.length = 15;
    for (const b of s.bases) if (b.sup && b.sup.length) {
      if (b.owner !== 'me') { b.sup = []; continue; }
      for (const g of b.sup.slice()) { if (g.uid) continue; const hb = G.base(s, g.from); if (!hb || hb.owner !== 'me' || hb === b) { for (const u in g.units) b.units[u] = (b.units[u] || 0) + Math.floor(g.units[u] || 0); b.sup.splice(b.sup.indexOf(g), 1); } }
    }
    for (const c of s.cvs) if (c.dng == null && !c.remote) { const p = c.a && c.b ? cityPath(c.a, c.b) : null; c.dng = p ? G.segsDng(p.segs) : 1; if (G.dng(c.dng).open) c.rev = Math.max(c.rev || 0, c.t1); }
    for (let guard = 0; guard < 60000; guard++) {
      const ev = nextEv(s);
      if (!ev || ev.t > now) break;
      accrue(s, ev.t); ev.f(); n++;
    }
    accrue(s, now);
    return n;
  };

  const bump = (s, k, n) => { s.stats[k] = (s.stats[k] || 0) + n; };
  function finishBuild(s, b) {
    const q = b.bq.shift();
    if (b.owner === 'me') bump(s, 'builds', 1);
    b.b[q.k] = Math.max(b.b[q.k], q.l);
  }
  function finishUnit(s, b, k) {
    const q = b.rq[k], it = q[0];
    if (k === 'slaughter') {   // one animal done: its meat goes to the store, its room in the Dormitory opens
      const g = (G.KILL[it.u] || { meat: 0 }).meat;
      b.goods.meat = (b.goods.meat || 0) + g; it.done++;
      if (it.done >= it.n) q.shift();
      if (b.owner === 'me') { bump(s, 'killed', 1); bump(s, 'meat', g); }
      return;
    }
    if (b.owner === 'me') bump(s, 'trained', 1);
    b.units[it.u] = (b.units[it.u] || 0) + 1; it.done++;
    if (it.done >= it.n) q.shift();
    if (it.u === 'gov' && b.owner === 'me') { const key = G.scRandom(s, ri(s, 1, 3)); G.scAdd(s, key, 1); report(s, { type: 'sc', home: b.id, why: 'gov', sc: key }); }
  }

  // ---------- building & recruiting
  G.canUpgrade = (s, base, k) => {
    const B = D.B[k], l = G.bNext(base, k);
    if (l > B.max) return { ok: false, why: 'max' };
    if (!G.reqOk(base, B.req)) return { ok: false, why: 'req' };
    // several levels of one building may wait in the queue (Storehouse 11 and 12): each starts when the one before ends
    const cost = G.bCost(k, l);
    if (base.bq.length >= G.qMax(s)) return { ok: false, why: 'queue', cost, lvl: l };
    if (cost.some((x, i) => base.res[i] < x)) return { ok: false, why: 'res', cost, lvl: l };
    return { ok: true, cost, lvl: l };
  };
  G.upgrade = (s, baseId, k, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), r = G.canUpgrade(s, base, k);
    if (!r.ok) return r;
    r.cost.forEach((x, i) => base.res[i] -= x);
    const start = base.bq.length ? base.bq[base.bq.length - 1].end : now;
    const dur = G.bTime(k, r.lvl, base);
    base.bq.push({ k, l: r.lvl, start, end: start + dur, cost: r.cost });
    return { ok: true };
  };

  // ---------- Heybe (the player's bag) and sancaks: village banners like the Tribal Wars flags
  //   eight kinds in levels 1-9; three of the same kind and level make one of the next level; one sancak per village,
  //   and a sancak put up stays at least 24 hours. Special sancaks (achievement rewards) have their own effect and do not merge.
  G.SC = ['prod', 'train', 'att', 'def', 'pop', 'carry', 'cvspd', 'gov'];
  G.SCWAR = { att: 1, def: 1 };
  G.SCV = { eco: [0, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12, 0.14, 0.17, 0.20], war: [0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.10] };
  G.SCX = { axraid: { att: 0.15, units: ['axe', 'raider'] } };
  G.SC_MAX = 9; G.SC_LOCK = 86400; G.TELE_GEMS = 300;
  G.CHEST = { ad: { ad: true, lv: [[1, 0.75], [2, 0.25]] }, gem: { gems: 150, lv: [[3, 0.6], [4, 0.3], [5, 0.1]] } };
  G.AD_DAY = 5;   // plain chests a player may open by watching an ad, per day (the day turns at midnight Turkey time)
  G.adDay = now => Math.floor((now + 3 * 3600) / 86400);
  G.adLeft = (s, now) => G.AD_DAY - (s.ads && s.ads.d === G.adDay(now) ? s.ads.n : 0);
  G.scKey = (k, l) => k + '.' + l;
  G.scParse = key => { key = String(key); const i = key.lastIndexOf('.'); return { k: key.slice(0, i), l: +key.slice(i + 1) || 0 }; };
  G.scOk = key => { const p = G.scParse(key); return G.SCX[p.k] ? p.l === 0 : G.SC.includes(p.k) && p.l >= 1 && p.l <= G.SC_MAX; };
  // the bonus a sancak gives (0.05 = 5%)
  G.scPct = (k, l) => (G.SCX[k] ? G.SCX[k].att : G.SCV[G.SCWAR[k] ? 'war' : 'eco'][l] || 0);
  // the bonus of kind k in village b (0 without a matching sancak)
  G.scVal = (b, k) => { const c = b && b.sc; return c && c.k === k && !G.SCX[k] ? G.scPct(k, c.l) : 0; };
  G.scAtk = b => {
    const c = b && b.sc; if (!c) return null;
    if (c.k === 'att') return { all: G.scVal(b, 'att') };
    const x = G.SCX[c.k]; if (x && x.units) { const u = {}; for (const k of x.units) u[k] = x.att; return { all: 0, u }; }
    return null;
  };
  G.inv = s => { if (!s.inv) s.inv = { tele: 1, sc: {} }; if (!s.inv.sc) s.inv.sc = {}; if (!(s.inv.tele >= 0)) s.inv.tele = 0; return s.inv; };
  G.scAdd = (s, key, n) => { if (!G.scOk(key)) return false; const v = G.inv(s).sc; v[key] = (v[key] || 0) + (n || 1); return true; };
  G.scRandom = (s, l) => G.scKey(pick(s, G.SC), l);
  const pickLv = (s, lv) => { const r = rnd(s); let acc = 0; for (const [l, p] of lv) { acc += p; if (r < acc) return l; } return lv[lv.length - 1][0]; };
  G.scPut = (s, baseId, key, now) => {
    G.advance(s, now);
    const b = G.base(s, baseId); if (!b || b.owner !== 'me') return { ok: false, err: 'bad' };
    const v = G.inv(s).sc; if (!G.scOk(key) || !(v[key] > 0)) return { ok: false, err: 'scNone' };
    if (b.sc) { const r = G.scTake(s, baseId, now); if (!r.ok) return r; }
    v[key]--; if (!v[key]) delete v[key];
    const p = G.scParse(key); b.sc = { k: p.k, l: p.l, t: now };
    return { ok: true };
  };
  G.scTake = (s, baseId, now) => {
    G.advance(s, now);
    const b = G.base(s, baseId); if (!b || b.owner !== 'me' || !b.sc) return { ok: false, err: 'bad' };
    if (now - (b.sc.t || 0) < G.SC_LOCK) return { ok: false, err: 'scLock', t: (b.sc.t || 0) + G.SC_LOCK };
    const old = b.sc;
    // a population sancak cannot come down while the village would then be over its population
    if (old.k === 'pop') { const need = G.scPopNeed(s, b); if (need) return { ok: false, err: 'scPop', used: need.used, cap: need.cap }; }
    delete b.sc; G.scAdd(s, G.scKey(old.k, old.l), 1);
    return { ok: true };
  };
  // a population sancak that cannot come down: the village would be over its population without it
  G.scPopNeed = (s, b) => {
    if (!b || !b.sc || b.sc.k !== 'pop') return null;
    const old = b.sc; delete b.sc; const cap = G.popCap(b); b.sc = old;
    const used = G.popUsed(s, b);
    return used > cap ? { used, cap } : null;
  };
  G.scMerge = (s, key, now) => {
    if (now != null) G.advance(s, now);
    const v = G.inv(s).sc, p = G.scParse(key);
    if (!G.SC.includes(p.k) || !(p.l >= 1 && p.l < G.SC_MAX) || !(v[key] >= 3)) return { ok: false, err: 'scMerge' };
    v[key] -= 3; if (!v[key]) delete v[key];
    const nk = G.scKey(p.k, p.l + 1); G.scAdd(s, nk, 1);
    return { ok: true, key: nk };
  };
  // sancak chests from the shop: the plain one for gold, the fine one for gems; the kind is random
  G.buyChest = (s, kind, baseId, now) => {
    G.advance(s, now);
    const c = G.CHEST[kind], b = G.base(s, baseId); if (!c || !b || b.owner !== 'me') return { ok: false, err: 'bad' };
    if (c.gems) { if ((s.gems || 0) < c.gems) return { ok: false, err: 'gems', cost: c.gems }; s.gems -= c.gems; s.stats.gemsSpent = (s.stats.gemsSpent || 0) + c.gems; }
    else if (c.ad) { if (G.adLeft(s, now) <= 0) return { ok: false, err: 'adDay' }; const d = G.adDay(now); s.ads = { d, n: (s.ads && s.ads.d === d ? s.ads.n : 0) + 1 }; }
    else return { ok: false, err: 'bad' };
    const key = G.scRandom(s, pickLv(s, c.lv)); G.scAdd(s, key, 1);
    return { ok: true, key };
  };
  // converting one basic resource into another at the market: 1 to 1 and at once, as much as the storehouse can take
  G.convert = (s, baseId, from, to, n, now) => {
    if (now != null) G.advance(s, now);
    const b = G.base(s, baseId); if (!b || b.owner !== 'me') return { ok: false, err: 'bad' };
    from = +from; to = +to;
    if (from === 3) {   // meat from the slaughterhouse → provisions or gold
      if (to !== 0 && to !== 2) return { ok: false, err: 'bad' };
      const want = Math.floor(+n || 0); if (!(want > 0)) return { ok: false, err: 'convNone' };
      const room = Math.floor((G.cap(b) - b.res[to]) / G.MEAT_CONV), have = Math.floor(b.goods.meat || 0);
      if (room <= 0) return { ok: false, err: 'convFull' };
      const q = Math.min(want, have, room); if (q <= 0) return { ok: false, err: 'convNone' };
      b.goods.meat -= q; if (b.goods.meat <= 0) delete b.goods.meat;
      b.res[to] += q * G.MEAT_CONV;
      return { ok: true, n: q, from, to, got: q * G.MEAT_CONV };
    }
    if (![0, 1, 2].includes(from) || ![0, 1, 2].includes(to)) return { ok: false, err: 'bad' };
    if (from === to) return { ok: false, err: 'convSame' };
    const want = Math.floor(+n || 0); if (!(want > 0)) return { ok: false, err: 'convNone' };
    const room = Math.floor(G.cap(b) - b.res[to]), have = Math.floor(b.res[from]);
    if (room <= 0) return { ok: false, err: 'convFull' };
    const q = Math.min(want, have, room); if (q <= 0) return { ok: false, err: 'convNone' };
    b.res[from] -= q; b.res[to] += q;
    return { ok: true, n: q, from, to };
  };
  G.convMax = (b, from, to) => (from === 3 ? (to === 1 ? 0 : Math.max(0, Math.min(Math.floor(b.goods.meat || 0), Math.floor((G.cap(b) - b.res[to]) / G.MEAT_CONV)))) : from === to ? 0 : Math.max(0, Math.min(Math.floor(b.res[from]), Math.floor(G.cap(b) - b.res[to]))));
  // a teleport for the Heybe (every player gets one free when they start)
  G.buyTele = (s, now) => {
    if (now != null) G.advance(s, now);
    if ((s.gems || 0) < G.TELE_GEMS) return { ok: false, err: 'gems', cost: G.TELE_GEMS };
    s.gems -= G.TELE_GEMS; s.stats.gemsSpent = (s.stats.gemsSpent || 0) + G.TELE_GEMS;
    G.inv(s).tele++;
    return { ok: true };
  };
  // a sancak found after a battle: the more enemy population killed, the likelier (at most 1 in 4)
  function scDrop(s, killed) {
    let pop = 0; for (const u in killed || {}) if (D.U[u]) pop += Math.floor(killed[u] || 0) * D.U[u].pop;
    if (!(pop > 0) || rnd(s) >= Math.min(0.25, pop / 2000)) return null;
    const key = G.scRandom(s, rnd(s) < 0.15 ? 2 : 1); G.scAdd(s, key, 1); return key;
  }
  G.scDrop = scDrop;

  // ---------- premium (bought with gems): longer build queue, Tribal Wars style
  G.QBASE = 2; G.QPREM = 10;
  G.PREM_PLANS = [{ d: 7, g: 200 }, { d: 30, g: 600 }];
  G.isPrem = s => (s.prem || 0) > s.t;
  G.qMax = s => (s && G.isPrem(s) ? G.QPREM : G.QBASE);
  G.buyPrem = (s, days, now) => {
    if (now != null) G.advance(s, now);
    const p = G.PREM_PLANS.find(x => x.d === days); if (!p) return { ok: false, err: 'x' };
    if ((s.gems || 0) < p.g) return { ok: false, err: 'gems', cost: p.g };
    s.gems -= p.g; s.stats.gemsSpent = (s.stats.gemsSpent || 0) + p.g;
    s.prem = Math.max(s.prem || 0, s.t) + days * 86400;
    return { ok: true };
  };
  // ---------- Sarraf (gem exchange, Tribal Wars premium exchange style): sell resources for gems, buy resources with gems
  //   every player has an own pool per resource. Price follows x·y = const (x resources, y gems); selling pushes the price
  //   of that resource down, buying pushes it up, and the pool drifts back to its rest point (TAU). The rest price is tied
  //   to the player's own hourly production, so the exchange stays meaningful from the first village to the last.
  //   All three resources share one rest price (from the average production), and the Sarraf keeps 5% when you sell and 8%
  //   when you buy: resources sold for gems and the gems spent on another resource bring back about 80%, so the house always wins.
  G.EX = { PER_HOUR: 4, Y0: 60, TAU: 12 * 3600, FEE: 0.05, FEE_B: 0.08, MIN_Y: 0.02 };
  G.exProd = s => Math.max(480, G.myBases(s).reduce((a, b) => { const p = G.prod(b); return a + (p[0] + p[1] + p[2]) / 3 * 3600; }, 0));
  G.exX0 = s => G.exProd(s) / G.EX.PER_HOUR * G.EX.Y0;
  G.exState = (s, now) => {
    const e = s.ex || (s.ex = { x: [1, 1, 1], y: [1, 1, 1], t: now });
    const dt = Math.max(0, now - (e.t || now)), k = Math.exp(-dt / G.EX.TAU);
    for (let i = 0; i < 3; i++) { e.x[i] = 1 + (e.x[i] - 1) * k; e.y[i] = 1 + (e.y[i] - 1) * k; }
    e.t = now;
    return e;
  };
  // how many resources a whole number of gems is worth right now; sell = resources you give, buy = resources you get
  G.exQuote = (s, i, mode, gems, now) => {
    const e = G.exState(s, now), X0 = G.exX0(s, i), Y0 = G.EX.Y0, F = G.EX.FEE;
    gems = Math.floor(gems || 0);
    if (!(gems >= 1)) return { ok: false, err: 'exNum' };
    const x = e.x[i], y = e.y[i], kk = x * y;
    if (mode === 'sell') {
      const dy = gems / (1 - F) / Y0;
      if (y - dy < G.EX.MIN_Y) return { ok: false, err: 'exDry' };
      return { ok: true, res: Math.ceil((kk / (y - dy) - x) * X0), gems, dy };
    }
    const dy = gems * (1 - G.EX.FEE_B) / Y0;
    return { ok: true, res: Math.floor((x - kk / (y + dy)) * X0), gems, dy };
  };
  // the price of one gem right now (resources given when selling / got when buying)
  G.exRate = (s, i, now) => { const a = G.exQuote(s, i, 'sell', 1, now), b = G.exQuote(s, i, 'buy', 1, now); return { sell: a.ok ? a.res : null, buy: b.ok ? b.res : 0 }; };
  // the most gems one trade can be worth: limited by resources at hand (sell) or gems and free storage (buy)
  G.exMax = (s, baseId, i, mode, now) => {
    const base = G.base(s, baseId);
    let lo = 0, hi = mode === 'sell' ? 100000 : Math.floor(s.gems || 0);
    const fits = g => { const q = G.exQuote(s, i, mode, g, now); if (!q.ok) return false; return mode === 'sell' ? q.res <= Math.floor(base.res[i]) : q.res <= Math.max(0, G.cap(base) - base.res[i]); };
    while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (fits(mid)) lo = mid; else hi = mid - 1; }
    return lo;
  };
  // a resource amount typed by the player as whole gems: selling → most gems that cost at most q; buying → fewest gems that give at least q
  G.exGemsFor = (s, i, mode, q, now) => {
    q = Math.floor(q || 0); if (!(q >= 1)) return 0;
    const res = g => { const r = G.exQuote(s, i, mode, g, now); return r.ok ? r.res : Infinity; };
    if (mode === 'sell') { let lo = 0, hi = 100000; while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (res(mid) <= q) lo = mid; else hi = mid - 1; } return lo; }
    let lo = 1, hi = 1; while (res(hi) < q && hi < 1e7) hi *= 2;
    while (lo < hi) { const mid = Math.floor((lo + hi) / 2); if (res(mid) >= q) hi = mid; else lo = mid + 1; }
    return lo;
  };
  G.exTrade = (s, baseId, i, mode, gems, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId);
    if (!base || base.owner !== 'me' || !(i >= 0 && i < 3)) return { ok: false, err: 'x' };
    const q = G.exQuote(s, i, mode, gems, now);
    if (!q.ok) return q;
    const e = s.ex, X0 = G.exX0(s, i), kk = e.x[i] * e.y[i];
    if (mode === 'sell') {
      if (!G.W.gemSell) return { ok: false, err: 'w2noSell' };   // Kervan Dünyası 2: resources are not sold for gems (gems are shared with world 1)
      if (q.res > Math.floor(base.res[i])) return { ok: false, err: 'exRes', res: q.res };
      base.res[i] -= q.res; e.y[i] -= q.dy; e.x[i] = kk / e.y[i];
      s.gems = (s.gems || 0) + q.gems;
      s.stats.exSold = (s.stats.exSold || 0) + q.gems;
    } else {
      if ((s.gems || 0) < q.gems) return { ok: false, err: 'gems', cost: q.gems };
      if (q.res > Math.max(0, G.cap(base) - base.res[i])) return { ok: false, err: 'exSpace' };
      if (q.res < 1) return { ok: false, err: 'exNum' };
      s.gems -= q.gems; s.stats.gemsSpent = (s.stats.gemsSpent || 0) + q.gems;
      base.res[i] += q.res; e.y[i] += q.dy; e.x[i] = kk / e.y[i];
    }
    return { ok: true, res: q.res, gems: q.gems, mode, i };
  };

  // ---------- gems: speed up the running construction
  G.START_GEMS = 150;
  G.FREE_FINISH = 180;      // under 3 minutes: finish for free
  G.INSTANT_LIMIT = 600;    // under 10 minutes: finish instantly for gems
  G.speedInfo = (base, now) => {
    const q = base.bq[0]; if (!q) return null;
    const rem = Math.max(0, q.end - now);
    const free = rem <= G.FREE_FINISH;
    return {
      rem, free,
      half: free ? null : Math.max(5, Math.round(rem / 60 * 0.42)),
      finish: free ? 0 : rem <= G.INSTANT_LIMIT ? Math.max(2, Math.ceil(rem / 60)) : null
    };
  };
  G.speedBuild = (s, baseId, mode, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), info = G.speedInfo(base, now);
    if (!info) return { ok: false, err: 'x' };
    let cost, delta;
    if (mode === 'half') { if (info.half == null) return { ok: false, err: 'x' }; cost = info.half; delta = info.rem / 2; }
    else { if (info.finish == null) return { ok: false, err: 'notYet' }; cost = info.finish; delta = info.rem; }
    if ((s.gems || 0) < cost) return { ok: false, err: 'gems', cost };
    s.gems -= cost; s.stats.gemsSpent = (s.stats.gemsSpent || 0) + cost;
    for (let i = 0; i < base.bq.length; i++) { const q = base.bq[i]; if (i > 0) q.start -= delta; q.end -= delta; }
    G.advance(s, now);
    return { ok: true, cost };
  };
  G.cancelBuild = (s, baseId, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), q = base.bq.pop();
    if (!q) return { ok: false };
    const f = now < q.start ? 1 : 0.75;
    addRes(base, q.cost.map(x => x * f));
    return { ok: true };
  };
  G.uAvail = (base, u) => G.reqOk(base, D.U[u].req);
  // Governors get dearer the more you have (like the noble coins): every Governor alive, in training,
  // or already spent on a conquered village adds half the base price to the next one
  G.GOV_STEP = 0.5;
  G.govCount = s => {
    let k = Math.max(0, G.myBases(s).length - 1);
    for (const b of G.myBases(s)) { k += Math.floor(b.units.gov || 0); for (const q of Object.values(b.rq || {})) for (const it of q) if (it.u === 'gov') k += it.n - it.done; for (const g of b.sup || []) if (!g.uid) k += Math.floor(g.units.gov || 0); }
    for (const m of s.moves) k += Math.floor((m.units && m.units.gov) || 0);
    return k;
  };
  // price of the next n units of u (Governors climb one by one)
  G.costN = (s, u, n, base) => {
    const U = D.U[u]; n = Math.max(0, Math.floor(n));
    if (u !== 'gov') return U.cost.map(c => c * n);
    const k = G.govCount(s); let f = 0; for (let i = 0; i < n; i++) f += 1 + G.GOV_STEP * (k + i);
    f *= 1 - G.scVal(base, 'gov');
    return U.cost.map(c => Math.round(c * f));
  };
  G.maxRecruit = (s, base, u) => {
    const U = D.U[u]; let n = Infinity;
    if (u === 'gov') { n = 0; while (n < 50 && G.costN(s, u, n + 1, base).every((c, i) => c <= base.res[i])) n++; }
    else U.cost.forEach((c, i) => { if (c > 0) n = Math.min(n, Math.floor(base.res[i] / c)); });
    n = Math.min(n, Math.floor((G.popCap(base) - G.popUsed(s, base)) / U.pop));
    return Math.max(0, isFinite(n) ? n : 0);
  };
  G.recruit = (s, baseId, u, n, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), U = D.U[u];
    n = Math.floor(n);
    if (!G.uAvail(base, u)) return { ok: false, why: 'req' };
    if (!(n >= 1)) return { ok: false, why: 'num' };
    if (n > G.maxRecruit(s, base, u)) {
      const popFree = Math.floor((G.popCap(base) - G.popUsed(s, base)) / U.pop);
      return { ok: false, why: n > popFree ? 'pop' : 'res' };
    }
    const paid = G.costN(s, u, n, base);
    paid.forEach((c, i) => base.res[i] -= c);
    const q = base.rq[U.bld], last = q[q.length - 1];
    const start = last ? last.start + last.per * last.n : now;
    q.push({ u, n, done: 0, per: G.uTime(u, base), start, paid });
    return { ok: true };
  };
  G.cancelRecruit = (s, baseId, k, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), q = base.rq[k];
    if (!q || !q.length) return { ok: false };
    const it = q[q.length - 1];
    const back = left => (it.paid ? it.paid.map(c => Math.floor(c * left / it.n)) : D.U[it.u].cost.map(c => c * left));
    const left = q.length === 1 ? it.n - it.done : it.n;
    addRes(base, back(left)); q.pop();
    if (it.kill) base.units[it.u] = (base.units[it.u] || 0) + left;
    return { ok: true };
  };

  // ---------- the slaughterhouse (Kesimhane): mules and camels become meat, a trade good. Each animal costs materials and
  // takes its time (10% faster each level); it leaves the village's animals at once and its room in the Dormitory opens
  // when it is done. Meat sells in the cities like silk or salt, or turns into provisions or gold (Convert resources)
  G.KILL = { mule: { t: 60, m: 8, meat: 15 }, camel: { t: 120, m: 15, meat: 40 } };
  G.MEAT_CONV = 2;   // 1 meat = 2 provisions or 2 gold
  G.killTime = (u, base) => Math.max(2, Math.round(G.KILL[u].t * Math.pow(0.9, Math.max(0, (base.b.slaughter || 1) - 1))));
  G.killMax = (base, u) => (!G.KILL[u] || !(base.b.slaughter > 0) ? 0 : Math.max(0, Math.min(Math.floor(base.units[u] || 0), Math.floor(base.res[1] / G.KILL[u].m))));
  G.slaughter = (s, baseId, u, n, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId);
    if (!base || base.owner !== 'me' || !G.KILL[u]) return { ok: false, why: 'bad' };
    if (!(base.b.slaughter > 0)) return { ok: false, why: 'req' };
    n = Math.floor(n);
    if (!(n >= 1)) return { ok: false, why: 'num' };
    if (n > Math.floor(base.units[u] || 0)) return { ok: false, why: 'killUnits' };
    const m = G.KILL[u].m * n;
    if (base.res[1] < m) return { ok: false, why: 'res' };
    base.res[1] -= m; base.units[u] -= n; if (!(base.units[u] > 0)) delete base.units[u];
    const q = base.rq.slaughter || (base.rq.slaughter = []), last = q[q.length - 1];
    const start = last ? last.start + last.per * last.n : now;
    q.push({ u, n, done: 0, per: G.killTime(u, base), start, paid: [0, m, 0], kill: 1 });
    return { ok: true };
  };
  // ---------- movements
  // spooked caravans: sl = [from, until, f] — between from and until the caravan moves f times slower
  G.SPY_SLOW = 2;
  const warp = (sl, t) => !sl || t <= sl[0] ? t : t <= sl[1] ? sl[0] + (t - sl[0]) / sl[2] : t - (sl[1] - sl[0]) * (1 - 1 / sl[2]);
  const unwarp = (sl, p) => { if (!sl || p <= sl[0]) return p; const pe = sl[0] + (sl[1] - sl[0]) / sl[2]; return p <= pe ? sl[0] + (p - sl[0]) * sl[2] : p + (sl[1] - sl[0]) * (1 - 1 / sl[2]); };
  G.warp = warp; G.unwarp = unwarp;
  G.slowLost = sl => sl ? (sl[1] - sl[0]) * (1 - 1 / sl[2]) : 0;
  G.movePos = (m, t) => pointAt(m.pts, (warp(m.sl, t) - warp(m.sl, m.legT0)) / m.spd);
  G.cvPos = (c, t) => pointAt(c.pts, (warp(c.sl, t) - warp(c.sl, c.t0)) / c.spd);
  G.cv = (s, id) => s.cvs.find(c => c.id === id);
  // a caravan on the map gets spooked: the rest of its current leg (to the city, or home) takes f times as long; once per leg
  G.slowCv = (c, ts, f) => {
    if (!c || c.sl || c.ccv || !(f > 1)) return false;
    let end = c.t1;
    if (c.remote && !c.back) { const city = c.t0 + (c.L / 2) * c.spd; if (city > ts) end = city; }
    if (!(end > ts)) return false;
    c.sl = [ts, ts + (end - ts) * f, f];
    c.t1 += G.slowLost(c.sl);
    return true;
  };
  G.isSlow = (c, t) => !!(c && c.sl && t < c.sl[1]);
  G.intercept = (from, spd, cv, now) => {
    for (let t = now + 1; t <= cv.t1; t += 2) {
      const p = G.cvPos(cv, t);
      if (dist(from, p) * spd <= t - now) return { t, p };
    }
    return null;
  };
  // bandit ambushes on the roads are off: in the online game only players threaten caravans
  G.AMBUSH = false;
  function rollAmbush(s, segs, spd, t0) {
    const ev = [];
    if (!G.AMBUSH) return ev;
    if (t0 - s.start < 600) return ev;
    for (const g of segs) {
      if (g.d <= 0) continue;
      if (rnd(s) < g.d * 0.11) ev.push({ t: t0 + (g.a + (g.b - g.a) * (0.2 + 0.6 * rnd(s))) * spd, d: g.d, done: false });
    }
    return ev;
  }
  function checkUnits(base, units) {
    let any = false;
    for (const u in units) {
      const n = units[u]; if (!n) continue;
      if (!(n > 0) || n !== Math.floor(n) || n > Math.floor(base.units[u] || 0)) return 'units';
      any = true;
    }
    return any ? null : 'none';
  }
  const takeUnits = (base, units) => { for (const u in units) base.units[u] = (base.units[u] || 0) - units[u]; };
  const growth = s => Math.min(3, 1 + (s.t - s.start) / 3600 * 0.15);
  function bandits(s, A) {
    const raider = Math.floor(A * 0.45 / 120);
    return clean({ raider, axe: Math.max(1, Math.round((A - raider * 120) / 40)) });
  }

  // trade
  G.planTrade = (s, baseId, c, units, cargo, gold) => {
    const base = G.base(s, baseId);
    units = clean(Object.assign({}, units)); cargo = clean(Object.assign({}, cargo)); gold = Math.max(0, Math.floor(gold || 0));
    const out = { ok: false, cap: G.cargoCap(units), used: Object.values(cargo).reduce((a, x) => a + x, 0) };
    const e = checkUnits(base, units);
    if (e) return Object.assign(out, { err: e === 'none' ? 'noUnits' : 'units' });
    if (!Object.keys(units).some(u => D.U[u].pack)) return Object.assign(out, { err: 'noPack' });
    for (const g in cargo) if (cargo[g] > (base.goods[g] || 0)) return Object.assign(out, { err: 'goods' });
    if (out.used > out.cap) return Object.assign(out, { err: 'cap' });
    if (gold > base.res[2]) return Object.assign(out, { err: 'gold' });
    if (G.activeTrades(s, base) >= G.tradeSlots(base)) return Object.assign(out, { err: 'slots' });
    const path = G.pathToCity(base, c), spd = G.speed(units) * G.tradeF(base);
    const danger = G.segsDng(path.segs);
    let est = 0; for (const g in cargo) est += G.sellValue(s, c, g, cargo[g]);
    est *= G.dng(danger).sell;
    return Object.assign(out, { ok: true, path, spd, oneWay: path.L * spd, danger, est, units, cargo, gold });
  };
  // a caravan's shopping list: { key: amount } in the order the player filled it (a lone key from older saves = as much as fits)
  G.buyList = buy => {
    if (!buy) return [];
    if (typeof buy === 'string') return [[buy, Infinity]];
    return Object.keys(buy).map(k => [k, Math.floor(+buy[k] || 0)]).filter(([k, q]) => q > 0 && (G.isRes(k) || D.GOODS[k]));
  };
  G.sendTrade = (s, baseId, c, units, cargo, gold, buy, now) => {
    if (!G.W.trade) return { ok: false, err: 'noTrade' };   // no caravan trade in this world
    G.advance(s, now);
    const p = G.planTrade(s, baseId, c, units, cargo, gold);
    if (!p.ok) return p;
    const base = G.base(s, baseId);
    takeUnits(base, p.units);
    for (const g in p.cargo) { base.goods[g] -= p.cargo[g]; if (base.goods[g] <= 0) delete base.goods[g]; }
    base.res[2] -= p.gold;
    s.moves.push({ id: s.nid++, kind: 'trade', home: baseId, tgt: { t: 'city', id: c }, units: p.units, cargo: p.cargo, gold: p.gold, buy: typeof buy === 'string' ? buy : (G.buyList(buy).length ? Object.fromEntries(G.buyList(buy)) : null),
      path: p.path.pts, segs: p.path.segs, L: p.path.L, pts: p.path.pts, spd: p.spd, legT0: now, t0: now, t1: now + p.oneWay, t2: null, phase: 'out', amb: rollAmbush(s, p.path.segs, p.spd, now), dng: p.danger,
      sp: Object.fromEntries(Object.keys(p.cargo).map(g => [g, G.price(s, c, g)])),   // the load sells at the prices shown when it left
      bp: Object.fromEntries(G.buyList(buy).map(([k]) => [k, G.buyPrice(s, c, k)])) });   // and buys at them
    s.stats.trades++;
    const mv = s.moves[s.moves.length - 1];
    led(s, mv, { t0: now, home: baseId, city: c, dng: mvDng(mv), out: Object.assign({}, p.cargo), gold0: p.gold, units: snap(p.units), st: 'road' });
    return { ok: true };
  };
  // ---------- caravan ledger: the last 40 trade trips
  function led(s, m, patch) {
    if (!m) return null;
    s.ledger = s.ledger || [];
    let e = s.ledger.find(x => x.id === m.id && x.t0 === (patch.t0 || m.t0));
    if (!e) { if (!patch.t0) return null; e = { id: m.id, hits: [] }; s.ledger.unshift(e); if (s.ledger.length > 40) s.ledger.length = 40; }
    Object.assign(e, patch);
    return e;
  }
  G.ledger = s => s.ledger || [];

  const hitErr = o => (o && o.uid && G.hooks.canHit ? G.hooks.canHit(o.uid) : null);
  // a caravan of another (real) player: attacking it ends the attacker's new-player shield (clan convoys and bandit caravans do not)
  const plCv = cv => !!(cv && cv.remote && cv.uid && !cv.ccv);
  G.plCv = plCv;
  function march(s, m, o) {
    if (!o || !o.uid) return;
    m.pvp = o.uid;
    outbox(s, { type: 'march', mid: m.id, to: o.uid, kind: m.kind, action: m.action || null, tb: o.bid != null ? o.bid : null, tc: o.mid != null ? o.mid : null, from: m.home, t0: m.t0, t1: m.t1 });
  }
  // spy
  G.planSpy = (s, baseId, tgt, n, now) => {
    const base = G.base(s, baseId);
    n = Math.floor(n || 0);
    if (n < 1) return { ok: false, err: 'noUnits' };
    if (n > Math.floor(base.units.spy || 0)) return { ok: false, err: 'units' };
    const spd = D.U.spy.spd * G.W.atk;
    if (tgt.t === 'cv') {
      const cv = G.cv(s, tgt.id); if (!cv) return { ok: false, err: 'gone' };
      const hx = hitErr(cv); if (hx) return { ok: false, err: hx };
      const ic = G.intercept(base.xy, spd, cv, now); if (!ic) return { ok: false, err: 'late' };
      return { ok: true, t1: ic.t, p: ic.p, spd, n };
    }
    const tb = G.base(s, tgt.id);
    if (!tb || tb.owner === 'me') return { ok: false, err: 'gone' };
    const hx = hitErr(tb); if (hx) return { ok: false, err: hx };
    return { ok: true, t1: now + dist(base.xy, tb.xy) * spd, p: tb.xy, spd, n };
  };
  G.sendSpy = (s, baseId, tgt, n, now) => {
    G.advance(s, now);
    const p = G.planSpy(s, baseId, tgt, n, now); if (!p.ok) return p;
    const base = G.base(s, baseId);
    takeUnits(base, { spy: p.n });
    const m = { id: s.nid++, kind: 'spy', home: baseId, tgt, units: { spy: p.n }, pts: [base.xy, p.p], spd: p.spd, legT0: now, t0: now, t1: p.t1, t2: null, phase: 'out', amb: [] };
    s.moves.push(m);
    s.stats.spies++;
    march(s, m, tgt.t === 'cv' ? G.cv(s, tgt.id) : G.base(s, tgt.id));   // the target sees the spies coming, like an attack
    // spying on another player's village ends the new-player shield too (caravans and bandits do not)
    if (s.prot && tgt.t === 'base') { const o = G.base(s, tgt.id); if (o && o.uid && !o.bd) s.prot = 0; }   // bandit villages (also those left by players) do not end the shield
    return { ok: true };
  };

  // ---------- scavenging (rally point): idle troops of a village go out around it and bring back resources. Four options, each unlocked
  // once per village with resources and some time; each can run once at a time, all four together. Nobody can attack the troops
  // while they are out, they cannot be called back, and they are not in the village to defend it. Haul = carry x share of the option;
  // time = ((haul^2 x 100)^0.45 + 1800) x world-speed factor (15x world: 15^-0.55)
  G.SCAV = [
    { lf: 0.10, cost: [25, 30, 25], ut: 60 },
    { lf: 0.25, cost: [250, 300, 250], ut: 900 },
    { lf: 0.50, cost: [1000, 1200, 1000], ut: 3600 },
    { lf: 0.75, cost: [10000, 12000, 10000], ut: 4 * 3600 }
  ];
  G.SCAV_U = ['spear', 'sword', 'axe', 'archer', 'raider', 'harcher'];
  G.SCAV_DF = Math.pow(15, -0.55);
  const scv = base => { if (!Array.isArray(base.scv) || base.scv.length !== 4) base.scv = [0, 0, 0, 0]; return base.scv; };
  // 'locked' | 'opening' (end time in t) | 'ready' | 'busy' (the running move in m)
  G.scavState = (s, base, i, now) => {
    const u = (Array.isArray(base.scv) ? base.scv : [])[i] || 0;
    if (!u) return { st: 'locked' };
    if (u > now) return { st: 'opening', t: u };
    const m = s.moves.find(x => x.kind === 'scav' && x.home === base.id && x.opt === i);
    return m ? { st: 'busy', m } : { st: 'ready' };
  };
  G.scavPlan = (base, i, units) => {
    const o = G.SCAV[i]; if (!o) return null;
    let cap = 0; for (const u of G.SCAV_U) cap += Math.max(0, Math.floor(units[u] || 0)) * D.U[u].carry;
    const haul0 = cap * o.lf, f = 1 + G.PERK.loot + G.scVal(base, 'carry');
    const tot = Math.floor(haul0 * f), each = Math.floor(tot / 3), res = [each, each, each];
    for (let k = 0; k < tot - each * 3; k++) res[k]++;   // almost the same of each
    const dur = Math.round((Math.pow(haul0 * haul0 * 100, 0.45) + 1800) * G.SCAV_DF);
    return { cap, haul: tot, res, dur };
  };
  G.scavUnlock = (s, baseId, i, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId), o = G.SCAV[i];
    if (!base || base.owner !== 'me' || !o) return { ok: false, err: 'bad' };
    const a = scv(base);
    if (a[i]) return { ok: false, err: 'scvHave' };
    if (i > 0 && !(a[i - 1] && a[i - 1] <= now)) return { ok: false, err: 'scvPrev' };
    for (let k = 0; k < 3; k++) if (base.res[k] < o.cost[k]) return { ok: false, err: 'res' };
    for (let k = 0; k < 3; k++) base.res[k] -= o.cost[k];
    a[i] = now + o.ut;
    return { ok: true, t: a[i] };
  };
  G.scavStart = (s, baseId, i, units, now) => {
    G.advance(s, now);
    const base = G.base(s, baseId);
    if (!base || base.owner !== 'me' || !G.SCAV[i]) return { ok: false, err: 'bad' };
    const st = G.scavState(s, base, i, now);
    if (st.st === 'locked' || st.st === 'opening') return { ok: false, err: 'scvLocked' };
    if (st.st === 'busy') return { ok: false, err: 'scvBusy' };
    units = clean(Object.assign({}, units));
    if (Object.keys(units).some(u => !G.SCAV_U.includes(u))) return { ok: false, err: 'units' };
    const e = checkUnits(base, units);
    if (e) return { ok: false, err: e === 'none' ? 'noUnits' : 'units' };
    const p = G.scavPlan(base, i, units);
    if (!p || p.haul < 1) return { ok: false, err: 'noUnits' };
    takeUnits(base, units);
    const m = { id: s.nid++, kind: 'scav', opt: i, home: baseId, tgt: { t: 'base', id: baseId }, units, pts: [base.xy.slice(), base.xy.slice()], spd: 0, legT0: now, t0: now, t1: now + p.dur, t2: null, phase: 'out', amb: [], res: p.res };
    s.moves.push(m);
    return { ok: true, t1: m.t1, res: p.res };
  };
  function scavBack(s, m) {
    const base = G.base(s, m.home);
    s.moves.splice(s.moves.indexOf(m), 1);
    if (!base || base.owner !== 'me') return;
    for (const u in m.units) base.units[u] = (base.units[u] || 0) + m.units[u];
    addRes(base, m.res || [0, 0, 0]);
    s.stats.scav = (s.stats.scav || 0) + (m.res || []).reduce((a, x) => a + x, 0);
    report(s, { type: 'scav', home: m.home, opt: m.opt, units: snap(m.units), res: (m.res || [0, 0, 0]).slice() });
  }

  // attack: raid / hijack / conquer
  G.planAttack = (s, baseId, tgt, units, action, now) => {
    const base = G.base(s, baseId);
    units = clean(Object.assign({}, units));
    const e = checkUnits(base, units);
    if (e) return { ok: false, err: e === 'none' ? 'noUnits' : 'units' };
    if (Object.keys(units).some(u => D.U[u].pack || u === 'spy')) return { ok: false, err: 'units' };
    const A = G.attack(units);
    if (A <= 0) return { ok: false, err: 'noAtt' };
    if (action === 'hijack' && !(units.leader > 0)) return { ok: false, err: 'needLeader' };
    if (action === 'conquer' && !(units.gov > 0)) return { ok: false, err: 'needGov' };
    if (tgt.t === 'cv' && (units.ram > 0 || units.cat > 0)) return { ok: false, err: 'siegeCv' };
    if (tgt.t === 'cv') { const cc = G.cv(s, tgt.id); if (cc && cc.ccv && action === 'hijack') return { ok: false, err: 'ccvRaid' }; if (cc && cc.ccv && G.hooks.myClan && G.hooks.myClan() === cc.ccvCid) return { ok: false, err: 'ownClanCv' }; }
    const spd = G.speed(units) * G.ATK_SPD, carry = Math.floor(G.carry(units) * (1 + G.PERK.loot + G.scVal(base, 'carry')));
    if (tgt.t === 'cv') {
      const cv = G.cv(s, tgt.id); if (!cv) return { ok: false, err: 'gone' };
      const hx = hitErr(cv); if (hx) return { ok: false, err: hx };
      // caravans can be raided or hijacked without spying first; a spy only shows what is inside and slows it down
      const ic = G.intercept(base.xy, spd, cv, now); if (!ic) return { ok: false, err: 'late', A, carry, spd };
      return { ok: true, t1: ic.t, p: ic.p, spd, A, carry, units };
    }
    const tb = G.base(s, tgt.id);
    if (!tb || tb.owner === 'me') return { ok: false, err: 'gone' };
    const hx = hitErr(tb); if (hx) return { ok: false, err: hx };
    if (action === 'conquer' && tb.lastBase) return { ok: false, err: 'lastBase' };
    const t1 = now + dist(base.xy, tb.xy) * spd;
    return { ok: true, t1, p: tb.xy, spd, A, carry, units, morale: G.moraleVs(s, tb), night: G.nightF(tb, t1) };
  };
  G.sendAttack = (s, baseId, tgt, units, action, now, catK, lp) => {
    G.advance(s, now);
    const p = G.planAttack(s, baseId, tgt, units, action, now); if (!p.ok) return p;
    const base = G.base(s, baseId);
    takeUnits(base, p.units);
    const m = { id: s.nid++, kind: 'atk', action, home: baseId, tgt, units: p.units, pts: [base.xy, p.p], spd: p.spd, legT0: now, t0: now, t1: p.t1, t2: null, phase: 'out', amb: [], loot: { res: [0, 0, 0], goods: {} } };
    if (p.units.cat > 0 && tgt.t === 'base') m.catK = G.CAT_TARGETS.includes(catK) ? catK : 'main';
    if (tgt.t === 'base' && (lp === 0 || lp === 1 || lp === 2)) m.lp = lp;
    if (tgt.t === 'cv') { const cv0 = G.cv(s, tgt.id); if (cv0 && cv0.remote) m.cvrc = cv0.rc || 0; }
    s.moves.push(m);
    march(s, m, tgt.t === 'cv' ? G.cv(s, tgt.id) : G.base(s, tgt.id));
    // an attack on another player's village or caravan ends the new-player shield; bandit villages and bandit caravans do not
    if (tgt.t === 'base') { const o = G.base(s, tgt.id); if (o && o.uid && !o.bd) { s.prot = 0; bump(s, 'pAtks', 1); } }
    if (tgt.t === 'cv' && plCv(G.cv(s, tgt.id))) s.prot = 0;
    return { ok: true };
  };

  G.GOV_MIN = 20; G.GOV_MAX = 35;
  G.govDrop = r => (G.GOV_MIN + r * (G.GOV_MAX - G.GOV_MIN)) * (1 + G.PERK.conq);

  // attack waves: several attacks on one target that march together (at the pace of the slowest wave)
  // and hit one after another, WAVE_GAP seconds apart (a few milliseconds)
  G.WAVE_GAP = 0.001;
  G.planWaves = (s, baseId, tgt, waves, action, now) => {
    const base = G.base(s, baseId);
    waves = (waves || []).map(w => clean(Object.assign({}, w))).filter(w => Object.keys(w).length);
    if (!waves.length) return { ok: false, err: 'noUnits' };
    const tot = {}; for (const w of waves) for (const u in w) tot[u] = (tot[u] || 0) + w[u];
    const e = checkUnits(base, tot); if (e) return { ok: false, err: e === 'none' ? 'noUnits' : 'units' };
    const key = action === 'conquer' ? 'gov' : action === 'hijack' ? 'leader' : null;
    if (key && !(tot[key] > 0)) return { ok: false, err: key === 'gov' ? 'needGov' : 'needLeader' };
    const plans = [];
    for (let i = 0; i < waves.length; i++) {
      // a wave without a Governor (or caravan leader) is a clearing attack
      const a = key && !(waves[i][key] > 0) ? 'raid' : action;
      const p = G.planAttack(s, baseId, tgt, waves[i], a, now);
      if (!p.ok) return Object.assign({}, p, { wave: i + 1 });
      plans.push(Object.assign(p, { action: a }));
    }
    const spd = Math.max(...plans.map(p => p.spd));
    let t1, pt;
    if (tgt.t === 'cv') { const ic = G.intercept(base.xy, spd, G.cv(s, tgt.id), now); if (!ic) return { ok: false, err: 'late' }; t1 = ic.t; pt = ic.p; }
    else { const tb = G.base(s, tgt.id); t1 = now + dist(base.xy, tb.xy) * spd; pt = tb.xy; }
    const A = plans.reduce((x, p) => x + p.A, 0), carry = plans.reduce((x, p) => x + p.carry, 0);
    return { ok: true, n: waves.length, waves: plans, spd, t1, tLast: t1 + (waves.length - 1) * G.WAVE_GAP, p: pt, A, carry, tot };
  };
  G.sendWaves = (s, baseId, tgt, waves, action, now, catK, lp) => {
    G.advance(s, now);
    const P = G.planWaves(s, baseId, tgt, waves, action, now); if (!P.ok) return P;
    if (P.n === 1) return G.sendAttack(s, baseId, tgt, P.waves[0].units, P.waves[0].action, now, catK, lp);
    const base = G.base(s, baseId), obj = tgt.t === 'cv' ? G.cv(s, tgt.id) : G.base(s, tgt.id), grp = s.nid;
    P.waves.forEach((p, i) => {
      takeUnits(base, p.units);
      const m = { id: s.nid++, kind: 'atk', action: p.action, home: baseId, tgt, units: p.units, pts: [base.xy, P.p], spd: P.spd, legT0: now, t0: now, t1: P.t1 + i * G.WAVE_GAP, t2: null, phase: 'out', amb: [], loot: { res: [0, 0, 0], goods: {} }, wv: [i + 1, P.n, grp] };
      if (p.units.cat > 0 && tgt.t === 'base') m.catK = G.CAT_TARGETS.includes(catK) ? catK : 'main';
      if (tgt.t === 'base' && (lp === 0 || lp === 1 || lp === 2)) m.lp = lp;
      if (tgt.t === 'cv' && obj && obj.remote) m.cvrc = obj.rc || 0;
      s.moves.push(m);
      march(s, m, obj);
    });
    if (tgt.t === 'base' && obj && obj.uid && !obj.bd) { s.prot = 0; bump(s, 'pAtks', P.n); }
    if (tgt.t === 'cv' && plCv(obj)) s.prot = 0;
    return { ok: true, n: P.n };
  };

  // cancel: within CANCEL_S seconds of leaving, a caravan or army turns round and walks back the stretch it covered
  G.CANCEL_S = 120;
  G.canCancel = (m, now) => !!m && m.phase === 'out' && (m.kind === 'trade' || m.kind === 'atk' || m.kind === 'spy') && now - m.t0 <= G.CANCEL_S && now < m.t1;
  G.canRecall = (m, now) => !!m && m.kind === 'trade' && m.phase === 'out' && now < m.t1;
  G.recallTrade = (s, id, now) => {
    G.advance(s, now);
    const m = s.moves.find(x => x.id === id);
    if (!G.canRecall(m, now)) return { ok: false, err: 'noRecall' };
    const dd = (warp(m.sl, now) - warp(m.sl, m.legT0)) / m.spd, cur = G.movePos(m, now);
    const passed = [m.pts[0]]; let cum = 0;
    for (let i = 1; i < m.pts.length; i++) { const L = dist(m.pts[i - 1], m.pts[i]); if (cum + L < dd) { passed.push(m.pts[i]); cum += L; } else break; }
    m.spd = G.speed(m.units) * kindSpd('trade', G.base(s, m.home)) || m.spd;
    m.pts = [cur].concat(passed.reverse());
    m.legT0 = now; m.t2 = now + Math.max(1, dd * m.spd); m.phase = 'back'; m.amb = []; m.recalled = now; delete m.sl;
    led(s, m, { st: 'recalled', tR: now });
    return { ok: true, back: m.t2 - now };
  };
  G.cancelMove = (s, id, now) => {
    G.advance(s, now);
    const m = s.moves.find(x => x.id === id);
    if (!G.canCancel(m, now)) return { ok: false, err: 'noCancel' };
    const dd = (warp(m.sl, now) - warp(m.sl, m.legT0)) / m.spd, el = m.sl ? Math.max(0, dd * m.spd) : Math.max(0, now - m.t0), cur = G.movePos(m, now);
    const passed = [m.pts[0]]; let cum = 0;
    for (let i = 1; i < m.pts.length; i++) { const L = dist(m.pts[i - 1], m.pts[i]); if (cum + L < dd) { passed.push(m.pts[i]); cum += L; } else break; }
    m.pts = [cur].concat(passed.reverse());
    m.legT0 = now; m.t2 = now + el; m.phase = 'back'; m.amb = []; m.cancelled = true; if (m.kind === 'trade') m.recalled = now; delete m.sl;
    if (m.kind === 'trade' && s.stats.trades > 0) s.stats.trades--;
    if (m.kind === 'trade' && s.ledger) s.ledger = s.ledger.filter(x => !(x.id === m.id && x.t0 === m.t0));
    if (m.kind === 'spy' && s.stats.spies > 0) s.stats.spies--;
    if (m.action === 'ship' && m.ship) { m.loot = { res: m.ship.map(x => Math.floor(x || 0)), goods: {} }; m.ship = null; }
    if (m.pvp) { outbox(s, { type: 'unmarch', mid: m.id }); delete m.pvp; }
    return { ok: true, back: el };
  };

  // admin (the game's owner only): an army, spies or support of mine still on the way out is taken back home at once,
  // as if it had never left. Nothing reaches the target; the target's warning of it goes away.
  G.adminCanRecall = m => !!m && m.phase === 'out' && (m.kind === 'atk' || m.kind === 'spy');
  G.adminRecall = (s, id, now) => {
    G.advance(s, now);
    const i = s.moves.findIndex(x => x.id === id), m = s.moves[i];
    if (!G.adminCanRecall(m)) return { ok: false, err: 'adNoMove' };
    const home = G.base(s, m.home); if (!home || home.owner !== 'me') return { ok: false, err: 'adNoMove' };
    for (const u in m.units || {}) { const n = Math.floor(m.units[u] || 0); if (n > 0) home.units[u] = Math.floor(home.units[u] || 0) + n; }
    if (m.action === 'ship' && Array.isArray(m.ship)) for (let r = 0; r < 3; r++) home.res[r] = (home.res[r] || 0) + Math.max(0, Math.floor(m.ship[r] || 0));
    if (m.kind === 'spy' && s.stats.spies > 0) s.stats.spies--;
    if (m.pvp) outbox(s, { type: 'unmarch', mid: m.id });
    s.moves.splice(i, 1);
    return { ok: true, units: snap(m.units) };
  };

  // ---------- siege: rams knock the wall down, catapults a chosen building (levels fall one by one, each costs more machines)
  const SIEGE_MIN = { main: 1, farm: 1, lumber: 1, inn: 1, store: 1, dorm: 1, treasury: 0 };
  G.SIEGE_MIN = SIEGE_MIN;
  function knock(n, lvl, per, min) { let d = 0; n = Math.floor(n || 0); while (lvl - d > (min || 0)) { const c = per(lvl - d); if (n < c) break; n -= c; d++; } return d; }
  const RAM_PER = l => 2 + l, CAT_PER = l => 2 + Math.ceil(l * 0.8);
  G.ramPre = (rams, wall) => knock(Math.floor((rams || 0) / 2), wall, RAM_PER);
  G.ramDrop = (rams, wall) => knock(rams, wall, RAM_PER);
  G.catDrop = (cats, lvl, k) => knock(cats, lvl, CAT_PER, SIEGE_MIN[k] || 0);
  G.CAT_TARGETS = ['main', 'barracks', 'stable', 'lumber', 'market', 'store', 'treasury', 'farm', 'inn', 'dorm', 'spies', 'divan', 'wall'];
  // lower a building; queued upgrades of it slide down with it
  function lowerB(b, k, to) {
    const from = b.b[k] || 0; if (to >= from) return;
    b.b[k] = to;
    if (b.bq) for (const q of b.bq) if (q.k === k) q.l = Math.max(to + 1, q.l - (from - to));
  }

  // ---------- clan caravans: what a member puts in and what comes back
  G.ccvTake = (s, baseId, units, goods) => {
    const b = G.base(s, baseId); if (!b || b.owner !== 'me') return { ok: false, err: 'gone' };
    units = clean(Object.assign({}, units || {})); goods = Object.assign({}, goods || {});
    for (const u in units) if (!(D.U[u].pack || D.MIL.includes(u)) || units[u] > Math.floor(b.units[u] || 0)) return { ok: false, err: 'units' };
    for (const g in goods) { goods[g] = Math.floor(goods[g] || 0); if (goods[g] <= 0) delete goods[g]; else if (!D.GOODS[g] || goods[g] > Math.floor(b.goods[g] || 0)) return { ok: false, err: 'goods' }; }
    if (!Object.keys(units).length && !Object.keys(goods).length) return { ok: false, err: 'noUnits' };
    takeUnits(b, units);
    for (const g in goods) { b.goods[g] -= goods[g]; if (b.goods[g] <= 0) delete b.goods[g]; }
    return { ok: true, units, goods };
  };
  // a member's share of a clan convoy is sold at the city at that member's own prices
  G.convoySell = (s, c, goods, dng) => {
    if (!D.CITIES[c]) return { rev: 0, sold: {} };
    const sb = G.repSell(s, c) * G.dng(dng).sell, sold = {}; let rev = 0;
    for (const g in goods) { const q = Math.floor(goods[g] || 0); if (q > 0 && D.GOODS[g]) { const v = G.sellValue(s, c, g, q) * sb; s.press[c][g] += q; rev += v; sold[g] = { q, v: Math.round(v) }; } }
    rev = Math.round(rev);
    if (rev > 0) { s.stats.profit = (s.stats.profit || 0) + rev; s.stats.tradeDone = (s.stats.tradeDone || 0) + 1; addRep(s, c, 2); }
    return { rev, sold };
  };
  G.ccvGive = (s, units, goods) => {
    const b = G.base(s, s.cur) && G.base(s, s.cur).owner === 'me' ? G.base(s, s.cur) : G.myBases(s)[0]; if (!b) return null;
    for (const u in units || {}) { const n = Math.floor(units[u] || 0); if (n > 0 && D.U[u]) b.units[u] = (b.units[u] || 0) + n; }
    if (goods) addGoodsFree(b, goods);
    return b;
  };

  // ---------- combat
  function combat(s, att, def, wall, baseDef, mor, dm, ab, db) { return combatCore(att, def, wall, baseDef, x => sround(s, x), mor, dm, ab, db); }
  // night bonus: an attack that reaches another player's village between 00:00 and 08:00 (Turkey time) meets double defence
  G.NIGHT = { from: 0, to: 8, f: 2, tz: 3 };
  G.isNight = t => { if (!G.W.night) return false; const h = (((+t || 0) / 3600 + G.NIGHT.tz) % 24 + 24) % 24; return h >= G.NIGHT.from && h < G.NIGHT.to; };
  G.nightF = (obj, t) => (G.W.night && obj && obj.uid && obj.owner === 'pl' && !obj.bd && G.isNight(t) ? G.NIGHT.f : 1);   // no night bonus for bandit villages
  // Tribal Wars morale: attack strength × (3 × defender points / attacker points + 0.3), between 30% and 100%
  G.MORALE = true;
  G.morale = (ap, dp) => (!G.MORALE ? 1 : Math.max(0.3, Math.min(1, 3 * Math.max(0, dp || 0) / Math.max(1, ap || 1) + 0.3)));
  // morale against one of my targets: only against other players' villages (bandits and caravans fight at 100%)
  G.moraleVs = (s, obj) => (obj && obj.uid && obj.owner === 'pl' && !obj.bd ? G.morale(G.points(s), obj.ppts != null ? obj.ppts : obj.pts) : 1);
  // the same battle without randomness, for the simulator
  G.simulate = (att, def, wall, isCv, mor, dm, ab, db) => {
    wall = Math.max(0, Math.floor(wall || 0));
    if (!isCv && att.ram > 0) wall -= G.ramPre(att.ram, wall);
    const r = combatCore(att, def, wall, isCv ? 0 : 20 * (1 + wall), Math.round, mor, isCv ? 1 : dm, ab, isCv ? 0 : db);
    r.wallUsed = wall; r.sh = (() => { let A = 0; const ac = { i: 0, c: 0, a: 0 }; for (const u in att) { const n = att[u] || 0, U = D.U[u]; if (!n || !U.att) continue; ac[U.cls] += U.att * n; A += U.att * n; } return A > 0 ? { i: ac.i / A, c: ac.c / A, a: ac.a / A } : null; })();
    if (r.win !== 'att' && r.A > 0) {
      const f = r.D / r.A * 1.01; r.need = {};
      for (const u in att) if (att[u] > 0 && D.U[u].att > 0) r.need[u] = Math.ceil(att[u] * f);
    }
    return r;
  };
  function combatCore(att, def, wall, baseDef, rr, mor, dm, ab, db) {
    let A = 0; const ac = { i: 0, c: 0, a: 0 };
    for (const u in att) { const n = att[u] || 0, U = D.U[u]; if (!n || !U.att) continue; const f = ab ? 1 + (ab.all || 0) + ((ab.u && ab.u[u]) || 0) : 1; ac[U.cls] += U.att * n * f; A += U.att * n * f; }
    const sh = A > 0 ? { i: ac.i / A, c: ac.c / A, a: ac.a / A } : { i: 1, c: 0, a: 0 };
    if (mor != null && mor < 1) A *= mor;
    let Dd = 0;
    for (const u in def) { const n = Math.floor(def[u] || 0); if (!n) continue; const d = D.U[u].def; Dd += n * (d[0] * sh.i + d[1] * sh.c + d[2] * sh.a); }
    Dd = (Dd * (1 + 0.05 * wall) + baseDef) * (dm > 1 ? dm : 1) * (1 + (db || 0));
    const r = { A: Math.round(A), D: Math.round(Dd), attLoss: {}, defLoss: {} };
    if (A > Dd) {
      r.win = 'att'; const k = Math.pow(Dd / A, 1.5);
      for (const u in att) r.attLoss[u] = Math.min(att[u], rr(att[u] * k));
      for (const u in def) r.defLoss[u] = Math.floor(def[u] || 0);
    } else {
      r.win = 'def'; const k = Dd > 0 ? Math.pow(A / Dd, 1.5) : 0;
      for (const u in att) r.attLoss[u] = att[u];
      for (const u in def) { const n = Math.floor(def[u] || 0); r.defLoss[u] = Math.min(n, rr(n * k)); }
    }
    return r;
  }
  const snap = units => { const o = {}; for (const u in units) { const n = Math.floor(units[u] || 0); if (n > 0) o[u] = n; } return o; };
  function applyLoss(units, loss) { for (const u in loss) units[u] = Math.max(0, Math.floor(units[u] || 0) - loss[u]); return clean(units); }
  // loot: the chosen resource first (if any), then the rest in equal shares
  function lootRes(res, C, pri) {
    const take = [0, 0, 0], avail = res.map(x => Math.floor(Math.max(0, x)));
    let left = Math.floor(C);
    if (pri === 0 || pri === 1 || pri === 2) { const t = Math.min(avail[pri], left); take[pri] = t; left -= t; }
    for (let it = 0; it < 4 && left > 0; it++) {
      const open = [0, 1, 2].filter(i => avail[i] - take[i] > 0);
      if (!open.length) break;
      const share = Math.max(1, Math.floor(left / open.length));
      for (const i of open) { const t = Math.min(share, avail[i] - take[i], left); take[i] += t; left -= t; }
    }
    return take;
  }
  function lootGoods(cargo, C) {
    const total = Object.values(cargo).reduce((a, x) => a + x, 0), take = {};
    if (total <= 0 || C <= 0) return take;
    const f = Math.min(1, C / total);
    for (const g in cargo) { const q = Math.floor(cargo[g] * f); if (q > 0) { take[g] = q; cargo[g] -= q; if (cargo[g] <= 0) delete cargo[g]; } }
    return take;
  }
  const addGoodsObj = (o, g2) => { for (const g in g2) o[g] = (o[g] || 0) + g2[g]; };

  function goBack(s, m) {
    if (!Object.keys(clean(m.units)).length) { s.moves.splice(s.moves.indexOf(m), 1); return; }
    m.spd = G.speed(m.units) * kindSpd(m.kind, G.base(s, m.home)) || m.spd;
    delete m.sl;
    if (m.kind === 'trade') {
      m.pts = m.path.slice().reverse(); m.legT0 = s.t; m.t2 = s.t + m.L * m.spd;
      m.amb = rollAmbush(s, revSegs(m.segs, m.L), m.spd, s.t);
    } else {
      const a = m.pts[m.pts.length - 1], b = m.pts[0];
      m.pts = [a, b]; m.legT0 = s.t; m.t2 = s.t + Math.max(1, dist(a, b) * m.spd); m.amb = [];
    }
    m.phase = 'back';
  }

  function moveEvent(s, m) {
    if (m.phase === 'out') {
      const a = m.amb.filter(x => !x.done && x.t <= m.t1).sort((x, y) => x.t - y.t)[0];
      if (a && a.t <= s.t + 1e-6) return ambush(s, m, a);
      if (m.kind === 'scav') return scavBack(s, m);
      if (m.kind === 'trade') return tradeArrive(s, m);
      if (m.kind === 'spy') return spyArrive(s, m);
      if (m.kind === 'atk' && m.action === 'sup') return supArrive(s, m);
      if (m.kind === 'atk' && m.action === 'ship') return shipArrive(s, m);
      if (m.kind === 'atk') return atkArrive(s, m);
      if (m.kind === 'raid') return raidArrive(s, m);
    } else if (m.phase === 'back') {
      const a = m.amb.filter(x => !x.done && x.t <= m.t2).sort((x, y) => x.t - y.t)[0];
      if (a && a.t <= s.t + 1e-6) return ambush(s, m, a);
      return returnHome(s, m);
    }
  }
  function ambush(s, m, a) {
    a.done = true;
    let value = m.gold || 0; for (const g in m.cargo) value += m.cargo[g] * D.GOODS[g];
    const A = (40 + 70 * a.d + value * 0.02) * (0.6 + 0.8 * rnd(s)) * growth(s);
    const band = bandits(s, A);
    const before = snap(m.units), cargoBefore = Object.assign({}, m.cargo);
    const r = combat(s, band, m.units, 0, 0);
    let lootG = {}, lootGold = 0;
    if (r.win === 'att') {
      for (const u in m.units) if (D.U[u].pack) r.defLoss[u] = sround(s, m.units[u] * 0.3);
      applyLoss(m.units, r.defLoss);
      const surv = applyLoss(Object.assign({}, band), r.attLoss);
      let C = G.carry(surv);
      lootG = lootGoods(m.cargo, C);
      C -= Object.values(lootG).reduce((x, y) => x + y, 0);
      lootGold = Math.min(m.gold || 0, Math.max(0, Math.floor(C)));
      m.gold = (m.gold || 0) - lootGold;
    } else {
      for (const u in m.units) if (D.U[u].pack) r.defLoss[u] = sround(s, (r.defLoss[u] || 0) * 0.5);
      applyLoss(m.units, r.defLoss);
    }
    const odda = odAdd(s, 'odd', G.odPts(r.attLoss, G.OD_D));
    report(s, { type: 'ambush', odd: odda || undefined, home: m.home, win: r.win === 'def', A: r.A, D: r.D, band, bandLoss: r.attLoss, mine: before, mineLoss: r.defLoss, lootG, lootGold, city: m.tgt.id, cargoBefore });
    if (!Object.keys(clean(m.units)).length) s.moves.splice(s.moves.indexOf(m), 1);
  }

  function tradeArrive(s, m) {
    const c = m.tgt.id; let rev = 0; const sold = {};
    let order = null;
    const o = G.orderFor(s, c);
    if (o && (m.cargo[o.g] || 0) >= o.q) {
      const k = G.orderBonus(s, c);
      m.cargo[o.g] -= o.q; if (m.cargo[o.g] <= 0) delete m.cargo[o.g];
      order = { g: o.g, q: o.q, gold: Math.round(o.gold * k), res: o.res.map(x => Math.round(x * k)) };
      m.rcargo = [(m.rcargo ? m.rcargo[0] : 0) + order.res[0], (m.rcargo ? m.rcargo[1] : 0) + order.res[1], 0];
      s.orders = s.orders.filter(x => x !== o);
      s.nextOrder = s.t + 1800;
      s.stats.orders = (s.stats.orders || 0) + 1;
      addRep(s, c, o.rep);
    }
    let big = null;
    const bo = G.bigFor(s, c);
    if (bo && (m.cargo[bo.g] || 0) > 0) {
      const k = G.orderBonus(s, c), d = Math.min(Math.floor(m.cargo[bo.g]), bo.q - bo.got), pay = Math.round(d * bo.per * k);
      m.cargo[bo.g] -= d; if (m.cargo[bo.g] <= 0) delete m.cargo[bo.g];
      bo.got += d;
      big = { g: bo.g, d, pay, got: bo.got, q: bo.q, done: bo.got >= bo.q };
      if (big.done) {
        big.gold = Math.round(bo.gold * k); big.res = bo.res.map(x => Math.round(x * k));
        m.rcargo = [(m.rcargo ? m.rcargo[0] : 0) + big.res[0], (m.rcargo ? m.rcargo[1] : 0) + big.res[1], 0];
        s.big = s.big.filter(x => x !== bo); s.nextBig = s.t + G.BIG_GAP;
        s.stats.bigOrders = (s.stats.bigOrders || 0) + 1;
        addRep(s, c, bo.rep);
      }
    }
    const dk = G.dng(mvDng(m)).sell, sb = G.repSell(s, c) * dk;
    for (const g in m.cargo) {
      const q = Math.floor(m.cargo[g]);
      if (q > 0) { const v = (m.sp && m.sp[g] > 0 ? m.sp[g] * q : G.sellValue(s, c, g, q)) * sb; s.press[c][g] += q; rev += v; sold[g] = { q, v: Math.round(v) }; }
    }
    m.cargo = {};
    let gold = (m.gold || 0) + rev + (order ? order.gold : 0) + (big ? big.pay + (big.gold || 0) : 0), bought = null, spent = 0;
    const cap = G.cargoCap(m.units);
    // what to buy: several goods/resources, each up to the amount asked (older saves: one key = as much as fits)
    const want = G.buyList(m.buy), got = [];
    let room = cap;
    for (const [k, w] of want) {
      if (room <= 0 || gold <= 0) break;
      if (!G.isRes(k) && !D.GOODS[k]) continue;
      const pr = m.bp && m.bp[k] > 0 ? m.bp[k] : G.buyPrice(s, c, k);   // the price shown when the caravan left, every unit alike
      const q = Math.min(room, w, Math.floor(gold / pr)); if (q <= 0) continue;
      const cost = pr * q;
      if (G.isRes(k)) { const i = +k[1]; rpressOf(s, c)[i] -= q; m.rcargo = m.rcargo || [0, 0, 0]; m.rcargo[i] += q; got.push({ r: i, q, cost: Math.round(cost) }); }
      else { s.press[c][k] -= q; m.cargo[k] = (m.cargo[k] || 0) + q; got.push({ g: k, q, cost: Math.round(cost) }); }
      gold -= cost; spent += cost; room -= q;
    }
    if (got.length) bought = got;
    m.gold = Math.floor(gold);
    s.stats.profit += Math.round(rev); s.stats.tradeDone = (s.stats.tradeDone || 0) + 1;
    const lv0 = G.repLvl(s, c);
    addRep(s, c, Math.max(1, Math.min(5, Math.round((rev + spent) / 150))));
    const lv1 = G.repLvl(s, c);
    report(s, { type: 'trade', home: m.home, city: c, sold, rev: Math.round(rev), bought, gold: m.gold, units: snap(m.units), order, big, repUp: lv1 > lv0 ? lv1 : 0, dng: mvDng(m) });
    led(s, m, { st: 'back', tA: s.t, sold, rev: Math.round(rev) + (big ? big.pay + (big.gold || 0) : 0), order: order ? { g: order.g, q: order.q, gold: order.gold } : null, big, bought, spent: Math.round(spent) });
    goBack(s, m);
  }

  // village spying: chance that n spies get past es defending spies
  G.spyOdds = (n, es) => (n > 0 ? n / (n + es * 1.2 + 0.6) : 0);   // old rule, kept only for old saves' tools
  // spying a village: only spies fight spies, like a battle. Each spy in the village counts as G.SPY_DEF (1.5; 2 before
  // 31.12.2026), D = 1.5 x es. If the spies coming in are not more than D, all of them die and the village loses es x (n / D)^1.5
  // of its spies; otherwise n x (D / n)^1.5 of the incoming die and every spy in the village dies (G.spyDefLoss).
  // What the ones left see: at least one, the troops in the village; 50% or more, also the resources; 70% or more, also the
  // buildings (wall and loyalty with them); over 90%, also the troops away from the village
  G.SPY_DEF = 1.5;   // how many incoming spies one spy in the village counts as
  G.spyLoss = (n, es) => {
    n = Math.max(0, Math.floor(n || 0)); es = Math.max(0, Math.floor(es || 0));
    if (!n || !es) return 0;
    const D2 = G.SPY_DEF * es;
    if (n <= D2) return n;
    return Math.min(n, Math.round(n * Math.pow(D2 / n, 1.5)));
  };
  G.spyDefLoss = (n, es) => {
    n = Math.max(0, Math.floor(n || 0)); es = Math.max(0, Math.floor(es || 0));
    if (!n || !es) return 0;
    const D2 = G.SPY_DEF * es;
    if (n > D2) return es;
    return Math.min(es, Math.round(es * Math.pow(n / D2, 1.5)));
  };
  G.spyLv = (n, left) => { if (!(left > 0) || !(n > 0)) return 0; const q = left / n; return q > 0.9 ? 4 : q >= 0.7 ? 3 : q >= 0.5 ? 2 : 1; };
  function spyArrive(s, m) {
    if (m.pvp) { outbox(s, { type: 'unmarch', mid: m.id }); delete m.pvp; }
    const isCv = m.tgt.t === 'cv';
    const obj = isCv ? G.cv(s, m.tgt.id) : G.base(s, m.tgt.id);
    if (!obj || (!isCv && obj.owner === 'me')) { report(s, { type: 'spy', home: m.home, tgt: m.tgt, ok: false, gone: true }); return goBack(s, m); }
    const n = m.units.spy;
    const es = isCv ? (obj.spies || 0) : Math.floor(obj.units.spy || 0);
    if (!isCv) return spyVillage(s, m, obj, n, es);
    // caravans: the road decides how strong each side's spies count, and the stronger side wins
    const won = G.spyCvWin(n, es, obj.dng);
    if (won) {
      let info;
      if (isCv) {
        const slowed = G.slowCv(obj, s.t, G.SPY_SLOW);
        if (slowed && obj.uid) outbox(s, { type: 'hit', to: obj.uid, at: s.t, k: 'cvslow', mid: obj.mid, f: G.SPY_SLOW, from: m.home });
        obj.rev = obj.t1;
        info = { units: snap(obj.units), cargo: Object.assign({}, obj.cargo), loy: Math.floor(obj.loy), a: obj.a, b: obj.b, t1: obj.t1, name: obj.name, slow: G.isSlow(obj, s.t) ? obj.sl[1] : 0, slowNew: slowed, spies: es, dng: obj.dng || 0 };
      } else {
        info = { units: snap(obj.units), res: obj.res.map(Math.floor), wall: obj.b.wall, loy: Math.floor(obj.loy), b: Object.assign({}, obj.b), t: s.t };
        if (obj.uid) { if (G.spyAwayOk(n, es)) info.away = snap(obj.away || {}); else info.awayHid = true; }
        obj.intel = info;
      }
      report(s, { type: 'spy', home: m.home, tgt: m.tgt, ok: true, info, name: obj.name, pname: obj.pname || null });
      goBack(s, m);
    } else {
      report(s, { type: 'spy', home: m.home, tgt: m.tgt, ok: false, lost: n, name: obj.name, pname: obj.pname || null, dng: isCv ? (obj.dng || 0) : null });
      if (obj.uid) outbox(s, { type: 'hit', to: obj.uid, at: s.t, k: 'spyc', bid: obj.bid != null ? obj.bid : null, mid: obj.mid != null ? obj.mid : null, n, from: m.home });
      s.moves.splice(s.moves.indexOf(m), 1);
    }
  }

  function spyVillage(s, m, obj, n, es) {
    const lost = G.spyLoss(n, es), left = n - lost, lv = G.spyLv(n, left), dl = G.spyDefLoss(n, es);
    if (obj.uid) outbox(s, { type: 'hit', to: obj.uid, at: s.t, k: 'spied', bid: obj.bid != null ? obj.bid : null, n, lost, lv, dl, from: m.home });
    if (dl > 0) { obj.units.spy = Math.max(0, Math.floor(obj.units.spy || 0) - dl); if (!obj.units.spy) delete obj.units.spy; }
    if (left <= 0) {
      report(s, { type: 'spy', home: m.home, tgt: m.tgt, ok: false, lost: n, sent: n, name: obj.name, pname: obj.pname || null });   // nothing about the village: none came back to tell
      s.moves.splice(s.moves.indexOf(m), 1);
      return;
    }
    const info = { units: snap(obj.units), t: s.t, lv };
    if (lv >= 2) info.res = obj.res.map(Math.floor);
    if (lv >= 3) { info.wall = obj.b.wall; info.loy = Math.floor(obj.loy); info.b = Object.assign({}, obj.b); }
    if (obj.uid) { if (lv >= 4) info.away = snap(obj.away || {}); else info.awayHid = true; }
    obj.intel = info;
    m.units.spy = left;
    report(s, { type: 'spy', home: m.home, tgt: m.tgt, ok: true, info, sent: n, lost, es, dl, name: obj.name, pname: obj.pname || null });
    goBack(s, m);
  }

  function atkArrive(s, m) {
    const isCv = m.tgt.t === 'cv';
    const obj = isCv ? G.cv(s, m.tgt.id) : G.base(s, m.tgt.id);
    if (m.pvp) { outbox(s, { type: 'unmarch', mid: m.id }); delete m.pvp; }
    if (!obj || (!isCv && obj.owner === 'me')) { report(s, { type: 'atk', home: m.home, action: m.action, tgt: m.tgt, gone: true }); return goBack(s, m); }
    if (isCv && obj.remote && m.cvrc != null && (obj.rc || 0) !== m.cvrc) { report(s, { type: 'atk', home: m.home, action: m.action, tgt: m.tgt, gone: true, turned: true, name: obj.name }); return goBack(s, m); }
    const pvp = !!obj.uid, uid = obj.uid, bid = obj.bid, cmid = obj.mid, pname = obj.pname || null, loy0 = obj.loy;
    const defUnits = pvp && !isCv ? DEFU(obj.units) : obj.units;
    const mine = snap(m.units), theirs = snap(defUnits);
    const wall0 = isCv ? 0 : obj.b.wall, pre = isCv ? 0 : G.ramPre(m.units.ram, wall0), wall = wall0 - pre;
    const mor = isCv ? 1 : G.moraleVs(s, obj), nf = isCv ? 1 : G.nightF(obj, s.t);
    const r = combat(s, m.units, defUnits, wall, isCv ? 0 : 20 * (1 + wall), mor, nf, G.scAtk(G.base(s, m.home)), isCv ? 0 : G.scVal(obj, 'def'));
    const rep = { type: 'atk', home: m.home, action: m.action, tgt: m.tgt, name: obj.name, pname, win: r.win === 'att', A: r.A, D: r.D, mine, mineLoss: r.attLoss, theirs, theirLoss: r.defLoss, wall, lootRes: null, lootG: null };
    if (mor < 1) rep.morale = Math.round(mor * 100);
    { const sk = scDrop(s, r.defLoss); if (sk) rep.sc = sk; }
    if (nf > 1) rep.night = nf;
    if (isCv && r.win === 'att') for (const u in obj.units) if (D.U[u].pack) r.defLoss[u] = 0;
    applyLoss(m.units, r.attLoss);
    applyLoss(obj.units, r.defLoss);
    { const oa = odAdd(s, 'oda', G.odPts(r.defLoss, G.OD_A)); if (oa) rep.oda = oa; }
    if (!isCv) {
      const wd = r.win === 'att' ? Math.max(pre, G.ramDrop(m.units.ram, wall0)) : pre;
      if (m.units.ram > 0 || pre > 0 || (mine.ram || 0) > 0) { rep.wallFrom = wall0; rep.wallTo = wall0 - wd; if (wd > 0) lowerB(obj, 'wall', wall0 - wd); }
      if (r.win === 'att' && m.catK && (mine.cat || 0) > 0) {
        const k = m.catK, l0 = obj.b[k] || 0, cd = m.units.cat > 0 ? G.catDrop(m.units.cat, l0, k) : 0;
        rep.catK = k; rep.catFrom = l0; rep.catTo = l0 - cd; if (cd > 0) lowerB(obj, k, l0 - cd);
      }
    }
    if (r.win === 'att') {
      if (isCv) {
        let captured = false;
        const cvAt = G.cvPos(obj, s.t), cvVic = obj.remote ? (obj.name || '') : (obj.name || ''), cvCity = obj.b || obj.a || null;
        if (m.action === 'hijack' && m.units.leader > 0) {
          let drop = 0; for (let i = 0; i < m.units.leader; i++) drop += 25 + rnd(s) * 15;
          obj.loy -= drop; rep.loyFrom = Math.round(obj.loy + drop); rep.loyTo = Math.max(0, Math.round(obj.loy));
          if (obj.loy <= 0) {
            captured = true;
            for (const u in obj.units) if (D.U[u].pack) m.units[u] = (m.units[u] || 0) + Math.floor(obj.units[u]);
            addGoodsObj(m.loot.goods, obj.cargo); rep.lootG = Object.assign({}, obj.cargo);
            rep.captured = snap(Object.fromEntries(Object.entries(obj.units).filter(([u]) => D.U[u].pack)));
            m.units.leader -= 1; clean(m.units);
            s.cvs.splice(s.cvs.indexOf(obj), 1);
            s.stats.hijacks++;
          }
        }
        if (!captured) {
          const lg = lootGoods(obj.cargo, G.carry(m.units) * (1 + G.PERK.loot + G.scVal(G.base(s, m.home), 'carry')));
          // loot from a clan caravan goes into the raiding clan's pot and is shared equally later
          if (obj.ccv && G.hooks.myClan && G.hooks.myClan()) rep.pot = true; else addGoodsObj(m.loot.goods, lg);
          rep.lootG = lg; if (obj.ccv) rep.ccvTag = obj.ccvTag || '';
          bump(s, 'looted', Object.values(lg).reduce((a, x) => a + x, 0));
        }
        rep.capturedOk = captured;
        s.stats.cvRaids++;
        // world news: who robbed whose caravan, and where (shown on everyone's map for a while)
        s.wev = (s.wev || []).filter(e => s.t - e.t < 86400);
        s.wev.push({ t: s.t, k: captured ? 'capt' : 'raid', x: +cvAt[0].toFixed(1), y: +cvAt[1].toFixed(1), vic: String(cvVic).slice(0, 30), pl: !!obj.remote, city: cvCity });
        if (s.wev.length > 10) s.wev.splice(0, s.wev.length - 10);
      } else {
        const take = lootRes(obj.res, G.carry(m.units) * (1 + G.PERK.loot + G.scVal(G.base(s, m.home), 'carry')), m.lp);
        for (let i = 0; i < 3; i++) { obj.res[i] -= take[i]; m.loot.res[i] += take[i]; }
        rep.lootRes = take;
        bump(s, 'looted', take[0] + take[1] + take[2]);
        if (m.action === 'conquer' && m.units.gov > 0) {
          // Tribal Wars rule: one attack lowers loyalty once (25–35), however many Governors ride in it
          const drop = G.govDrop(rnd(s));
          obj.loy -= drop; rep.loyFrom = Math.round(obj.loy + drop); rep.loyTo = Math.max(0, Math.round(obj.loy));
          if (obj.loy <= 0 && pvp && obj.lastBase && !G.W.lastVil) { obj.loy = 1; rep.loyTo = 1; }   // a player's last village cannot be taken (in Kervan Dünyası 2 it can)
          else if (obj.loy <= 0) {
            obj.owner = 'me'; obj.loy = 25; obj.units = {}; obj.sup = []; obj.gmax = null; obj.bq = []; obj.rq = EMPTYRQ(); obj.intel = null; delete obj.fort; delete obj.bd;
            if (pvp) { delete obj.uid; delete obj.bid; delete obj.pname; delete obj.lastBase; obj.goods = {}; }
            m.units.gov -= 1; clean(m.units);
            rep.conquered = true; s.stats.conquests++;
            if (Object.keys(m.units).length) rep.stayed = snap(m.units);
          }
        }
        s.stats.baseRaids++;
      }
      report(s, rep);
      if (pvp) pvpHit(s, m, rep, uid, bid, cmid, isCv, loy0);
      if (obj.ccv) ccvHit(s, rep, obj);
      if (rep.conquered && rep.stayed) {
        // Tribal Wars: the troops that took the village stay in it as support from their home village
        obj.sup = [{ from: m.home, units: snap(m.units) }];
        addRes(obj, m.loot.res); addGoods(obj, m.loot.goods);
        s.moves.splice(s.moves.indexOf(m), 1);
      } else goBack(s, m);
    } else {
      if (pvp) pvpHit(s, m, rep, uid, bid, cmid, isCv, loy0);
      if (obj.ccv) ccvHit(s, rep, obj);
      // Tribal Wars rule: none of the attackers came back, so nothing is learned about the defence
      rep.blind = true; rep.theirs = null; rep.theirLoss = null; rep.D = null; rep.wall = 0; delete rep.wallFrom; delete rep.wallTo;
      report(s, rep);
      s.moves.splice(s.moves.indexOf(m), 1);
    }
  }
  function ccvHit(s, rep, obj) {
    outbox(s, { type: 'ccvhit', id: obj.ccv, at: s.t, win: rep.win, A: rep.A, D: rep.D, att: rep.mine, attLoss: rep.mineLoss, defLoss: rep.theirLoss || {}, lootG: rep.lootG || {}, pot: !!rep.pot });
  }
  function pvpHit(s, m, rep, uid, bid, cmid, isCv, loy0) {
    const h = { type: 'hit', to: uid, at: s.t, k: isCv ? 'cv' : 'base', action: m.action, win: rep.win, A: rep.A, D: rep.D, att: rep.mine, attLoss: rep.mineLoss, defLoss: rep.theirLoss, wall: rep.wall, from: m.home };
    if (rep.night) h.night = rep.night;
    if (isCv) { h.mid = cmid; h.lootG = rep.lootG || {}; h.captured = !!rep.capturedOk; }
    else { h.bid = bid; h.lootRes = rep.lootRes || [0, 0, 0]; h.conq = !!rep.conquered; }
    if (rep.loyFrom != null) h.loyDrop = Math.max(0, (loy0 || 0) - Math.max(0, rep.loyTo));
    if (!isCv && rep.wallFrom != null && rep.wallTo < rep.wallFrom) h.wallDrop = rep.wallFrom - rep.wallTo;
    if (!isCv && rep.catK && rep.catTo < rep.catFrom) { h.catK = rep.catK; h.catDrop = rep.catFrom - rep.catTo; }
    outbox(s, h);
  }

  // ---------- incoming player actions (applied on the defender's side)
  // admin gifts of troops, per village: everything at once, or one kind
  G.GRANT_U = {
    army: { spear: 100, sword: 100, axe: 100, archer: 50, raider: 50, harcher: 20, ram: 20, cat: 10, spy: 20, leader: 2, gov: 1, mule: 50, camel: 30 },
    udef: { spear: 300, sword: 300, archer: 200 },
    uoff: { axe: 300, raider: 150, harcher: 50, ram: 30, cat: 15 },
    uspy: { spy: 50 },
    ugov: { gov: 1 },
    ulead: { leader: 1 },
    upack: { mule: 100, camel: 50 }
  };
  G.applyHit = (s, h) => {
    s.ah = s.ah || [];
    if (s.ah.includes(h.id)) return false;
    s.ah.push(h.id); if (s.ah.length > 60) s.ah.splice(0, s.ah.length - 60);
    const fromN = String(h.fromN || '?').slice(0, 30), fromB = String(h.fromB || '').slice(0, 30);
    if (h.k === 'base') {
      const b = G.base(s, h.bid);
      if (!b || b.owner !== 'me') { report(s, { type: 'pdef', home: h.bid, from: fromN, fromB, gone: true, win: !h.win }); return true; }
      const all = G.defUnits(b), def = DEFU(all), loss = {};
      for (const u in h.defLoss || {}) { const n = Math.min(Math.floor(all[u] || 0), Math.floor(h.defLoss[u] || 0)); if (n > 0) loss[u] = n; }
      const odd = odDefend(s, b, h.attLoss);
      lossSplitHits(s, b, loss);
      const take = [0, 1, 2].map(i => Math.max(0, Math.min(Math.floor(b.res[i]), Math.floor((h.lootRes || [])[i] || 0))));
      for (let i = 0; i < 3; i++) b.res[i] -= take[i];
      const sg = {};
      if (h.wallDrop > 0) { const w0 = b.b.wall || 0; lowerB(b, 'wall', Math.max(0, w0 - Math.min(w0, Math.floor(h.wallDrop)))); sg.wallFrom = w0; sg.wallTo = b.b.wall; }
      if (h.catK && D.B[h.catK] && h.catDrop > 0) { const k = h.catK, l0 = b.b[k] || 0; lowerB(b, k, Math.max(Math.min(l0, SIEGE_MIN[k] || 0), l0 - Math.floor(h.catDrop))); sg.catK = k; sg.catFrom = l0; sg.catTo = b.b[k]; }
      let lost = false;
      if (h.loyDrop > 0) {
        b.loy = Math.max(0, b.loy - h.loyDrop);
        if (h.conq && (G.myBases(s).length > 1 || s.bandit)) {   // the attacker took it: the village goes, whatever this side's loyalty rounding says (bandits can lose their last one)
          b.loy = 0;
          lost = true;
          supEvict(s, b);
          s.bases.splice(s.bases.indexOf(b), 1);
          s.moves = s.moves.filter(x => x.home !== b.id || x.kind === 'raid');
          if (s.cur === b.id) s.cur = G.myBases(s).length ? G.myBases(s)[0].id : null;
        } else if (h.conq && b.loy <= 0) b.loy = 1;
      }
      report(s, { type: 'pdef', odd: odd || undefined, home: h.bid, bname: b.name, from: fromN, fromB, action: h.action, win: !h.win, A: h.A, D: h.D, att: h.att, attLoss: h.attLoss, mine: def, mineLoss: loss, lootRes: take, wall: h.wall, loy: Math.floor(b.loy), lost, night: h.night > 1 ? 2 : 0, ...sg });
      return true;
    }
    if (h.k === 'cv') {
      const m = s.moves.find(x => x.id === h.mid && x.kind === 'trade');
      if (!m) { report(s, { type: 'pcv', from: fromN, gone: true, win: !h.win }); return true; }
      const before = snap(m.units), cargoBefore = Object.assign({}, m.cargo), loss = {};
      for (const u in h.defLoss || {}) { const n = Math.min(Math.floor(m.units[u] || 0), Math.floor(h.defLoss[u] || 0)); if (n > 0) { loss[u] = n; m.units[u] -= n; } }
      clean(m.units);
      const lg = {};
      for (const g in h.lootG || {}) { const q = Math.min(Math.floor(m.cargo[g] || 0), Math.floor(h.lootG[g] || 0)); if (q > 0) { lg[g] = q; m.cargo[g] -= q; if (m.cargo[g] <= 0) delete m.cargo[g]; } }
      const le = led(s, m, {});
      if (le) { le.hits = (le.hits || []).concat([{ t: s.t, from: fromN, win: !h.win, lootG: lg, loss, captured: !!h.captured }]).slice(-6); if (h.captured) le.st = 'lost'; else if (!Object.keys(m.units).length) le.st = 'lost'; }
      if (h.captured) { s.moves.splice(s.moves.indexOf(m), 1); }
      else if (!Object.keys(m.units).length) s.moves.splice(s.moves.indexOf(m), 1);
      const oddc = odAdd(s, 'odd', G.odPts(h.attLoss, G.OD_D));
      report(s, { type: 'pcv', odd: oddc || undefined, home: m.home, city: m.tgt.id, from: fromN, action: h.action, win: !h.win, A: h.A, D: h.D, att: h.att, attLoss: h.attLoss, mine: before, mineLoss: loss, lootG: h.captured ? cargoBefore : lg, captured: !!h.captured });
      return true;
    }
    if (h.k === 'sup') {
      const b = G.base(s, h.bid), units = {};
      for (const u in h.units || {}) if (D.U[u] && !D.U[u].pack) { const n = Math.max(0, Math.min(1e6, Math.floor(+h.units[u] || 0))); if (n > 0) units[u] = n; }
      if (!Object.keys(units).length || !h.fromU || !h.sid) return true;
      if (!b || b.owner !== 'me') { outbox(s, { type: 'hit', to: h.fromU, at: s.t, k: 'supret', sid: String(h.sid).slice(0, 60), units }); return true; }
      (b.sup = b.sup || []).push({ from: 'p:' + h.fromU, uid: String(h.fromU), sid: String(h.sid).slice(0, 60), n: fromN, units });
      report(s, { type: 'supin', home: b.id, bname: b.name, from: fromN, units });
      return true;
    }
    if (h.k === 'ods') { odAdd(s, 'ods', Math.max(0, Math.min(1e7, Math.floor(+h.pts || 0)))); return true; }
    if (h.k === 'supgone') {
      for (const b of G.myBases(s)) if (b.sup) { const i = b.sup.findIndex(g => g.sid === h.sid && g.uid === h.fromU); if (i >= 0) { const g = b.sup[i]; b.sup.splice(i, 1); report(s, { type: 'supleft', home: b.id, bname: b.name, from: fromN, units: g.units }); } }
      return true;
    }
    if (h.k === 'suploss' || h.k === 'supret') {
      const i = (s.psup || []).findIndex(g => g.sid === h.sid && g.uid === h.fromU); if (i < 0) return true;
      const g = s.psup[i];
      if (h.k === 'suploss') {
        const loss = {};
        for (const u in h.loss || {}) { const n = Math.min(Math.floor(g.units[u] || 0), Math.max(0, Math.floor(+h.loss[u] || 0))); if (n > 0) { loss[u] = n; g.units[u] -= n; } }
        clean(g.units); if (!Object.keys(g.units).length) s.psup.splice(i, 1);
        report(s, { type: 'suploss', home: g.home, name: g.name, pname: g.pn, loss });
      } else {
        const units = {};
        for (const u in g.units) { const n = Math.min(Math.floor(g.units[u]), Math.max(0, Math.floor(+((h.units || {})[u]) || 0))); if (n > 0) units[u] = n; }
        s.psup.splice(i, 1);
        const to = supReturn(s, g.xy, g.home, units, s.t);
        report(s, { type: 'supret', home: to || g.home, name: g.name, pname: g.pn, units });
      }
      return true;
    }
    if (h.k === 'war') {
      report(s, { type: 'war', home: s.cur, from: fromN, cn: String(h.cn || '?').slice(0, 24), tag: String(h.tag || '').slice(0, 6) });
      return true;
    }
    if (h.k === 'grant') {
      const cb = G.base(s, s.cur) && G.base(s, s.cur).owner === 'me' ? G.base(s, s.cur) : G.myBases(s)[0];
      // the admin picks the villages: all of them ('*'), a list of ids, or (old gifts, 'cur') the one open now
      let bs = h.v === '*' ? G.myBases(s) : Array.isArray(h.v) ? G.myBases(s).filter(x => h.v.includes(x.id)) : [cb];
      if (!bs.length) bs = [cb];
      const n = Math.max(0, Math.min(100000, Math.floor(h.n || 0)));
      const add = G.GRANT_U[h.g] || null, vil = !!add || ['max', 'res', 'queue'].includes(h.g);
      for (const b of vil ? bs : []) {
        if (h.g === 'max') { for (const k of D.BORDER) b.b[k] = D.B[k].max; b.bq = []; }
        else if (h.g === 'res') { const cap = G.cap(b); b.res = [cap, cap, cap]; for (const g of D.GORDER) b.goods[g] = Math.floor(cap / D.GORDER.length); }
        else if (add) { for (const u in add) b.units[u] = (b.units[u] || 0) + add[u]; }
        else if (h.g === 'queue') { let e = s.t; for (const q of b.bq) { q.end = e; e += 0.01; } for (const k in b.rq) for (const it of b.rq[k]) it.start = s.t - it.per * it.n - 1; }
      }
      if (h.g === 'gems') s.gems = (s.gems || 0) + n;
      else if (h.g === 'prot') s.prot = 0;
      else if (!vil) return true;
      s.admin = true;
      report(s, { type: 'grant', home: vil ? bs[0].id : cb.id, from: fromN, g: h.g, n, vn: vil ? bs.length : 0, vs: vil ? bs.slice(0, 8).map(x => x.name) : null, units: add ? Object.assign({}, add) : null, note: h.note ? String(h.note).slice(0, 600) : undefined });
      return true;
    }
    if (h.k === 'cvslow') {
      const m = s.moves.find(x => x.id === h.mid && x.kind === 'trade'), f = Math.max(1, Math.min(4, +h.f || G.SPY_SLOW)), ts = Math.max(+h.at || s.t, m ? m.legT0 : 0);
      if (!m || m.sl || !(f > 1)) return true;
      const end = m.phase === 'out' ? m.t1 : m.t2;
      if (!(end > ts)) return true;
      m.sl = [ts, ts + (end - ts) * f, f];
      if (m.phase === 'out') m.t1 = m.sl[1]; else m.t2 = m.sl[1];
      for (const a of m.amb || []) if (!a.done && a.t > ts) a.t = unwarp(m.sl, a.t);
      report(s, { type: 'pslow', home: m.home, city: m.tgt.id, back: m.phase !== 'out', from: fromN, to: m.sl[1] });
      return true;
    }
    if (h.k === 'spyc') { report(s, { type: 'pspy', from: fromN, n: Math.floor(h.n || 0), home: h.bid || null }); return true; }
    // my village was spied: I always hear of it; my spies killed some or all of theirs (mine never die)
    if (h.k === 'spied') {
      const n = Math.max(0, Math.floor(h.n || 0)), lost = Math.max(0, Math.min(n, Math.floor(h.lost || 0))), lv = Math.max(0, Math.min(4, Math.floor(h.lv || 0)));
      // the caught spies' points are shared by the spies standing in the village: mine, and other players' support spies
      // (who also hear what happened)
      const b = G.base(s, h.bid), P = lost * (G.OD_D.spy || 0);
      const own = b ? Math.floor((b.units && b.units.spy) || 0) : 0, gs = b ? (b.sup || []).map(g => ({ g, n: Math.floor((g.units && g.units.spy) || 0) })).filter(x => x.n > 0) : [];
      let tot = own; for (const x of gs) tot += x.n;
      // the village's spies that fell: shared by the spies standing in it, mine and the support groups', by their number
      const dl = b && b.owner === 'me' ? Math.min(tot, Math.max(0, Math.floor(h.dl || 0))) : 0;
      if (dl > 0) lossSplit(b, { spy: dl });
      const deadOf = x => x.n - Math.floor(((b.sup || []).includes(x.g) ? x.g.units.spy : 0) || 0);
      let mine = own, myDead = dl > 0 ? own - Math.floor(b.units.spy || 0) : 0;
      for (const x of gs) {
        const dead = dl > 0 ? deadOf(x) : 0;
        if (!x.g.uid) { mine += x.n; myDead += dead; continue; }
        outbox(s, { type: 'hit', to: x.g.uid, at: s.t, k: 'spiedsup', bid: h.bid, bn: (b && b.name) || '', an: fromN, n, lost, lv, sid: x.g.sid, dead, pts: tot > 0 ? Math.round(P * x.n / tot) : 0 });
      }
      const odd = odAdd(s, 'odd', tot > 0 ? Math.round(P * mine / tot) : P);
      if (!s.bandit) report(s, { type: 'spied', from: fromN, n, lost, lv, es: tot, dead: myDead, home: b && b.owner === 'me' ? b.id : null, bname: b ? b.name : '', odd: odd || undefined });
      return true;
    }
    if (h.k === 'spiedsup') {   // my support spies in someone's village caught spies
      const n = Math.max(0, Math.floor(h.n || 0)), lost = Math.max(0, Math.min(n, Math.floor(h.lost || 0))), lv = Math.max(0, Math.min(4, Math.floor(h.lv || 0)));
      const ods = odAdd(s, 'ods', Math.max(0, Math.min(1e7, Math.floor(+h.pts || 0))));
      // my spies in that village that fell: taken off my support group there
      let dead = Math.max(0, Math.floor(+h.dead || 0));
      const gi = dead > 0 ? (s.psup || []).findIndex(g => g.sid === h.sid && g.uid === h.fromU) : -1;
      if (gi >= 0) { const g = s.psup[gi]; dead = Math.min(dead, Math.floor(g.units.spy || 0)); g.units.spy = Math.floor(g.units.spy || 0) - dead; clean(g.units); if (!Object.keys(g.units).length) s.psup.splice(gi, 1); }
      report(s, { type: 'spied', sup: true, from: String(h.an || '?').slice(0, 24), host: fromN, n, lost, lv, dead: dead || undefined, bname: String(h.bn || '').slice(0, 30), ods: ods || undefined });
      return true;
    }
    if (h.k === 'pay') {
      const b = G.base(s, h.bid) && G.base(s, h.bid).owner === 'me' ? G.base(s, h.bid) : G.myBases(s)[0];
      const it = h.items || {}, res = [0, 0, 0], goods = {};
      for (const k in it) { const q = Math.max(0, Math.floor(it[k] || 0)); if (/^r[012]$/.test(k)) res[+k[1]] += q; else if (D.GOODS[k]) goods[k] = q; }
      addResFree(b, res); addGoodsFree(b, goods);
      report(s, { type: 'pay', home: b.id, from: fromN, res, goods });
      // my market offer was taken: note it in my offer history
      const po = h.oid && (s.mh || []).find(e => e.id === h.oid && e.k === 'post');
      if (po) { s.mh.unshift({ t: s.t, id: h.oid, k: 'sold', who: fromN, gk: po.gk, gq: po.gq, wk: po.wk, wq: po.wq }); if (s.mh.length > 30) s.mh.length = 30; }
      return true;
    }
    return true;
  };

  function returnHome(s, m) {
    const base = G.base(s, m.home);
    s.moves.splice(s.moves.indexOf(m), 1);
    if (!base || base.owner !== 'me') return;
    for (const u in m.units) base.units[u] = (base.units[u] || 0) + m.units[u];
    if (m.kind === 'trade') { addGoodsFree(base, m.cargo); addResFree(base, [m.rcargo ? m.rcargo[0] : 0, m.rcargo ? m.rcargo[1] : 0, m.gold || 0]); { const le = led(s, m, {}); if (le) Object.assign(le, { st: le.tA ? 'done' : 'recalled', tH: s.t, gold1: Math.floor(m.gold || 0), back: Object.assign({}, m.cargo), res1: m.rcargo ? [Math.floor(m.rcargo[0]), Math.floor(m.rcargo[1])] : null, units1: snap(m.units) }); } }
    if (m.loot) { addRes(base, m.loot.res); addGoods(base, m.loot.goods); }
  }

  // ---------- AI caravans
  const MERCHANTS = ['Ebu Said', 'Marco', 'Yusuf', 'Han Li', 'Rüstem', 'Davud', 'Nikolaos', 'Hasan', 'Giovanni', 'Bahram', 'Selim', 'Tarık', 'Ilyas', 'Musa', 'Kasım', 'Aras'];
  function spawnCaravan(s, now, initial) {
    const a = pick(s, D.CORDER); let b, path = null;
    for (let tries = 0; tries < 25; tries++) {
      b = pick(s, D.CORDER);
      path = b !== a ? cityPath(a, b) : null;
      if (path && path.L >= 25 && path.L <= 180) break;
      path = null;
    }
    if (!path) return;
    const hours = (now - s.start) / 3600;
    const tier = Math.min(5, 1 + Math.floor(rnd(s) * Math.min(5, 1.5 + hours * 0.6)));
    const units = { mule: ri(s, 3, 6) * tier, spear: ri(s, 3, 6) * tier };
    if (tier >= 2) { units.camel = ri(s, 1, 3) * (tier - 1); units.sword = ri(s, 2, 4) * (tier - 1); }
    if (tier >= 3) units.archer = ri(s, 2, 5) * (tier - 2);
    if (tier >= 4) units.raider = ri(s, 1, 3) * (tier - 3);
    const ex = D.CITIES[a].exp.length ? D.CITIES[a].exp : D.GORDER.filter(x => !D.CITIES[a].imp.includes(x));
    const g = pick(s, ex);
    const q = Math.floor(G.cargoCap(units) * (0.6 + 0.4 * rnd(s)));
    const spd = G.speed(units);
    const t0 = initial ? now - path.L * spd * rnd(s) * 0.7 : now;
    const dng = G.segsDng(path.segs), t1 = t0 + path.L * spd;
    s.cvs.push({ id: s.nid++, a, b, pts: path.pts, L: path.L, spd, t0, t1, units, cargo: { [g]: q }, spies: ri(s, 0, tier > 2 ? 3 : 1), loy: 100, rev: G.dng(dng).open ? t1 : 0, dng, jx: (rnd(s) - 0.5) * 8, jy: (rnd(s) - 0.5) * 8, tier, name: pick(s, MERCHANTS) });
  }
  function spawnTick(s) {
    if (s.cvs.filter(c => !c.remote).length < 7) spawnCaravan(s, s.t, false);
    s.nextSpawn = s.t + 90 + rnd(s) * 120;
  }
  function cvArrive(s, c) {
    if (c.remote) { s.cvs.splice(s.cvs.indexOf(c), 1); return; }
    for (const g in c.cargo) s.press[c.b][g] += c.cargo[g] * 0.4;
    s.cvs.splice(s.cvs.indexOf(c), 1);
  }

  // ---------- bandit raids on the player (switched off: bandits never attack players; players may still plunder them)
  G.BANDIT_RAIDS = false;
  function raidTick(s) {
    if (!G.BANDIT_RAIDS) { s.nextRaid = s.t + 365 * 86400; return; }
    if (s.t - s.start < 3600) { s.nextRaid = s.start + 3600; return; }
    const mine = G.myBases(s), ai = G.aiBases(s);
    if (!mine.length || !ai.length) { s.nextRaid = s.t + 3600; return; }
    const tb = pick(s, mine);
    const src = ai.slice().sort((x, y) => dist(x.xy, tb.xy) - dist(y.xy, tb.xy))[0];
    const A = (40 + G.points(s) * 0.25) * (0.7 + 0.6 * rnd(s));
    const units = bandits(s, A);
    const L = Math.max(1, dist(src.xy, tb.xy));
    const dur = Math.min(900 * D.MARCH_F, Math.max(240 * D.MARCH_F, L * G.speed(units)));
    s.moves.push({ id: s.nid++, kind: 'raid', home: src.id, tgt: { t: 'base', id: tb.id }, units, pts: [src.xy, tb.xy], spd: dur / L, legT0: s.t, t0: s.t, t1: s.t + dur, t2: null, phase: 'out', amb: [] });
    s.nextRaid = s.t + dur + 1800 + rnd(s) * 2400;
  }
  function raidArrive(s, m) {
    s.moves.splice(s.moves.indexOf(m), 1);
    const tb = G.base(s, m.tgt.id);
    if (!tb || tb.owner !== 'me') return;
    const def = DEFU(G.defUnits(tb));
    const before = snap(def), src = G.base(s, m.home);
    const r = combat(s, m.units, def, tb.b.wall, 20 * (1 + tb.b.wall), null, null, null, G.scVal(tb, 'def'));
    const oddr = odDefend(s, tb, r.attLoss);
    lossSplitHits(s, tb, r.defLoss);
    let take = [0, 0, 0];
    if (r.win === 'att') {
      take = lootRes(tb.res, G.carry(applyLoss(Object.assign({}, m.units), r.attLoss)));
      for (let i = 0; i < 3; i++) tb.res[i] -= take[i];
    }
    report(s, { type: 'def', odd: oddr || undefined, home: tb.id, from: src ? src.name : '', win: r.win === 'def', A: r.A, D: r.D, band: m.units, bandLoss: r.attLoss, mine: before, mineLoss: r.defLoss, lootRes: take, wall: tb.b.wall, sc: scDrop(s, r.attLoss) });
  }

  // ---------- quests
  const maxB = (s, k) => Math.max(0, ...G.myBases(s).map(b => b.b[k]));
  // main quests: a balanced path that teaches the whole game in order (economy, caravans, troops, defence, spies,
  // then the long road to the Council Hall), ending with one Governor and a conquered village. Rewards follow what
  // each step costs: early steps pay back about all of it, later ones about a third to a half.
  const resB = (s, n) => G.myBases(s).some(b => b.b.farm >= n && b.b.lumber >= n && b.b.inn >= n);
  const army = s => D.MIL.reduce((a, u) => a + G.unitCount(s, u), 0);
  const QUESTS = [
    { k: 'farm2', ok: s => maxB(s, 'farm') >= 2, r: [100, 100, 50] },
    { k: 'lumber2', ok: s => maxB(s, 'lumber') >= 2, r: [100, 100, 50] },
    { k: 'inn2', ok: s => maxB(s, 'inn') >= 2, r: [150, 150, 100] },
    { k: 'main3', ok: s => maxB(s, 'main') >= 3, r: [300, 250, 200] },
    { k: 'store3', ok: s => maxB(s, 'store') >= 3, r: [200, 150, 100] },
    { k: 'trade1', ok: s => s.stats.trades >= 1, r: [200, 200, 200] },
    { k: 'trade2', ok: s => (s.stats.tradeDone || 0) >= 1, r: [250, 250, 250] },
    { k: 'stable1', ok: s => maxB(s, 'stable') >= 1, r: [200, 150, 100] },
    { k: 'mule10', ok: s => G.unitCount(s, 'mule') >= 10, r: [250, 200, 150] },
    { k: 'barracks1', ok: s => maxB(s, 'barracks') >= 1, r: [250, 200, 150] },
    { k: 'spear15', ok: s => G.unitCount(s, 'spear') >= 15, r: [400, 250, 150] },
    { k: 'raid1', ok: s => s.stats.baseRaids >= 1, r: [400, 400, 400] },
    { k: 'dorm5', ok: s => maxB(s, 'dorm') >= 5, r: [350, 400, 300] },
    { k: 'res5', ok: s => resB(s, 5), r: [800, 800, 500] },
    { k: 'wall3', ok: s => maxB(s, 'wall') >= 3, r: [200, 400, 100] },
    { k: 'spies1', ok: s => maxB(s, 'spies') >= 1, r: [350, 300, 350] },
    { k: 'spy1', ok: s => s.stats.spies >= 1, r: [300, 300, 300] },
    { k: 'axe30', ok: s => G.unitCount(s, 'axe') >= 30, r: [1200, 700, 800] },
    { k: 'cvraid1', ok: s => s.stats.cvRaids >= 1, r: [800, 800, 800] },
    { k: 'store10', ok: s => maxB(s, 'store') >= 10, r: [1000, 800, 700] },
    { k: 'res10', ok: s => resB(s, 10), r: [2500, 2500, 1500] },
    { k: 'main10', ok: s => maxB(s, 'main') >= 10, r: [1500, 1300, 1200] },
    { k: 'dorm10', ok: s => maxB(s, 'dorm') >= 10, r: [1000, 1200, 800] },
    { k: 'army100', ok: s => army(s) >= 100, r: [1500, 1000, 700] },
    { k: 'market10', ok: s => maxB(s, 'market') >= 10, r: [2000, 2000, 2000] },
    { k: 'res15', ok: s => resB(s, 15), r: [6000, 6000, 3500] },
    { k: 'store20', ok: s => maxB(s, 'store') >= 20, r: [8000, 7000, 5000] },
    { k: 'main20', ok: s => maxB(s, 'main') >= 20, r: [10000, 9000, 8000] },
    { k: 'lumber20', ok: s => maxB(s, 'lumber') >= 20, r: [6000, 4500, 3500] },
    { k: 'divan1', ok: s => maxB(s, 'divan') >= 1, r: [6000, 10000, 4000] },
    { k: 'gov1', ok: s => G.unitCount(s, 'gov') >= 1 || s.stats.conquests > 0, r: [12000, 15000, 15000] },
    { k: 'conquer1', ok: s => s.stats.conquests >= 1, r: [20000, 20000, 20000] }
  ];
  const QUESTS_V1 = ['farm2', 'lumber2', 'inn2', 'trade1', 'stable1', 'mule10', 'barracks1', 'spear15', 'raid1', 'spies1', 'spy1', 'cvraid1', 'store6', 'leader1', 'hijack1', 'divan1', 'conquer1'];
  const QUESTS_V2 = ['farm2', 'lumber2', 'inn2', 'store3', 'trade1', 'trade2', 'stable1', 'mule10', 'barracks1', 'spear15', 'raid1', 'spies1', 'spy1', 'cvraid1', 'store6', 'leader1', 'hijack1', 'divan1', 'conquer1'];
  // saves made with an older quest list: keep the quest the player was on; if it is gone, go on from the first new
  // quest after the last old one they passed (quests added before that count as passed)
  G.questMigrate = s => {
    if (s.qv === 3) return;
    const old = s.qv === 2 ? QUESTS_V2 : QUESTS_V1, i = Math.max(0, Math.floor(s.quest || 0));
    let j = i >= old.length ? QUESTS.length : QUESTS.findIndex(q => q.k === old[i]);
    if (j < 0) { j = 0; for (let x = i - 1; x >= 0; x--) { const p = QUESTS.findIndex(q => q.k === old[x]); if (p >= 0) { j = p + 1; break; } } }
    s.quest = j; s.qv = 3;
  };
  G.QUESTS = QUESTS;
  G.quest = s => s.quest < QUESTS.length ? { i: s.quest, k: QUESTS[s.quest].k, done: QUESTS[s.quest].ok(s), r: QUESTS[s.quest].r, g: 0 } : null;
  // ---------- side quests: three at a time, each new one a little harder
  const SIDE = [
    { k: 'builds', need: t => 3 + t * 2 },
    { k: 'trained', need: t => 10 + t * 10, req: s => maxB(s, 'stable') + maxB(s, 'barracks') > 0 },
    { k: 'trades', need: t => 1 + t },
    { k: 'profit', need: t => 600 * (t + 1) },
    { k: 'baseRaids', need: t => 1 + Math.floor(t / 2), req: s => maxB(s, 'barracks') > 0 },
    { k: 'spies', need: t => 1 + Math.floor(t / 2), req: s => maxB(s, 'spies') > 0 },
    { k: 'cvRaids', need: t => 1 + Math.floor(t / 3), req: s => maxB(s, 'spies') > 0 && maxB(s, 'barracks') > 0 },
    { k: 'looted', need: t => 800 * (t + 1), req: s => maxB(s, 'barracks') > 0 }
  ];
  G.SIDE = SIDE;
  function newSide(s) {
    s.sideDone = s.sideDone || 0;
    const active = new Set((s.side || []).map(q => q.k));
    const pool = SIDE.filter(q => !active.has(q.k) && (!q.req || q.req(s)));
    if (!pool.length) return null;
    const tpl = pick(s, pool), tier = Math.floor(s.sideDone / 3);
    const f = 1 + tier * 0.6;
    return { id: s.nid++, k: tpl.k, base: s.stats[tpl.k] || 0, need: tpl.need(tier), r: [250, 250, 200].map(x => Math.round(x * f / 10) * 10), g: 0, tier };
  }
  G.sideQuests = s => {
    if (!s.side) s.side = [];
    while (s.side.length < 3) { const q = newSide(s); if (!q) break; s.side.push(q); }
    return s.side.map(q => { const have = Math.max(0, (s.stats[q.k] || 0) - q.base); return Object.assign({}, q, { have: Math.min(have, q.need), done: have >= q.need }); });
  };
  G.claimSide = (s, id, baseId) => {
    const q = G.sideQuests(s).find(x => x.id === id);
    if (!q || !q.done) return { ok: false };
    addRes(G.base(s, baseId) || G.myBases(s)[0], q.r);
    s.side = s.side.filter(x => x.id !== id);
    s.sideDone = (s.sideDone || 0) + 1;
    G.sideQuests(s);
    return { ok: true, q };
  };
  G.claimQuest = (s, baseId) => {
    const q = G.quest(s); if (!q || !q.done) return { ok: false };
    addRes(G.base(s, baseId) || G.myBases(s)[0], q.r);
    s.quest++;
    return { ok: true };
  };

  // expose internals needed by the UI / tests
  G._combat = combat; G._rnd = rnd;
  root.KG = G;
})(typeof window !== 'undefined' ? window : globalThis);

/* Kervan Savaşları — social pieces: avatars, achievements, chat filter, community rules and their texts */
(function (root) {
  'use strict';
  const L = root.KL;

  // ---------- avatars (all drawn here, 64×64)
  const S1 = '#e8b48c', S2 = '#c98a5e', S3 = '#8d5a3b', INK = '#2a1d16';
  const eyes = (y, c) => `<circle cx="28.4" cy="${y}" r="1.15" fill="${c || INK}"/><circle cx="35.6" cy="${y}" r="1.15" fill="${c || INK}"/>`;
  const bust = (robe, skin) => `<path d="M7 66C8 52 18 46 32 46S56 52 57 66Z" fill="${robe}"/><path d="M27.5 39h9v9h-9z" fill="${skin}"/>`;
  const head = skin => `<ellipse cx="32" cy="31.5" rx="8.6" ry="10.2" fill="${skin}"/>`;
  const AV = [
    { id: 'merchant', bg: ['#2fa39d', '#11504c'], d:
      bust('#8a2f2a', S2) + `<path d="M25.5 46L32 56.5 38.5 46" fill="none" stroke="#e2b04a" stroke-width="2.6"/>` + head(S2) + eyes(30.6) +
      `<path d="M23.4 31.5C23.4 41.5 28 46 32 46S40.6 41.5 40.6 31.5C38.6 36.6 35.2 38 32 38S25.4 36.6 23.4 31.5Z" fill="#3b2418"/>` +
      `<path d="M27.2 36.4C29.4 34.8 31 35.2 32 36 33 35.2 34.6 34.8 36.8 36.4 34.6 37.4 33 37.2 32 36.8 31 37.2 29.4 37.4 27.2 36.4Z" fill="#3b2418"/>` +
      `<path d="M20.6 29.4C19.2 18.5 25 12 32 12S44.8 18.5 43.4 29.4C40 25.6 24 25.6 20.6 29.4Z" fill="#f4ead6"/><path d="M22.4 24.2C28 21.4 36 21.4 41.6 24.2M23.8 18.8C29 16.6 35 16.6 40.2 18.8" fill="none" stroke="#d3bf95" stroke-width="1.3"/>` +
      `<circle cx="32" cy="21.8" r="2.5" fill="#2a9df4" stroke="#e2b04a" stroke-width="1.2"/>` },
    { id: 'warrior', bg: ['#c8473a', '#6b1d16'], d:
      `<path d="M7 66C8 52 18 46 32 46S56 52 57 66Z" fill="#58616b"/><ellipse cx="14.5" cy="53" rx="8.5" ry="6.2" fill="#7b858f"/><ellipse cx="49.5" cy="53" rx="8.5" ry="6.2" fill="#7b858f"/>` +
      `<path d="M22 33C22 44 27 48 32 48S42 44 42 33Z" fill="#8f99a3"/><path d="M24 40h16M23.4 43.6h17.2" stroke="#6f7983" stroke-width="1" stroke-dasharray="1.6 1.4"/>` +
      head(S1) + eyes(31.6) + `<path d="M25.8 37.6C28.4 35.6 31 36 32 37 33 36 35.6 35.6 38.2 37.6 35.6 38.2 33.6 38.4 32 38 30.4 38.4 28.4 38.2 25.8 37.6Z" fill="#4a2c1a"/>` +
      `<path d="M21.2 30C21.2 20 26 13.5 32 6.5 38 13.5 42.8 20 42.8 30 38.2 27.4 25.8 27.4 21.2 30Z" fill="#b3bcc5"/><path d="M32 6.5V27.6" stroke="#8b95a0" stroke-width="1.2"/>` +
      `<path d="M20.6 29.4C26 26.8 38 26.8 43.4 29.4V32C38 29.6 26 29.6 20.6 32Z" fill="#7b858f"/><path d="M30.9 30h2.2v7.6h-2.2z" fill="#7b858f"/>` },
    { id: 'spy', bg: ['#6a4aa3', '#211535'], d:
      `<path d="M8 66C10 51 17 45 22 41 19.5 30 22 16 32 11.5 42 16 44.5 30 42 41 47 45 54 51 56 66Z" fill="#2d2739"/><path d="M22 41C19.5 30 22 16 32 11.5 42 16 44.5 30 42 41" fill="none" stroke="#4b4163" stroke-width="1.6"/>` +
      `<ellipse cx="32" cy="31.5" rx="7.8" ry="9.8" fill="#120e18"/><ellipse cx="28.8" cy="30.4" rx="1.8" ry="1.05" fill="#ffcf55"/><ellipse cx="35.2" cy="30.4" rx="1.8" ry="1.05" fill="#ffcf55"/>` +
      `<path d="M24.2 34.6C28.4 37.6 35.6 37.6 39.8 34.6V40C35.6 43 28.4 43 24.2 40Z" fill="#3e3452"/><path d="M14 66L26 50 30 66Z" fill="#3a3249"/>` },
    { id: 'lady', bg: ['#cf5f86', '#6e2142'], d:
      bust('#2f6f8f', S1) +
      `<path d="M19 66C17.6 52 18.6 40 20.6 30.4 21.8 19.4 26 13 32 13S42.2 19.4 43.4 30.4C45.4 40 46.4 52 45 66Z" fill="#c8463a"/>` +
      `<ellipse cx="32" cy="31.6" rx="7.4" ry="9" fill="${S1}"/>` + eyes(30.6) + `<path d="M30 36.4Q32 37.8 34 36.4" fill="none" stroke="#a8483e" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M24.6 24.4C28 21.8 36 21.8 39.4 24.4" fill="none" stroke="#f2c94c" stroke-width="1.2"/>` +
      [[25.6, 25.4], [28.6, 23.7], [32, 23.2], [35.4, 23.7], [38.4, 25.4]].map(p => `<circle cx="${p[0]}" cy="${p[1] + 1.4}" r="1.1" fill="#f2c94c"/>`).join('') +
      `<path d="M23 44C27 49 37 49 41 44" fill="none" stroke="#f2c94c" stroke-width="1.3" stroke-dasharray="1.2 1.6"/>` },
    { id: 'archer', bg: ['#5a9a44', '#22401a'], d:
      bust('#6b4a2b', S2) + `<path d="M17 50L46 66" stroke="#3b2a1a" stroke-width="3.2"/>` + head(S2) + eyes(31.4) +
      `<path d="M25 36.4C27 41.6 37 41.6 39 36.4 36 38.4 28 38.4 25 36.4Z" fill="#5a3a20"/>` +
      `<path d="M20.4 28.6C22 18.6 28 10.6 40 9.4 37.4 13.4 41.2 20.4 43.6 28.6 36.4 25.8 27.4 25.8 20.4 28.6Z" fill="#3f6b2a"/><path d="M20.4 28.6C27.4 25.8 36.4 25.8 43.6 28.6" fill="none" stroke="#2c4d1d" stroke-width="1.6"/>` +
      `<path d="M39.6 10.2C46.6 5.6 53 9 50.6 16.2 47.4 13 44 12 39.6 10.2Z" fill="#f0e6cc"/><path d="M40 10.4C44 11.4 47.4 12.8 50.4 16" fill="none" stroke="#c9bb98" stroke-width=".8"/>` },
    { id: 'master', bg: ['#e0ac33', '#7a5208'], d:
      bust('#2e7d4f', S1) + `<path d="M23 47.4C27 49.6 37 49.6 41 47.4" fill="none" stroke="#e8c15a" stroke-width="2.2"/>` + head(S1) + eyes(31) +
      `<path d="M23.8 33C24 45 28 52 32 52S40 45 40.2 33C38 37.4 35 38.4 32 38.4S26 37.4 23.8 33Z" fill="#cfc7b8"/><path d="M27.4 36.6C29.6 35 31 35.4 32 36.2 33 35.4 34.4 35 36.6 36.6 34.4 37.6 33 37.4 32 37 31 37.4 29.6 37.6 27.4 36.6Z" fill="#b9b0a0"/>` +
      `<path d="M18.6 29.4C16.4 17 23.6 9.6 32 9.6S47.6 17 45.4 29.4C41 25 23 25 18.6 29.4Z" fill="#fbf7ee"/><path d="M19.8 24.6C27 20.4 37 20.4 44.2 24.6" fill="none" stroke="#b8322a" stroke-width="3"/>` +
      `<path d="M34 12C36 6 41 3.6 44 4.6 41.6 7 39.6 9.6 37 14Z" fill="#b8322a"/><circle cx="32" cy="22.6" r="2.8" fill="#c0392b" stroke="#f2c94c" stroke-width="1.3"/>` },
    { id: 'sage', bg: ['#4a5cc0', '#1a2155'], d:
      bust('#ece4d3', S1) + head(S1) + eyes(31.6) + `<path d="M26 28.6Q28.4 27.2 30.6 28.6M33.4 28.6Q35.6 27.2 38 28.6" fill="none" stroke="#f4f1ea" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M23.4 32.6C23 46 27 56 32 58S41 46 40.6 32.6C38.6 37.6 35 39 32 39S25.4 37.6 23.4 32.6Z" fill="#f4f1ea"/><path d="M27.4 36.8C29.6 35.2 31 35.6 32 36.4 33 35.6 34.4 35.2 36.6 36.8 34.4 37.8 33 37.6 32 37.2 31 37.6 29.6 37.8 27.4 36.8Z" fill="#ddd6c8"/>` +
      `<path d="M23.4 25.6C24 18.6 27.6 16.6 32 16.6S40 18.6 40.6 25.6C36.6 23.4 27.4 23.4 23.4 25.6Z" fill="#7a2f6b"/>` },
    { id: 'traveller', bg: ['#ec8a3c', '#7a3410'], d:
      bust('#2a5d8f', S3) + head(S3) + eyes(31.4, '#1a120d') + `<path d="M29.6 37Q32 38.8 34.4 37" fill="none" stroke="#3d2215" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M20 31C19 20 25 13.4 32 13.4S45 20 44 31L47 50C44 46 42 40 41.6 31.6 39.6 26 24.4 26 22.4 31.6 22 40 20 46 17 50Z" fill="#efe6d2"/><path d="M21 25.6C27 22.6 37 22.6 43 25.6" fill="none" stroke="#3a2a1a" stroke-width="2.6"/>` +
      `<path d="M22 21C27 18.6 37 18.6 42 21" fill="none" stroke="#c8463a" stroke-width="1" stroke-dasharray="2 1.6"/>` },
    { id: 'camel', bg: ['#f0b24a', '#9a5a12'], d:
      `<circle cx="42" cy="25" r="11" fill="#ffe7a3"/><path d="M0 52C14 46 30 50 44 47S58 44 64 46V64H0Z" fill="#b5711d"/>` +
      `<g transform="translate(4 9) scale(.98)" fill="#2d1a0f" stroke="#2d1a0f" stroke-linecap="round"><path d="M8 27C9 19 15 12 22 12 28 12 31 18 34 20 37 21.5 40 20 42 16 44 11 46 7 50 6.5L55 7.5C57 8 57 10.5 55 10.8L51.5 11.2C49.5 13 47.5 18 46.5 22 45.5 26 43.5 30 39 31 32 32.5 20 32.5 13 31 10 30.5 8 29.5 8 27Z" stroke-width="0"/>` +
      `<path d="M13.5 29L13 39.5 13.9 49M17.5 29L18 39 17 49M37.5 29L38.4 39.6 37.6 49M41.5 29L41.8 39.6 42.6 49" fill="none" stroke-width="2.3"/><path d="M8.6 24C6.4 26 5.8 29 6.2 32.5" fill="none" stroke-width="1.3"/></g>` },
    { id: 'falcon', bg: ['#4f86bf', '#1d3a5c'], d:
      `<path d="M27 27C29 20 35 17 41 17 49 17 54 23 54 31 54 38 50 43 47 48L51 66H25L30 48C27 44 26 38 27 35Z" fill="#efe3c8"/>` +
      `<path d="M29 23C33 18 38 17 42 17 49 17 54 23 54 31 54 35 53 38 51 41 49 33 44 27 37 26 34 25.6 31 25 29 23Z" fill="#7a5a3a"/>` +
      `<path d="M28.6 26.6C22.6 26.6 18.4 31 19.2 36.8 21 34.6 24 33.6 27.4 34.6Z" fill="#f2b33d"/><path d="M19.2 36.8C20.2 35.6 21.6 35 23 35" fill="none" stroke="#9a6a1c" stroke-width="1"/>` +
      `<circle cx="33.4" cy="28.4" r="2.6" fill="#f2b33d"/><circle cx="33.4" cy="28.4" r="1.4" fill="#1a120d"/><path d="M33.6 31.4C32.4 35 33 38.4 35.4 41" fill="none" stroke="#5a4028" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M36 48l2 3M42 50l2 3M33 55l2 3M40 57l2 3" stroke="#b9a37f" stroke-width="1.4" stroke-linecap="round"/>` },
    { id: 'lion', bg: ['#c8432f', '#5e140d'], d: (() => {
      let p = ''; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r = i % 2 ? 18.6 : 24; p += (i ? 'L' : 'M') + (32 + Math.cos(a) * r).toFixed(1) + ' ' + (34 + Math.sin(a) * r).toFixed(1); }
      return `<path d="${p}Z" fill="#d98e3c"/><circle cx="32" cy="34" r="17" fill="#e8a44a"/><circle cx="21.6" cy="23.6" r="4" fill="#f2c46c"/><circle cx="42.4" cy="23.6" r="4" fill="#f2c46c"/>` +
        `<ellipse cx="32" cy="35" rx="11.4" ry="12.6" fill="#f2c46c"/><ellipse cx="32" cy="41" rx="6.6" ry="5" fill="#fbe2a8"/><path d="M29 36.6h6l-3 3.4Z" fill="#5a2e1a"/>` +
        `<path d="M32 40v2.4M32 42.4Q29.6 44.6 27.6 43.4M32 42.4Q34.4 44.6 36.4 43.4" fill="none" stroke="#5a2e1a" stroke-width="1.1" stroke-linecap="round"/>` +
        `<ellipse cx="27.4" cy="31.4" rx="1.5" ry="1.2" fill="#3a1d10"/><ellipse cx="36.6" cy="31.4" rx="1.5" ry="1.2" fill="#3a1d10"/>`;
    })() },
    { id: 'horse', bg: ['#7a58aa', '#2c1b45'], d:
      `<path d="M21 64C21 48 23 37 27.4 28.6 30.8 21.6 35 15.6 40 12.4L42 6 45.2 12C50.4 15 53.4 20.4 54.4 26.4 55.4 31 56.4 36.2 54.2 40.2 52 43.4 47.8 43.2 46 41 44 38.8 41.8 38 39.8 39.4 36.6 41.6 35.4 47 35.4 64Z" fill="#f3e7cf"/>` +
      `<path d="M27.4 28.6C30.8 21.6 35 15.6 40 12.4 36 18.6 33 25.6 32 34.4 30.4 43 30 52 31 64H22.6C22.6 48 24 37 27.4 28.6Z" fill="#b48a4e"/>` +
      `<circle cx="45" cy="23.4" r="1.7" fill="#1a120d"/><ellipse cx="52.4" cy="36.8" rx="1.2" ry=".9" fill="#7a6648"/><path d="M41 31.4C44 33.6 48 34.4 52 33" fill="none" stroke="#d8c6a2" stroke-width="1.2"/>` },
    { id: 'wolf', bg: ['#66798a', '#232c36'], d:
      `<path d="M13.6 17L24 26.4C28 24.4 36 24.4 40 26.4L50.4 17 49.2 34.6C49.2 44.6 40.4 54.4 32 56.4 23.6 54.4 14.8 44.6 14.8 34.6Z" fill="#c9d1d8"/>` +
      `<path d="M16.6 21.4L23 27 19 31.6ZM47.4 21.4L41 27 45 31.6Z" fill="#8c98a3"/>` +
      `<path d="M24.6 38.6C27 44 30 46.6 32 46.6S37 44 39.4 38.6C37 41.4 34.6 42 32 42S27 41.4 24.6 38.6Z" fill="#eef1f4"/><path d="M25 40C27 47 29.6 52 32 52S37 47 39 40C36 44.6 34 46 32 46S28 44.6 25 40Z" fill="#eef1f4"/>` +
      `<ellipse cx="32" cy="45" rx="3.2" ry="2.2" fill="#232c36"/><path d="M25 33.4L30 34.6 25.6 36Z M39 33.4L34 34.6 38.4 36Z" fill="#f2c14e"/><path d="M26.4 32.6L30.4 33.8M37.6 32.6L33.6 33.8" stroke="#232c36" stroke-width="1"/>` },
    { id: 'swords', bg: ['#3a4c60', '#111a24'], d: (() => {
      const one = `<path d="M17.6 50C25.6 36 36 22 51 9.6 45 22 36.6 34.4 21.6 52.6Z" fill="#e9eef2"/><path d="M19.6 51.4C27 38.6 37 25 49 12.8" fill="none" stroke="#aab6c0" stroke-width=".9"/>` +
        `<path d="M13 45.4L25.2 55" stroke="#e2b04a" stroke-width="3.2" stroke-linecap="round"/><path d="M19.4 50.4L12.2 58.6" stroke="#6b3a1f" stroke-width="3.6" stroke-linecap="round"/><circle cx="11.4" cy="59.4" r="2.3" fill="#e2b04a"/>`;
      return one + `<g transform="translate(64 0) scale(-1 1)">${one}</g>`;
    })() },
    { id: 'shield', bg: ['#2f8a78', '#0f3a32'], d:
      `<circle cx="32" cy="33" r="21" fill="#a8692f" stroke="#e2b04a" stroke-width="3.2"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<path d="M${(32 + Math.cos(a) * 6).toFixed(1)} ${(33 + Math.sin(a) * 6).toFixed(1)}L${(32 + Math.cos(a) * 19).toFixed(1)} ${(33 + Math.sin(a) * 19).toFixed(1)}" stroke="#7a4a1f" stroke-width="1.6"/>`; }).join('') +
      [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = (i + 0.5) / 8 * Math.PI * 2; return `<circle cx="${(32 + Math.cos(a) * 16.4).toFixed(1)}" cy="${(33 + Math.sin(a) * 16.4).toFixed(1)}" r="1.3" fill="#e2b04a"/>`; }).join('') +
      `<circle cx="32" cy="33" r="6.4" fill="#e2b04a"/><circle cx="30.4" cy="31.4" r="2" fill="#f7dc8c"/>` },
    { id: 'tower', bg: ['#93734f', '#3b2a18'], d:
      `<path d="M8 58h48v6H8z" fill="#5a4228"/><path d="M21.6 24h20.8l1.6 34H20z" fill="#efe1c4"/><path d="M19 17.4h4.6v-4.8h4.2v4.8h8.4v-4.8h4.2v4.8H45v7.2H19z" fill="#e2d1ae"/>` +
      `<path d="M27.6 58V48.6a4.4 4.4 0 0 1 8.8 0V58z" fill="#3b2a18"/><path d="M31 31h2v7h-2z" fill="#3b2a18"/><path d="M24 40h16" stroke="#cdb98f" stroke-width="1"/>` +
      `<path d="M32 12.6V3" stroke="#3b2a18" stroke-width="1.4"/><path d="M32.6 3.4L42 6.2 32.6 9Z" fill="#c8402f"/>` },
    { id: 'sun', bg: ['#f3a43c', '#b4441c'], d:
      `<circle cx="32" cy="30" r="11" fill="#fff1c2"/><circle cx="32" cy="30" r="15" fill="#fff1c2" opacity=".25"/>` +
      `<path d="M0 45C14 37 25 43 36 41S54 35 64 39V64H0Z" fill="#8a3412"/><path d="M0 53C16 47 30 55 44 51 52 49 58 49 64 51V64H0Z" fill="#4a1c0a"/>` +
      `<path d="M10 20q3-3 6 0q3-3 6 0" fill="none" stroke="#7a2e10" stroke-width="1.3" stroke-linecap="round"/>` },
    { id: 'palm', bg: ['#3fb0a4', '#16514b'], d:
      `<ellipse cx="32" cy="58" rx="22" ry="6" fill="#e9cf8f"/><path d="M31 57C30 46 31.6 34 35 24" fill="none" stroke="#8a5a2b" stroke-width="4.2" stroke-linecap="round"/>` +
      `<path d="M31.6 52h3.6M31 46h3.8M31.2 40h3.6M32.2 34h3.4" stroke="#6b4220" stroke-width="1.1"/>` +
      `<path d="M35 24C28 17 18 17 12 23 20 21 27 22 35 24ZM35 24C31 15 33 8 39 5 37 12 37 18 35 24ZM35 24C42 16 51 16 56 21 48 20 42 21 35 24ZM35 24C43 24 50 29 52 36 46 30 41 27 35 24ZM35 24C28 25 21 30 19 37 25 31 30 27 35 24Z" fill="#2e8a3e"/>` +
      `<circle cx="33.4" cy="26.4" r="2" fill="#5a3a1a"/><circle cx="36.6" cy="26.8" r="2" fill="#5a3a1a"/>` },
    { id: 'lamp', bg: ['#8a4ab3', '#2e1340'], d:
      `<path d="M12.6 40.6C18 34.6 29 34 37.6 37.6L51.6 31.6C48.4 38.4 45.6 43.4 38.6 46.4 30 50 19.6 48.4 12.6 40.6Z" fill="#f2c14e"/>` +
      `<path d="M21 36.4C22 30.6 26 28.4 29.4 28.4S36.8 30.6 37.8 36.4Z" fill="#e0a93b"/><circle cx="29.4" cy="27" r="2.2" fill="#f2c14e"/><path d="M13 40.6C8 39.4 6.6 33.6 10.4 31.6 13 30.4 15.6 33 16 36" fill="none" stroke="#e0a93b" stroke-width="2.4"/>` +
      `<path d="M24 50h12l2 4H22z" fill="#c9922a"/><path d="M52.4 30.6C50.6 26.6 51.4 22.4 54 19.6 55.4 23 57 26.6 54.6 30.6Z" fill="#ffb347"/><path d="M53.4 29.6C52.6 27.6 53 25.6 54.2 24.2 54.8 26 55.4 27.8 54.4 29.6Z" fill="#fff1c2"/>` },
    { id: 'compass', bg: ['#2a6aa1', '#0d2640'], d:
      `<circle cx="32" cy="32" r="21" fill="#f4ead6" stroke="#e2b04a" stroke-width="3"/><circle cx="32" cy="32" r="16.4" fill="none" stroke="#c9b48a" stroke-width="1"/>` +
      `<path d="M32 13L35.4 32 32 51 28.6 32Z" fill="#30455c"/><path d="M32 13L35.4 32H28.6Z" fill="#c8402f"/><path d="M13 32L32 28.6 51 32 32 35.4Z" fill="#7d8c9c"/><circle cx="32" cy="32" r="2.4" fill="#e2b04a"/>` },
    { id: 'coin', bg: ['#45a05a', '#174323'], d:
      `<circle cx="32" cy="32" r="20" fill="#f2c14e" stroke="#c9922a" stroke-width="3"/><circle cx="32" cy="32" r="14.6" fill="none" stroke="#c9922a" stroke-width="1.4" stroke-dasharray="1.6 1.8"/>` +
      [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="32" cy="25.4" rx="2.6" ry="6.4" fill="#e0a93b" transform="rotate(${i * 60} 32 32)"/>`).join('') + `<circle cx="32" cy="32" r="3" fill="#c9922a"/>` },
    { id: 'crown', bg: ['#a8293c', '#4a0d18'], d:
      `<path d="M13.6 44L15.6 21.6 24 32 32 17.4 40 32 48.4 21.6 50.4 44Z" fill="#f2c14e"/><path d="M13 44h38v6.6H13z" fill="#e0a93b"/>` +
      `<circle cx="15.6" cy="21" r="2.4" fill="#f7dc8c"/><circle cx="32" cy="16.6" r="2.6" fill="#f7dc8c"/><circle cx="48.4" cy="21" r="2.4" fill="#f7dc8c"/>` +
      `<circle cx="22" cy="47.3" r="2" fill="#2a9df4"/><circle cx="32" cy="47.3" r="2.4" fill="#c0392b"/><circle cx="42" cy="47.3" r="2" fill="#2fa36b"/><path d="M32 29.6l3 4.4-3 4.4-3-4.4z" fill="#c0392b"/>` },
    { id: 'ship', bg: ['#3293d1', '#0f3a5f'], d:
      `<path d="M30.4 9.6V42" stroke="#5a3a1a" stroke-width="1.8"/><path d="M31.6 10.6C41 18 48 28 50.6 38.6L22.4 38.6C27.4 31 30.4 22 31.6 10.6Z" fill="#f4ead6"/><path d="M31.6 10.6C36 22 37.4 30 37.4 38.6" fill="none" stroke="#d8c7a3" stroke-width="1"/>` +
      `<path d="M10.6 41.4H53.4C51.4 48 45 52.6 37 52.6H23.4C17.6 51 13 47.4 10.6 41.4Z" fill="#7a4a24"/><path d="M13 44.6H51.6" stroke="#a8692f" stroke-width="1.2"/>` +
      `<path d="M4 57q4-3 8 0t8 0 8 0 8 0 8 0 8 0 8 0" fill="none" stroke="#bfe3f7" stroke-width="1.8" stroke-linecap="round"/>` },
    { id: 'scorpion', bg: ['#de8a2e', '#6a3208'], d:
      `<g fill="#2a1408" stroke="#2a1408" stroke-linecap="round">` +
      `<path d="M25 33L16 29M25 37L14 37M26 41L15 45M27 44L19 51M39 33L48 29M39 37L50 37M38 41L49 45M37 44L45 51" stroke-width="1.8" fill="none"/>` +
      `<path d="M27.6 30L22 22.6M36.4 30L42 22.6" stroke-width="2.6" fill="none"/><path d="M22 22.6C17.6 21 16.4 16.4 19.6 14 19.4 17.4 21.4 18.6 23.6 18.4 23.8 20.4 23.4 21.8 22 22.6Z" stroke-width="0"/><path d="M42 22.6C46.4 21 47.6 16.4 44.4 14 44.6 17.4 42.6 18.6 40.4 18.4 40.2 20.4 40.6 21.8 42 22.6Z" stroke-width="0"/>` +
      `<ellipse cx="32" cy="32.6" rx="6.4" ry="5.2" stroke-width="0"/><ellipse cx="32" cy="40.4" rx="7" ry="5.6" stroke-width="0"/><ellipse cx="32" cy="47.6" rx="5.6" ry="4" stroke-width="0"/>` +
      `<path d="M32 50.6C34 56.6 42 58.6 46.6 53.6 51 48.6 50 40.6 46.4 36.6" stroke-width="3.6" fill="none"/><path d="M46.4 36.6L43.6 31.6 49.4 34.6Z" stroke-width="0"/></g>` }
  ];
  const AVI = {}; AV.forEach((a, i) => { AVI[a.id] = i; });
  const hash = s => { let h = 7; s = String(s || ''); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const avId = (id, uid) => (id && AVI[id] != null ? id : AV[hash(uid) % 8].id);
  function avatar(id, uid, cls) {
    const a = AV[AVI[avId(id, uid)]], g = 'avg-' + a.id;
    return `<svg class="av${cls ? ' ' + cls : ''}" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${g}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${a.bg[0]}"/><stop offset="1" stop-color="${a.bg[1]}"/></radialGradient><clipPath id="avclip"><circle cx="32" cy="32" r="32"/></clipPath></defs><circle cx="32" cy="32" r="32" fill="url(#${g})"/><g clip-path="url(#avclip)">${a.d}</g></svg>`;
  }

  // ---------- achievements: four tiers each (bronze, silver, gold, diamond)
  const st = (S, k) => (S.stats && S.stats[k]) || 0;
  const ACH = [
    { k: 'quests', ic: 'scroll', tiers: [10, 40, 100, 250], v: S => (S.quest || 0) + (S.sideDone || 0) },
    { k: 'trades', ic: 'camel', tiers: [5, 25, 100, 400], v: S => st(S, 'trades') },
    { k: 'profit', ic: 'r2', tiers: [2000, 20000, 100000, 500000], v: S => st(S, 'profit') },
    { k: 'builds', ic: 'main', tiers: [20, 80, 250, 700], v: S => st(S, 'builds') },
    { k: 'trained', ic: 'barracks', tiers: [50, 500, 3000, 15000], v: S => st(S, 'trained') },
    { k: 'baseRaids', ic: 'atk', tiers: [5, 25, 100, 300], v: S => st(S, 'baseRaids') },
    { k: 'cvRaids', ic: 'dust', tiers: [3, 15, 50, 150], v: S => st(S, 'cvRaids') },
    { k: 'hijacks', ic: 'leader', tiers: [1, 5, 20, 60], v: S => st(S, 'hijacks') },
    { k: 'spies', ic: 'spy', tiers: [5, 25, 100, 300], v: S => st(S, 'spies') },
    { k: 'conquests', ic: 'gov', tiers: [1, 3, 10, 25], v: S => st(S, 'conquests') },
    { k: 'pAtks', ic: 'atk', tiers: [10, 25, 50, 100], v: S => st(S, 'pAtks') },
    { k: 'looted', ic: 'bag', tiers: [5000, 50000, 250000, 1000000], v: S => st(S, 'looted') },
    { k: 'points', ic: 'pw', tiers: [650, 2200, 5600, 9800], v: (S, G) => G.points(S) },
    { k: 'days', ic: 'clock', tiers: [3, 7, 30, 100], v: S => S.days || 1 }
  ];
  const tierOf = (a, v) => a.tiers.reduce((n, x) => (v >= x ? n + 1 : n), 0);
  const achState = (S, G) => ACH.map(a => { const v = Math.floor(a.v(S, G) || 0), tr = tierOf(a, v); return { k: a.k, ic: a.ic, v, tier: tr, next: tr < 4 ? a.tiers[tr] : null, need: tr ? a.tiers[tr - 1] : a.tiers[0] }; });
  const achPub = (S, G) => { const o = {}; for (const a of achState(S, G)) if (a.tier) o[a.k] = a.tier; return o; };

  // ---------- chat filter (Turkish + English), whole words, with common ways of hiding them
  const ROOTS = ['amına', 'amina', 'amcık', 'amcik', 'orospu', 'orosbu', 'siktir', 'sikerim', 'sikeyim', 'sikim', 'sikik', 'sikis', 'sikiş', 'yarrak', 'yarak', 'yarram', 'taşak', 'tasak', 'kahpe', 'pezevenk', 'pezeveng', 'ibne', 'gavat', 'yavşak', 'yavsak', 'sürtük', 'surtuk', 'kaltak', 'şerefsiz', 'serefsiz', 'puşt', 'pust', 'dalyarak', 'ananı', 'anani', 'ananın', 'avradını', 'avradini', 'göt', 'piç', 'gerizekal', 'fuck', 'fuk', 'shit', 'bitch', 'cunt', 'asshole', 'bastard', 'whore', 'slut', 'nigg', 'faggot', 'retard', 'motherf'];
  const EXACT = ['aq', 'amk', 'amq', 'mk', 'oç', 'oc', 'sik', 'dick', 'fag', 'fck', 'fuk'];
  const SAFE = ['götür', 'gotur', 'sikke', 'sikayet', 'sikil', 'sikinti', 'sikic', 'sikist', 'sikisik', 'sikma', 'sikca', 'sikl', 'pustu', 'yarakt', 'ibnel', 'shitake', 'piçel', 'pice', 'picnic', 'picture'];
  const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
  const norm = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLocaleLowerCase('tr').replace(/[013457@$!]/g, c => LEET[c]).replace(/[^\p{L}]/gu, '');
  const squeeze = w => w.replace(/(\p{L})\1+/gu, '$1');
  function badWord(w) {
    const n = norm(w); if (!n) return false;
    const forms = [n, squeeze(n)];
    if (SAFE.some(s => n.startsWith(s))) return false;
    return forms.some(f => EXACT.includes(f) || ROOTS.some(r => f.startsWith(r)));
  }
  const clean = txt => String(txt == null ? '' : txt).replace(/[^\s]+/g, w => (badWord(w) ? w[0] + '*'.repeat(Math.max(2, w.length - 1)) : w));
  const bad = txt => String(txt == null ? '' : txt).split(/\s+/).some(badWord);

  root.KSOC = { AV, avatar, avId, ACH, achState, achPub, tierOf, clean, bad };

  // ---------- texts
  Object.assign(L.tr, {
    'err.sameip': 'Bu oyuncuyla son 30 günde aynı internet bağlantısını (aynı Wi-Fi ya da aynı hat) kullandınız. Bu yüzden birbirinize saldıramaz, destek ya da takas gönderemezsiniz. Ayrı kişiyseniz Hata bildir\'den yazın, onaylanınca bu engel kalkar.', 'err.server': 'Sunucu bunu yapamadı, tekrar dene.', 'err.bad': 'Sunucu bu isteği kabul etmedi.', 'err.noPlayer': 'Bu adla bir oyuncu yok.',
    introSet: 'Açılış animasyonu', introOn: 'Açık', introOff: 'Kapalı', accFacebook: 'Facebook hesabı', accDel: 'Hesabımı sil', accDelS: 'Hesabın kalıcı olarak silinir, köylerin haydut köyü olur', accDelQ: 'Hesabın, kaynakların, askerlerin, raporların ve mesaj kutun kalıcı olarak silinir. Köylerin, verdiğin isimler silinerek haydut köyü olur. Bu geri alınamaz. Emin misin?', accDelYes: 'Evet, hesabımı sil', accDeleted: 'Hesabın silindi.',
    // new layout: tabs, menu and account
    'nav.menu': 'Menü', 'nav.home': 'Köy', 'nav.account': 'Hesap', 'nav.profile': 'Profil', menuT: 'Menü', mEdit: 'Düzenle', mEditDone: 'Bitti', mEditHint: 'Yerlerini değiştirmek istediğin iki simgeye sırayla dokun. Bitince "Bitti"ye bas.', mReset: 'İlk sıraya dön', mResetDone: 'Menü ilk sırasına döndü',
    'mn.main': 'Ana Han', 'mn.recruit': 'Asker topla', 'mn.rally': 'Ordugâh', 'mn.mail': 'Mesajlar', 'mn.reports': 'Raporlar', 'mn.clan': 'Ocak', 'mn.chat': 'Ocak sohbeti', 'mn.inc': 'Gelen saldırılar', 'mn.rank': 'Sıralama', 'mn.profile': 'Profil', 'mn.overview': 'Genel bakış', 'mn.market': 'Pazar',
    'mn.trade': 'Kervan seferi', 'mn.ledger': 'Kervan defteri', 'mn.gemx': 'Sarraf', 'mn.mass': 'Toplu işlemler', 'mn.sim': 'Simülatör', 'mn.marks': 'Harita işaretleri', 'mn.castle': 'Ocak kalesi', 'mn.dip': 'Diplomasi', 'mn.book': 'Kitapçık', 'mn.bug': 'Hata bildir', 'mn.settings': 'Ayarlar', 'mn.world': 'Dünya haberleri', supOwnT: 'Köylerime destek gönder', supFrom: 'Hangi köyden gitsin?', supFromOne: 'Gönderen köy: {n}', renB: '{n} adını değiştir', renHint: 'Köyün adını değiştirmek için yanındaki kaleme dokun. Ad en fazla 24 harf olur ve haritada herkese görünür.', uHomeT: 'Bu köyde', uHomeTot: 'Köyde {h} · dışarıdakilerle toplam {n}',
    recS: 'bütün eğitim binaları', recNo: 'Henüz kurulmadı: {b}', rallyS: 'askerler ve seferler', rallyMap: 'Haritadan hedef seç', rallyHint: 'Saldırı ve destek göndermek için haritada bir köye ya da kervana dokun.',
    accNoName: 'İsimsiz oyuncu', accRank: '{n}. sırada', accVils: '{n} köy', accGemsH: 'Mücevher ve Premium', accGemsL: 'Mücevherler', accBal: 'Bakiye: {n}', accShopS: 'Mücevher paketleri', accPasif: 'Pasif', accGemxS: 'Hammaddeyi mücevhere çevir',
    accAccH: 'Hesap', accLogin: 'Hesap ve giriş', accClock: 'saat ve bağlantı', accSetH: 'Ayarlar', accSetS: 'Dil, rehber, duyuru, yeni oyun', accUpdS: 'Son 5 güncelleme', accHelpH: 'Yardım', accBugS: 'Yöneticiye yaz', accLegalH: 'Yasal', lgPriv: 'Gizlilik politikası', lgPrivS: 'Hangi bilgiler tutulur, nasıl silinir', lgTerms: 'Kullanım şartları', lgTermsS: 'Oyunun kuralları, sanal eşyalar ve reklamlar', lgDel: 'Hesap silme', lgDelS: 'Hesabını ve bilgilerini silmenin yolları', lgMail: 'Destek e-postası',
    // incoming tags, report sharing, map marks and filter, mass actions, night bonus
    itagT: 'Etiket', itagPh: 'Kendi notun (ör. 2. dalga)', itagDel: 'Etiketi kaldır', itagHint: 'Etiketler sadece senin telefonunda görünür; saldırı listesinde hangisinin ne olduğunu ayırmana yarar.', itagSaved: 'Etiket kaydedildi', itagRemoved: 'Etiket kaldırıldı',
    'itag.gov': 'Vali', 'itag.fake': 'Sahte', 'itag.clear': 'Temizlik', 'itag.spy': 'Çaşıt', 'itag.big': 'Büyük ordu',
    incShare: 'Ocağa bildir', incShareMsg: '⚔ Saldırı geliyor: {from} · {b} → {to} · varış {t}', incShared: 'Ocak sohbetine yazıldı',
    nightT: 'Karanlık himayesi', nightOn: 'şu an etkin', nightOff: 'şu an etkin değil', nightNow: 'Karanlık himayesi şu an etkin: oyuncu köylerinin savunması 2 kat sayılıyor.', nightInc: 'Bu saldırı karanlık himayesi saatinde varıyor: savunman 2 kat sayılacak.', nightWarn: 'Varış karanlık himayesi saatine (00:00–08:00) denk geliyor: hedefin savunması 2 kat sayılacak.', nightSim: 'Karanlık himayesi', offL: 'kapalı',
    nightRep: 'Saldırı karanlık himayesi saatinde vardı: savunma 2 kat sayıldı.', nightRepD: 'Karanlık himayesi sayesinde savunman 2 kat sayıldı.', nightRepS: 'Karanlık himayesi vardı: savunma 2 kat sayıldı.',
    repShare: 'Ocağa paylaş', repShareMsg: '📜 Rapor: {s}', repShared: 'Rapor ocak sohbetinde paylaşıldı', srepOpen: 'Raporu açmak için dokun', srepBy: '{n} paylaştı', srepGone: 'Bu mesaj artık sohbette yok.', srepBad: 'Bu rapor açılamadı.',
    srepSpyFail: 'Çaşıtlar yakalandı, bilgi gelmedi.', srepBld: 'Binalar', srepConq: 'Köy fethedildi!', srepAttWon: 'Saldıran kazandı', srepDefWon: 'Savunan kazandı', srepGo: 'Haritada göster ({x}|{y})',
    'rp.ship': 'Kaynaklar ulaştı · {n}', shipText: 'Katır ve develer kaynakları {n} köyüne bıraktı ve geri dönüyor.', shipGone: 'Hedef köy artık senin değil; kaynaklar geri dönüyor.', shipGot: 'Teslim edilen', shipBack: 'Geri getirilen', shipFull: 'Depoda yer kalmadığı için bir kısmı geri dönüyor.',
    mkT: 'Haritada işaretle', 'mk.1': 'Hedef', 'mk.2': 'Dikkat', 'mk.3': 'Dost', 'mk.4': 'Mavi', 'mk.5': 'Mor', mkNotePh: 'Not (isteğe bağlı)', mkDel: 'İşareti kaldır', mkSaved: 'İşaret kaydedildi', mkRemoved: 'İşaret kaldırıldı', mkList: 'İşaretlerim ({n})', mkNone: 'Henüz işaret yok. Bir köye dokunup aşağıdan renk seçebilirsin.',
    mapfT: 'Harita filtresi', mapfS: 'Haritada neyin görüneceğini seç. Kendi köylerin hep görünür.', mapfReset: 'Hepsini göster',
    'mapf.ai': 'Haydut köyleri', 'mapf.pl': 'Diğer oyuncular', 'mapf.clan': 'Ocağım ve dostlar', 'mapf.en': 'Hasımlar', 'mapf.cv': 'Kervanlar', 'mapf.mk': 'Sadece işaretliler',
    'mapfH.ai': 'Bilgisayarın yönettiği köyler', 'mapfH.pl': 'Ocaksız ya da başka ocaktaki oyuncular', 'mapfH.clan': 'Ocak arkadaşların, müttefik ve ahitli ocaklar', 'mapfH.en': 'Hasım ocaklar ve savaştaki ocaklar', 'mapfH.cv': 'Başkalarının kervanları (seninkiler hep görünür)', 'mapfH.mk': 'Açıkken sadece işaret koyduğun köyler görünür',
    massOpen: 'Toplu işlemler', shipOpen: 'Köylerime kaynak gönder', massT: 'Toplu işlemler', massS: '{n} köy', massRec: 'Toplu asker', massRes: 'Kaynak gönder',
    massHome: 'Köyde {n}', massQ: 'sırada {n}', massPer: 'tanesi', massEach: 'Her köye', massFill: 'Doldur', massGo: 'Hepsini eğit', massHint: 'Her köy kendi kaynağıyla ve kendi binasında eğitir. "Doldur" her köye yazdığın sayıyı, yetmeyen köye de basabildiği kadarını yazar.',
    massTot: '{n} birlik · {v} köy', massEmpty: 'Köylerin yanına kaç tane basılacağını yaz.', massDone: '{n} köyde eğitim başladı', massFail: '{n} köyde yetmedi',
    shipOne: 'Kaynak göndermek için en az iki köyün olmalı.', shipTo: 'Kaynakların gideceği köy', shipRoom: 'Hedef depoda boş yer', shipCapL: '{n} taşır', shipGo: 'Gönder', shipAll: 'Hepsini gönder',
    shipHint: 'Kaynakları köylerindeki katır ve develer taşır; önce hızlı olan katırlar kullanılır. Hayvanlar teslim edince boş döner. Depoya sığmayan kısım geri gelir.',
    shipTot: '{v} köyden gidecek', shipEmpty: 'Bir köyün kutularına miktar yaz ya da "En çok"a bas.', shipSent: '{n} sevkiyat yola çıktı · varış {t}',
    'err.shipNone': 'Gönderilecek miktarı yaz', 'err.shipCap': 'Hayvanlar yetmiyor (en çok {n} taşır)', 'err.shipTo': 'Sadece kendi köylerine gönderebilirsin',
    'mv.ship': 'Kaynak sevkiyatı',
    fTab: 'Forum', fGen: 'Genel', fT: 'Ocak forumu', fIntro: 'Konular kalıcıdır: planlar, savunma düzeni, kurallar burada durur. Sohbet akıp gider, forum kalır. Moderatörler bölüm açar, konuları sabitler ve kilitler; gizli bölümleri sadece yetkisi olanlar görür.',
    fSecs: 'Bölümler', fSecEdit: 'Bölümü düzenle', fHidden: 'Gizli bölüm', fHiddenD: 'Sadece gizli forum yetkisi olanlar, moderatörler ve liderler görür.', fDelSure: 'Evet, sil', fSecDel: 'Bölümü sil',
    fPosts: '{n} mesaj', fLast: 'son: {n}', fNone: 'Bu bölümde henüz konu yok.', fNew: 'Yeni konu', fTitle: 'Başlık', fText: 'Mesaj', fNewBtn: 'Konuyu aç',
    fSecAdd: 'Bölüm ekle', fSecPh: 'Bölüm adı (ör. Savunma)', fSecAddBtn: 'Bölümü ekle', fThreads: '{n} konu', fNewN: '{n} yeni', fGone: 'Bu konu artık yok.',
    fUnpin: 'Sabitlemeyi kaldır', fPin: 'Sabitle', fUnlock: 'Kilidi aç', fLock: 'Kilitle', fMove: 'Taşı', fThDel: 'Konuyu sil', fEdited: 'düzenlendi', fEdit: 'Düzenle', fDel: 'Sil',
    fLocked: 'Bu konu kilitli: sadece moderatörler yazabilir.', fReply: 'Cevap yaz', fAttach: 'Rapor ekle', fAttachS: 'Mesajına bir raporunu ekle', fAttachNone: 'Eklenebilecek rapor yok (saldırı, çaşıt ve savunma raporları eklenir).',
    fThGone: 'Konu silindi.', fSecGone: 'Bölüm ve içindeki konular silindi.', fLoading: 'Yükleniyor…',
    'err.fEmpty': 'Başlık ve mesaj boş olamaz.', 'err.fLocked': 'Bu konu kilitli.', 'err.fMax': 'En fazla 12 bölüm açılabilir.', 'err.notFounder': 'Bunu sadece ocağın kurucusu yapabilir.',
    repFwd: 'Oyuncuya ilet', repFwdMsg: 'Sana bir rapor iletiyorum: {s}', repFwdOk: 'Rapor {n} oyuncusuna iletildi.', rfNote: 'Not (isteğe bağlı)', rfName: 'Oyuncu adı', rfPick: 'Ocak arkadaşların ve yazıştıkların',
    rights: 'Yetkiler', rightsHint: 'Kurucu ve liderler üyelere yetki ve unvan verir. Lider yetkisini sadece kurucu verir ve alır.', rFounder: 'Kurucu', myRights: 'Yetkilerin',
    'r.L': 'Lider', 'r.d': 'Diplomasi', 'r.i': 'Üye alma', 'r.k': 'Üye çıkarma', 'r.c': 'Çağrı', 'r.f': 'Forum moderatörü', 'r.g': 'Gizli forum', 'r.p': 'Ocak profili', 'r.e': 'Kale ve konvoy',
    'rd.L': 'Bütün yetkiler: üyelere yetki ve unvan da verir.', 'rd.d': 'Müttefik, ahitli ve hasım ocakları belirler, savaş ilan eder.', 'rd.i': 'Davet gönderir, başvuruları kabul ve ret eder.', 'rd.k': 'Üyeleri ocaktan çıkarır.',
    'rd.c': 'Bütün ocağa tek mesajla yazar.', 'rd.f': 'Bölüm açar ve siler, konuları sabitler, kilitler, taşır, siler, mesajları düzenler.', 'rd.g': 'Gizli forum bölümlerini görür ve yazar.', 'rd.p': 'Ocak açıklamasını ve açık/kapalı ayarını değiştirir.', 'rd.e': 'Ocak kalesini kurar ve yükseltir, bonusları seçer, ocak konvoyu başlatır.',
    rTitle: 'Unvan', rTitlePh: 'ör. Savunma komutanı', rSaved: 'Yetkiler kaydedildi.', crGone: 'Bu oyuncu artık ocakta değil.',
    spyBack: 'Dönecek çaşıt', spyAllDie: 'Hepsi ölür: en az {n} çaşıt gönder (köydeki çaşıtların 1,5 katından fazlası).', spySees1: 'Dönenler köydeki birlikleri görür.', spySees2: 'Dönenler birlikleri ve kaynakları görür.', spySees3: 'Dönenler birlikleri, kaynakları ve binaları görür.', spySees4: 'Dönenler her şeyi, dışarıdaki birlikleri de görür.',
    spyNoRes: 'Kaynakları görmek için çaşıtların en az yarısı dönmeli.', spyNoBld: 'Binaları, suru ve refahı görmek için çaşıtların en az %70\'i dönmeli.',
    spyLossText: '{n} çaşıt gönderdin: {l} tanesi köydeki çaşıtlara yakalandı, {k} tanesi döndü (köyde {e} çaşıt vardı).', spyDieText: 'Gönderdiğin {n} çaşıtın hepsi yakalandı. Hiçbiri dönmediği için köy hakkında hiçbir şey öğrenemedin.',
    'rp.spied': 'Köyün gözetlendi · {from}', 'rp.spiedNo': 'Çaşıtlar yakalandı · {from}',
    spiedText: '{from} oyuncusu {b} köyüne {n} çaşıt gönderdi; senin çaşıtların {l} tanesini yakaladı.', spiedDead: 'Köydeki {e} çaşıttan {n} tanesi bu karşılaşmada öldü.', spiedNoDead: 'Köydeki çaşıtlarından hiçbiri ölmedi.', spiedDeadSup: 'Bu karşılaşmada oradaki çaşıtlarından {n} tanesi öldü.', spyDlText: 'Köydeki {e} çaşıttan {n} tanesini senin çaşıtların öldürdü.', spiedNone: 'Hepsi yakalandı: hiçbir şey göremediler.',
    spiedSaw1: 'Kaçanlar köydeki birliklerini gördü.', spiedSaw2: 'Kaçanlar birliklerini ve kaynaklarını gördü.', spiedSaw3: 'Kaçanlar birliklerini, kaynaklarını ve binalarını gördü.', spiedSaw4: 'Kaçanlar her şeyi, dışarıdaki birliklerini de gördü.',
    spiedTip: 'Köyündeki her çaşıt, gelen bir buçuk çaşıtı durdurur: köyünü gözlerden saklamak için gelenlerin üçte ikisinden fazla çaşıt tut.',
    'mv.scav': 'Yaylakta · {n}', rtU: 'Birlikler', rtS: 'Yaylak', svS: 'yaylak',
    'sv.0': 'Tembel toplayıcılar', 'sv.1': 'Mütevazı taşıyıcılar', 'sv.2': 'Becerikli toplayıcılar', 'sv.3': 'Büyük toplayıcılar',
    svIntro: 'Köyde boş duran askerlerini yaylağa gönder, çevreden kaynak toplasınlar. Kimse onlara saldıramaz; dönünce erzak, malzeme ve altını yaklaşık eşit getirirler. Getirdikleri, taşıma güçlerinin seçeneğin payı kadarıdır: %10, %25, %50, %75. Pay büyüdükçe sefer uzar.',
    svHint: 'Dört seçenek aynı anda çalışabilir ama biri bitmeden aynısı tekrar başlatılamaz. Sefer geri çağrılamaz; dışarıdaki askerler köyü savunmaz ve çaşıtlar onları köyde görmez. Ambara sığmayan kaynak Hazine\'ye girer, oraya da sığmazsa kaybolur. Mızraklı, yeniçeri, baltacı, kemankeş, akıncı ve sipahi gidebilir.',
    svLocked: 'Bu seçenek bu köyde henüz açılmadı. Bir kez açılınca hep açık kalır.', svCost: 'Açma bedeli', svUt: 'Açılma süresi', svOpen: 'Seçeneği aç',
    svNoRes: 'Açmak için kaynak yetmiyor.', svPrev: 'Önce {n} seçeneğini aç.', svOpening: 'Açılıyor', svBack: 'Dönüş', svHaul: 'Getirecekleri',
    svAll: 'Tümü', svGo: 'Toplamaya gönder', svNoUnits: 'Köyde toplamaya gidebilecek asker yok.', svPick: 'Kaç asker gideceğini yaz: getirecekleri ve süre burada görünür.',
    svDur: 'Süre ve dönüş', svUnits: 'Giden birlikler', svOpened: '{n} açılıyor: {t} sonra hazır.', svSent: 'Askerler yaylağa çıktı, {t}\'de dönecekler.',
    'rp.scav': 'Yaylaktan dönüş · {n}', 'rpb.scav': '{b} köyünün askerleri {n} seferinden döndü.',
    'err.scvHave': 'Bu seçenek zaten açık.', 'err.scvPrev': 'Önce bir önceki seçeneği aç.', 'err.scvLocked': 'Bu seçenek henüz açık değil.', 'err.scvBusy': 'Bu seçenek zaten çalışıyor; askerler dönünce yeniden gönderebilirsin.',
    incBanner: '{n} saldırı', incAll: 'Bütün gelen saldırılar ({n})', incLike: '{u} hızında', incT: 'Gelen saldırılar ({n})', incS: 'Köy köy, varış sırasına göre', incCv: 'Kervanlarına gelenler', incHint: 'Bir saldırıya dokununca ayrıntısı açılır. Gelen birliklerin sayısı da türü de görünmez (çaşıtlar da saldırı gibi görünür); ne geldiğini kendin hesaplayıp saldırıya kendi etiketini koyabilirsin.', incNoKind: 'Oyun ne geldiğini söylemez: çaşıt mu, hafif bir yoklama mı, ordu mu, Valili bir fetih mi; uzaklığa ve varış saatine bakıp kendin hesaplayabilirsin.',
    incOne: 'Gelen saldırı', incGone: 'Bu saldırı vardı ya da geri çekildi.', incFromP: 'Saldıran', incFromB: 'Saldıranın köyü', incTo: 'Hedef', incFields: '{n} kare', incLeft: 'Yola çıkış', incRemain: 'Kalan süre', incSlowest: 'Bu hızla gelen en yavaş birim: {u}', incSlowestHint: 'Ordu içindeki en yavaş birimin hızıyla gelir. Vali hızındaysa köyünü fethetmeye geliyor olabilir.', incCvHint: 'Kervanına gelen saldırının hızı, kervanın yolunu kestiği için hesaplanamaz.', incGoVil: 'Hedef köye geç', incBack: 'Bütün gelen saldırılar',
    cvMerchant: 'Tüccar {n}',
    csTab: 'Kale', csT: 'Ocak kalesi', csNoClan: 'Ocak kalesi için önce bir ocağa katıl.', csIntro: 'Ocak kalesi bütün üyelere ortak güç verir: üretim, inşaat hızı, eğitim hızı, kervan hızı, yağma ve fetih geliştirmeleri. Kaleyi lider kurar; kale ve geliştirmeleri, ocak kervanlarının kaleye taşıdığı mallarla yükseltilir.', csFound: 'Kaleyi kur', csOnlyLead: 'Kaleyi ve geliştirmeleri yalnızca lider yönetir; sen kale kervanına mal ekleyerek katkı verirsin.',
    csIntro2: 'Kalenin seviyesi geliştirmelerin üst sınırıdır: kale 5. seviyedeyse her geliştirme en fazla +%5 olur. Geliştirmeler ocağın bütün üyelerine işler.', csStore: 'Kale ambarı', csStoreEmpty: 'Ambar boş. Mal getirmek için kale kervanı gönderin.', csNext: '{n}. seviye için gereken', csUp: 'Kaleyi {n}. seviyeye yükselt', csMax: 'Kale en üst seviyede.', csPerks: 'Geliştirmeler', csPerksHint: 'Her geliştirme seviyesi +%1 verir; kalenin seviyesini geçemez.', csPerkCap: 'Kalenin seviyesine ulaştı; önce kaleyi yükseltin.',
    'pk.prod': 'Üretim', 'pk.build': 'İnşaat hızı', 'pk.train': 'Eğitim hızı', 'pk.cvspd': 'Kervan hızı', 'pk.loot': 'Yağma', 'pk.conq': 'Fetih', 'pkd.prod': 'Erzak, malzeme ve altın üretimi artar.', 'pkd.build': 'Binalar daha hızlı yapılır.', 'pkd.train': 'Birlikler daha hızlı eğitilir.', 'pkd.cvspd': 'Ticaret kervanları daha hızlı gider.', 'pkd.loot': 'Askerler yağmada daha çok taşır.', 'pkd.conq': 'Vali refahı daha çok düşürür.',
    cskT: 'Kale kervanı', cskIntro: 'Lider kale kervanını açar; toplanma süresinde üyeler katır, deve, muhafız ve mal ekler. Kervan yola çıkar ve vardığında mallar kale ambarına girer; hayvanlar ve askerler sahiplerine döner. Yolda soyulabilir: soyan ocağın ganimeti üyeleri arasında bölünür.', cskStart: 'Kale kervanını aç', cskOnlyLead: 'Kale kervanını yalnızca lider açabilir.', cskGoes: 'Bu kervanın malları kale ambarına gider.', cskRule: 'Eklediğin mallar kaleye bağışlanır, geri gelmez. Hayvanlar ve askerler kervan dönünce geri gelir. Saldırı olursa kayıplar herkese oranla dağılır.', cskLoad: 'Mal / kale sınırı', cskPopL: 'Asker nüfusu / kale sınırı', cskCapNote: 'Kale {lvl} sınırı', cskAnimals: 'Hayvanların taşıyabileceği', cskRoom: 'Daha eklenebilir: {g} mal ve {p} nüfusluk asker. Kale seviyesi arttıkça sınır büyür (seviye başına +1.000 mal, +60 nüfus).', cskFull: 'Kervan dolu: Kale {lvl} en fazla {n} mal taşır. Kale seviyesi arttıkça sınır büyür (seviye başına +1.000 mal).', cskRoad: 'Kale kervanı yolda. Vardığında mallar kale ambarına girer.', cskBusy: 'Ocağının şu an bir kale kervanı var; aynı anda tek ocak kervanı olabilir.', csGo: 'Kaleye git',
    csFounded: 'Ocak kalesi kuruldu.', csUpDone: 'Kale yükseltildi.', csPerkDone: '{n} geliştirildi.', cskStarted: 'Kale kervanı açıldı; üyeler mal ekleyebilir.', 'err.castleGoods': 'Kale ambarında yeterli mal yok.', 'err.perkCap': 'Geliştirme kalenin seviyesini geçemez.', 'err.noCastle': 'Önce kaleyi kurun.', 'err.max': 'En üst seviyede.', 'rp.cskDone': 'Kale kervanı kaleye vardı', cskDoneText: 'Kale kervanı vardı; eklediğin mallar kale ambarına kondu.',
    govClimb: 'Her yeni Vali daha pahalı: şu an {n} Vali sayılıyor (elindekiler, eğitimdekiler ve fetihte harcananlar).',
    updNewT: 'Oyun güncellendi', updNewS: 'Bu güncellemede neler değişti', updLater: 'Bunu sonra Hesap → Güncellemeler\'den yine okuyabilirsin.', updsT: 'Güncellemeler', updsS: 'Son 5 güncellemede değişenler',
    repDel: 'Raporu sil', repDeleted: 'Rapor silindi.', msgDel: 'Mesajı sil', msgDeleted: 'Mesaj silindi.',
    warBtn: 'Seçili ocağa savaş ilan et', warSure: 'Emin misin? Savaş ilan et', warAsk: '{n} ocağına savaş ilan edilecek: o ocağın bütün üyelerine bildiri gider. Onaylamak için bir daha bas.', warDone: '{n} ocağına savaş ilan edildi.', warEnd: 'Savaşı bitir',
    'dip.w': 'Savaş', 'dip.ws': 'Savaştakiler', 'dipThey.w': 'size savaş ilan etti', 'dipIs.w': 'Bu oyuncunun ocağıyla savaştasınız.', 'dipSet.w': '{n} ocağına savaş ilan edildi.',
    'rp.war': '{n} size savaş ilan etti', warText: '{n} ocağı ocağınıza savaş ilan etti (ilan eden: {by}). Haritada artık birbirinizi hasım renginde görürsünüz. Diplomasi bölümünden durumu görebilirsin.',
    reqNone: 'Henüz başvuru yok. Biri başvurunca burada görünür; kabul ya da ret edersin.', rkOld: 'oyunu güncelleyince görünecek',
    cvyT: 'Ocak konvoyu', cvyIntro: 'Ocağından biri bir şehre konvoy açar; toplanma süresi boyunca herkes katır, deve, muhafız ve mal ekler. Konvoy tek büyük kervan olarak yola çıkar, muhafızlar hep birlikte savunur. Şehirde herkes kendi malını kendi fiyatıyla satar, altın ve hayvanlar sahiplerine döner.', cvyGather: 'Toplanma süresi', cvyStart: 'Konvoy başlat',
    cvyBy: 'Açan', cvyLeaves: 'Yola çıkış', cvyLoad: 'Yük / taşıma', cvyMembers: 'Katılanlar', cvyNobody: 'Henüz kimse katılmadı.', cvyJoin: 'Konvoya katıl', cvyAddMore: 'Daha fazla ekle', cvyJoinBtn: 'Ekle', cvyRule: 'Eklediğin hayvan, asker ve mallar hemen köyünden çıkar. Konvoya saldırı olursa kayıplar herkese oranla dağılır. Yükü taşıyacak kadar katır ya da deve gerekir.', cvyRoad: 'Konvoy yolda. Vardığında herkes kendi payını satar ve geri alır.',
    mybCur: 'seçili', mybEnter: 'Köye gir', mybSel: 'Bu köyü seç', mybSelDone: 'Seçili köy: {n}', mybInc: '{n} saldırı geliyor', mybAway: '{n} asker şu an dışarıda.', mybHint: 'Destek ve kaynak başka köylerinden buraya gönderilir. Kervan seferi ve Ordugâh bu köyden açılır.', mybOne: 'Kervan seferi ve Ordugâh bu köyden açılır. İkinci bir köyün olunca buraya destek ve kaynak da gönderebilirsin.',
    'mn.notif': 'Bildirimler', 'mn.friends': 'Arkadaşlar', askT: 'Danışman', askS: 'Oyunla ilgili sor; köyünü tarayıp cevap vereyim', askPh: 'Sor… (örn. neden asker basamıyorum?)', askGo: 'Sor', askNote: 'Danışman yapay zeka değildir: köyünü oyunun kurallarıyla kontrol eder ve kılavuzda arar. Her şey telefonunda çalışır, sorun hiçbir yere gönderilmez.', sgT: 'Başlangıç rehberi', sgSub: 'Yeni başlayana adım adım ne yapacağını söyler', sgStep: 'Adım {n}/{m}', sgDone: 'Bu adım tamam', sgTodo: 'Sıradaki işin bu: aşağıdakini yap', sgPrev: 'Geri', sgNext: 'İleri', sgEnd: 'Bitir', sgNow: 'Adım {n}/{m}: {s}', sgCont: 'Devam et', sgHide: 'Gizle', sgHidden: 'Rehberi Hesap sekmesindeki Başlangıç rehberi satırından yeniden açabilirsin.', sgBack: 'Rehbere Görevler sekmesinin üstündeki karttan dönebilirsin.', sgOpenB: 'Oyunu bilmiyorum: Başlangıç rehberi', askErr: 'Bir şey ters gitti; başka bir şekilde sormayı dene.', instT: 'Uygulamayı yükle', instS: 'Oyunu telefonunun ana ekranına ekle', instW1: 'Tek dokunuşla açılır, tam ekran oynanır', instW2: 'Adres çubuğu ve sekmeler olmadan, uygulama gibi', instW3: 'Telefon bildirimleri gelir (iPhone\'da yalnızca ana ekrandan açınca)', instOne: 'Tarayıcın oyunu doğrudan yükleyebiliyor.', instGo: 'Yükle', instOk: 'Oyun ana ekrana eklendi!', instIos1: 'Safari\'nin altındaki <b>Paylaş</b> düğmesine dokun {i}', instIos1b: 'Tarayıcının <b>Paylaş</b> düğmesine dokun {i} (Chrome\'da adres çubuğunun yanında)', instIos2: 'Listeyi aşağı kaydırıp <b>Ana Ekrana Ekle</b>\'yi seç {i}', instIos3: 'Sağ üstteki <b>Ekle</b>\'ye dokun. Oyun simgesi ana ekranına gelir.', instIosNote: 'Ana ekrandaki simgeden ilk açışta bir kez daha Google ile giriş yaparsın; köyün olduğu gibi yerinde.', instApp1: 'Bu uygulamanın içinden yüklenemiyor. Sağ üstteki <b>•••</b> menüsünden <b>{b}\'de aç</b>\'ı seç.', instApp2: 'Açılan sayfada bu düğmeye yine dokun.', instAnd1: 'Tarayıcının sağ üstündeki <b>⋮</b> menüsüne dokun {i}', instAnd2: '<b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>\'yi seç.', instPc1: 'Adres çubuğunun sağındaki <b>yükle</b> simgesine tıkla ya da tarayıcı menüsünü aç.', instPc2: '<b>Uygulamayı yükle</b>\'yi seç.', instHide: 'Bu düğmeyi bir daha gösterme', frS: 'Arkadaş ekle, kimin oyunda olduğunu gör', frAddL: 'Oyuncu adı', frAddB: 'İstek gönder', frIn: 'Gelen istekler', frOut: 'Gönderdiğin istekler', frList: 'Arkadaşların ({n})', frOnN: '{n} çevrimiçi', frNone: 'Henüz arkadaşın yok. Yukarıya bir oyuncunun adını yaz ya da onun profilinden istek gönder.', frOk: 'Kabul et', frNo: 'Reddet', frCancel: 'İptal', frAdd: 'Arkadaş ekle', frSentT: 'Arkadaşlık isteği gönderildi.', frPend: 'İstek gönderildi', frIsF: 'Arkadaşın', frDel: 'Arkadaşlıktan çıkar', frDelQ: 'Emin misin? Tekrar bas', frAccepted: 'Artık arkadaşsınız!', frWants: 'Seni arkadaş olarak eklemek istiyor', frHint: 'Arkadaşlar birbirinin oyunda olup olmadığını ve en son ne zaman girdiğini görür. Arkadaş olmak için karşı tarafın isteği kabul etmesi gerekir. En fazla 100 arkadaş.', 'err.frNone': 'Bu adda bir oyuncu bulunamadı.', 'err.frAlready': 'Zaten arkadaşsınız.', 'err.frBlocked': 'Bu oyuncuyla arkadaş olamazsın (engel var).', 'err.frSent': 'İsteğin zaten gönderildi.', 'err.frFull': 'Arkadaş listesi dolu (en fazla 100).', 'nt.sub': 'Oyun kapalıyken telefonuna haber gelsin', 'nt.kinds': 'Hangi haberler gelsin?', 'nt.atk': 'Gelen saldırı', 'nt.atkD': 'Köyüne ya da kervanına saldırı yola çıkınca, haydut baskınında ve saldırının sonucunda', 'nt.bld': 'İnşaat ve asker', 'nt.bldD': 'Bina bitince ve asker eğitimi tamamlanınca', 'nt.cv': 'Kervan haberleri', 'nt.cvD': 'Kervanın şehre vardı, eve döndü, soyuldu ya da gözetlendi', 'nt.msg': 'Mesaj ve ocak', 'nt.msgD': 'Yeni özel mesaj, ocak sohbeti (en fazla 10 dakikada bir) ve savaş ilanı', 'nt.turnOn': 'Bu telefonda bildirimleri aç', 'nt.onDev': 'Bu telefonda bildirimler açık.', 'nt.offDev': 'Bu telefonda kapat', 'nt.test': 'Deneme bildirimi', 'nt.testSent': 'Deneme bildirimi gönderildi; birkaç saniye içinde gelmeli.', 'nt.lastOk': 'Son bildirim {t}: telefonuna gönderildi.', 'nt.lastBad': 'Son bildirim {t}: gönderilemedi ({c}).', 'nt.onDone': 'Bildirimler açıldı.', 'nt.offDone': 'Bu telefonda bildirimler kapatıldı.', 'nt.fail': 'Bildirimler açılamadı. Biraz sonra tekrar dene.', 'nt.noSup': 'Bu tarayıcı bildirim desteklemiyor. Chrome, Edge ya da Firefox kullan; iPhone\'da oyunu ana ekrana ekle.', 'nt.denied': 'Bildirim izni kapalı. Tarayıcı ayarlarından bu siteye bildirim izni ver, sonra tekrar dene.', 'nt.deniedIos': 'Bildirim izni kapalı. iPhone\'da Ayarlar → Bildirimler → Kervan Savaşları\'ndan izni aç.', 'nt.iosT': 'iPhone ve iPad kullananlar için önemli', 'nt.ios1': 'Oyunu Safari\'de aç.', 'nt.ios2': 'Alttaki Paylaş düğmesine (yukarı oklu kare) dokun ve "Ana Ekrana Ekle"yi seç.', 'nt.ios3': 'Oyunu ana ekrandaki Kervan Savaşları simgesinden aç ve buradan bildirimleri aç.', 'nt.iosWhy': 'Böyle yapmazsan bildirim alamazsın: Apple bildirimleri yalnızca ana ekrana eklenmiş oyunlara gönderiyor. iOS 16.4 ya da daha yenisi gerekir.', 'nt.iosOk': 'Oyun ana ekranında açık; bildirim alabilirsin.', 'nt.foot': 'Oyun ekranda açıkken bildirim gelmez; olanları zaten oyunda görürsün. Seçtiğin haberler hesabına kaydedilir; her telefonda bildirimleri ayrıca açman gerekir.', 
    'mn.sancak': 'Tuğlar', sancakS: 'Köylerine güç katan tuğlar',
    'mn.heybe': 'Heybe', heybeS: 'Eşyaların ve tuğların', heyItems: 'Eşyalar', heybeShop: 'Mağazadan sandık ya da ışınlanma al', shopHeybe: 'Heybe için',
    teleT: 'Işınlanma', teleD: 'Köyünü yeni bir yere taşır. Sadece tek köyün varken, dışarıda askerin ya da kervanın yokken ve sana saldırı gelmiyorken kullanılır.', teleShopD: 'Heybene 1 ışınlanma konur.', teleHave: 'Heybende {n} ışınlanma var', teleUse: 'Işınlan', teleBuy: '{n} mücevherle al', teleBought: 'Heybene bir ışınlanma kondu.',
    'teleMode.dir': 'Yön seç', 'teleMode.near': 'Arkadaşının yanına', 'teleMode.clan': 'Ocağının yakınına',
    teleDirH: 'Köyün dünyanın o tarafında, yeni oyuncuların geldiği kenarda boş bir yere taşınır.', teleNearH: 'Köyün seçtiğin oyuncunun köyünün 7-11 kare yakınına, onun köy alanının hemen dışına taşınır.', teleClanH: 'Köyün ocak arkadaşlarının köylerinin ortasına yakın boş bir yere taşınır.', teleClanN: '{n} ocak arkadaşı',
    teleSearch: 'Oyuncu ara', teleSure: 'Emin misin? Köyün taşınacak; bu geri alınamaz. Heybenden 1 ışınlanma gider.', teleYes: 'Evet, ışınlan', teleDone: 'Köyün taşındı: {x}|{y}', teleRep: 'Köyün {a} konumundan {b} konumuna taşındı.', killQ: '{n} × {u} kesiliyor', killNext: 'sıradaki', killAll: 'hepsi', killHome: 'köyde {n}', killBtn: 'Kes', killing: '{n} {u} kesimhaneye gitti', killCancelled: 'Kesim iptal edildi; hayvanlar ve malzeme geri geldi.', killUse: 'Et, Kervan seferi ile şehirlerde satılır ya da Pazar → Kaynak dönüştür ile 1 et = {n} erzak veya {n} altın olur. Kesilen hayvanın Koğuştaki yeri kesim bitince açılır.', killSell: 'Kervanla sat', 'err.killUnits': 'Köyde o kadar hayvan yok (yoldakiler kesilemez).', convMeat: '1 et = {n} erzak ya da {n} altın.', convMeatDone: '{n} et, {m} {b} oldu.',  spreadRep: 'Köyün başka bir köyle iç içe ya da bir dağın üstünde duruyordu; haritada rahat görünsün diye {a} konumundan en yakın uygun boş yer olan {b} konumuna taşındı. Binaların, askerlerin ve kaynakların aynen duruyor.', 'rp.tele': 'Köyün ışınlandı', 'rp.spread': 'Köyün yer değiştirdi',
    'err.teleNone': 'Heybende ışınlanma yok.', 'err.teleOne': 'Işınlanma sadece tek köyün varken kullanılabilir.', 'err.teleMoves': 'Dışarıda askerin, destek birliğin ya da kervanın varken ışınlanamazsın.', 'err.teleInc': 'Sana saldırı gelirken ışınlanamazsın.', 'err.teleClan': 'Ocağında başka oyuncu yok.', 'err.teleSpot': 'Orada boş yer bulunamadı; başka bir seçenek dene.',
    'dir.n': 'Kuzey', 'dir.ne': 'Kuzeydoğu', 'dir.e': 'Doğu', 'dir.se': 'Güneydoğu', 'dir.s': 'Güney', 'dir.sw': 'Güneybatı', 'dir.w': 'Batı', 'dir.nw': 'Kuzeybatı', 'dir.rnd': 'Rastgele',
    'dirS.n': 'K', 'dirS.ne': 'KD', 'dirS.e': 'D', 'dirS.se': 'GD', 'dirS.s': 'G', 'dirS.sw': 'GB', 'dirS.w': 'B', 'dirS.nw': 'KB',
    rsT: 'Yeniden başla', rsS: 'Dünyada sıfırdan, seçtiğin yönden', rsWarnT: 'Mücevherlerin dışında her şey sıfırlanacak.', rsWarn: 'Köylerin, binaların, askerlerin, kaynakların ve malların, Heybendeki eşyalar ve tuğlar, raporların, görevlerin, başarımların ve ocak üyeliğin gider. Adın aynı kalır. Satın aldığın mücevherler kalır; yeni oyuncu gibi başlangıç mücevherlerini, 1 ışınlanmayı ve yeni oyuncu korumasını da alırsın.', rsDir: 'Nereden başlamak istersin?', rsGo: 'Her şeyi sıfırla ve başla', rsSure: 'Son kez soruyorum: emin misin? Bu geri alınamaz.', rsYes: 'Evet, sıfırla',
    scOne: 'Tuğ', scVils: 'Köylerindeki tuğlar', scNoneV: 'Tuğ takılı değil', scPut: 'Bu köye tak', scTake: 'Çıkar', scLockT: '{t} sonra çıkarılabilir ya da değiştirilebilir', scInv: 'Tuğların',
    scInvNone: 'Henüz tuğun yok. Savaşlarda, Vali yetiştirince, başarımlarla ya da mağazadaki sandıklardan kazanırsın.', scLv: 'Seviye {n}', scSpecial: 'Özel tuğ', scMerge: 'Birleştir: 3 tane → seviye {n}', scMergeNeed: 'Birleştirmek için {n} tane daha gerekir.',
    scRule: 'Her köye bir tuğ takılır. Takılan tuğ 24 saat sonra çıkarılabilir ya da yerine başkası takılabilir. Aynı türden ve seviyeden 3 tuğ birleşip bir üst seviye olur (en fazla 9). Özel tuğlar birleşmez.',
    scPutTo: 'Hangi köye?', scSwap: 'Bu köyde şu an {n} var; yerine takarsan o Heybene döner.', scPutDone: 'Tuğ {n} köyüne takıldı.', scTakeDone: 'Tuğ Heybene kondu.', scMergeDone: 'Birleşti: {n}',
    scFound: 'Savaş meydanında bir tuğ buldun!', 'scWhy.gov': 'Yeni bir Vali yetiştirdin; Divan sana bir tuğ verdi.', 'scWhy.ach': 'Başarımların için tuğ kazandın:', 'rp.scGov': 'Vali tuğu kazandın', 'rp.scAch': 'Başarım tuğu kazandın',
    fortShared: 'Bu kale bütün oyuncular için aynıdır: biri yağmalarsa herkes için boşalır, askerleri yarım saatte yeniden toplanır. Çaşıt desteği de gönderilebilir.', bdVil: 'Terk edilmiş köy', bdOwner: 'Haydut köyü', bdHint: 'Bu köyün sahibi oyunu baştan başlattı ve köy haydutlara kaldı. Binaları ve ambarındaki kaynaklar duruyor, içinde asker yok. Yağmalayabilir ya da Vali ile fethedebilirsin.',
    chestA: 'Sıradan tuğ sandığı', chestAD: 'Rastgele bir tuğ · seviye 1-2 · kısa bir reklam izleyerek, günde en fazla {n} kez', chestG: 'Değerli tuğ sandığı', chestGD: 'Rastgele bir tuğ · seviye 3-5', chestGot: 'Sandıktan çıktı: {n}', chestOdds: 'Çıkma ihtimali: {s}', chestPct: '%{n}', convT: 'Kaynak dönüştür', convD: 'Erzak, malzeme ve altını birbirine 1\'e 1 oranla, anında çevir. En fazla, alacağın kaynağın ambardaki boş yeri kadar çevrilir.', convGet: 'Alıyorum', convRoom: 'Ambarda {r} için boş yer: {n}', convMax: 'En fazla', convBtn: 'Dönüştür', convDone: '{n} {a}, {n} {b} oldu.', 'err.convNone': 'Çevrilecek kaynak yok. Bir miktar yaz.', 'err.convFull': 'Ambarda o kaynağa yer yok.', 'err.convSame': 'İki farklı kaynak seç.',
    'err.scNone': 'Bu tuğ Heybende yok.', 'err.scLock': 'Takılan tuğ 24 saat dolmadan çıkarılamaz ve değiştirilemez ({t} kaldı).', 'err.scPop': 'Köyünün nüfusu yetersiz olduğu için tuğ çıkarılamaz: tuğsuz nüfus sınırı {cap}, köyde {used} nüfus var. Önce askerlerini azalt ya da Koğuş\'u yükselt.', scPopW: 'Nüfus yetersiz: tuğsuz sınır {cap}, köyde {used} nüfus var. Bu tuğ şimdilik çıkarılamaz.', scLockSwap: 'Bu köydeki tuğ 24 saat dolmadan değiştirilemez ({t} kaldı).', 'err.scMerge': 'Birleştirmek için aynı türden ve seviyeden 3 tuğ gerekir.', 'err.adDay': 'Bugünkü {n} reklam hakkını kullandın. Gece yarısı yenilenir.', adWatch: 'Reklam izle', adLeft: 'Bugün {n}/{m} hakkın var', adNone: 'Şu an gösterilecek reklam yok. Biraz sonra tekrar dene.', adSkip: 'Reklam bitmeden kapatıldı, sandık verilmedi.',
    ovSc: 'Tuğ', ovScNone: 'Bu köyde tuğ takılı değil', ovScHint: 'Heybe\'den bu köye tuğ takabilirsin.', 'scn.prod': 'Bereket Tuğu', 'scn.train': 'Talim Tuğu', 'scn.att': 'Hücum Tuğu', 'scn.def': 'Müdafaa Tuğu', 'scn.pop': 'Yurt Tuğu', 'scn.carry': 'Ganimet Tuğu', 'scn.cvspd': 'Yol Tuğu', 'scn.gov': 'Divan Tuğu', 'scn.axraid': 'Akıncı Tuğu',
    'scs.prod': 'Üretim +%{p}', 'scs.train': 'Eğitim +%{p}', 'scs.att': 'Saldırı +%{p}', 'scs.def': 'Savunma +%{p}', 'scs.pop': 'Nüfus +%{p}', 'scs.carry': 'Ganimet +%{p}', 'scs.cvspd': 'Kervan +%{p}', 'scs.gov': 'Vali −%{p}', 'scs.axraid': 'Baltacı, Akıncı +%{p}',
    'sce.prod': 'Erzak, malzeme ve altın üretimi +%{p}', 'sce.train': 'Asker eğitim hızı +%{p}', 'sce.att': 'Bu köyden çıkan saldırıların gücü +%{p}', 'sce.def': 'Bu köyün savunma gücü +%{p}', 'sce.pop': 'Nüfus sınırı +%{p}', 'sce.carry': 'Yağmada taşınan ganimet +%{p}', 'sce.cvspd': 'Ticaret kervanlarının hızı +%{p}', 'sce.gov': 'Vali maliyeti −%{p}', 'sce.axraid': 'Baltacı ve Akıncı saldırı gücü +%{p}',
    cvyStarted: 'Konvoy açıldı. Ocak arkadaşların katılabilir.', cvyJoined: 'Kervana eklendi.', 'err.ccvBusy': 'Ocağının zaten açık bir konvoyu var.', 'err.noTrade': 'Bu dünyada kervan ticareti yok.', 'err.w2noSell': 'Bu dünyada kaynak satıp mücevher alınamaz.', exNoSell: 'Bu dünyada Sarraf yalnız mücevherle kaynak satar; kaynak satıp mücevher alınamaz (mücevherler iki dünyada ortak).', wldT: 'Dünyalar', wldW1: 'Kervan Dünyası 1 · dünya değiştir', wldW2: 'Kervan Dünyası 2 · dünya değiştir', w2Left: 'Kervan Dünyası 2 · bitişe {t}', w2Rule: 'En çok köyü olan oyuncu kazanır', w2Mine: 'senin {n} köyün var', w2Over: 'Kervan Dünyası 2 bitti', w2Won: 'Kazanan: {n} · {v} köy', w2NoWin: 'Kazanan yok.', 'err.w2ended': 'Bu dünya bitti; artık hamle yapılamaz.', 'err.w2full': 'Bu dünya dolu (50 oyuncu).', 'err.w2pre': 'Bu dünya henüz açılmadı.', 'err.ccvClosed': 'Konvoy yola çıktı; artık katılamazsın.', 'err.ccvPop': 'Konvoya bu kadar asker sığmıyor.', 'err.ccvCarry': 'Bu yükü taşıyacak kadar katır ya da deve yok.', 'err.ccvCargo': 'Konvoy dolu.', 'err.cskCargo': 'Kale kervanı dolu: Kale {lvl} en fazla {cap} mal taşır, {room} mal daha eklenebilir. Kale seviyesi arttıkça sınır büyür.', 'err.cskPop': 'Kale kervanına bu kadar asker sığmıyor: Kale {lvl} en fazla {cap} nüfusluk asker alır, {room} nüfusluk daha eklenebilir.', 'err.noclan': 'Önce bir ocağa katıl.',
    'rp.cvyDone': 'Ocak konvoyu {c} şehrine vardı', 'rp.cvyCancel': 'Ocak konvoyu yola çıkmadı', 'rp.cvyShare': '[{tag}] konvoyundan yağma payı', cvyDoneText: 'Konvoy {c} şehrine vardı. Malından sağ kalanlar senin fiyatınla satıldı.', cvyCancelText: 'Konvoyda yeterli katır ya da deve olmadığı için yola çıkmadı; eklediklerin geri geldi.', cvyBack: 'Geri dönenler', cvyShareText: 'Ocağın [{tag}] konvoyunu soydu; yağma {n} kişi arasında eşit paylaşıldı.',
    repTab: 'Raporlar', newsTab: 'Dünya', wNewsT: 'Dünya haberleri', newsHint: 'Son 24 saatte soyulan kervanlar. Haberin üstüne basınca haritada yerini gösterir; soyulan yer 2 saat boyunca haritada işaretli kalır.', newsNone: 'Son 24 saatte soyulan kervan yok.',
    'nw.raid': '{by}, {vic} kervanını yağmaladı', 'nw.capt': '{by}, {vic} kervanını kaçırdı', nwMerchant: 'tüccar {n}', nwNear: '{c} yolunda',
    wT: 'Cihan hakimiyeti', wRule: 'Bir ocak bütün oyuncu köylerinin %{p} kadarını {d} gün boyunca elinde tutarsa dünyayı kazanır.', wNotYet: 'Dünyada şu an {n} oyuncu köyü var; yarış {m} köyden sonra başlar.', wHolding: 'Sınırı tutuyor: kazanmasına {t} kaldı', wWonT: 'Dünya kazanıldı', wWon: '{n} ocağı dünyayı kazandı!',
    ratioRule: 'Takasın iki tarafının değeri arasında en fazla 2 kat fark olabilir (erzak, malzeme ve altın 1, mallar kendi fiyatı kadar sayılır).', 'err.ratio': 'Bu takas çok dengesiz: iki tarafın değeri arasında en fazla 2 kat fark olabilir.',
    mhT: 'Teklif geçmişi', mhSub: 'Son 30 pazar işlemin', 'mh.post': 'Teklif verdin', 'mh.cancel': 'Teklifini geri çektin', 'mh.buy': '{n} oyuncusunun teklifini aldın', 'mh.sold': '{n} teklifini aldı',
    bigT: 'Büyük sipariş', bigWant: '{c} {q} {g} istiyor', bigPer: 'Her teslimatta', bigBonus: 'Tamamlanınca ödül:', bigLeft: 'Kalan süre', bigHint: 'Birden çok kervanla parça parça teslim edebilirsin; her teslimat hemen ödenir, hepsi süre bitmeden gelirse büyük ödülü alırsın.',
    bigPartT: 'Büyük sipariş: {d} {g} teslim edildi ({got}/{q})', bigDoneT: 'Büyük sipariş tamamlandı! ({q} {g})',
    rtOpen: 'Rota hesaplayıcı', rtT: 'Rota hesaplayıcı', rtSub: 'Aynı yük, bütün şehirler', rtGuess: 'Yük seçmediğin için ambarındaki en değerli mallarla hesaplandı:', rtCargo: 'Seçtiğin yük:', rtAnimals: 'taşıma {n}',
    rtOrder: 'sipariş', rtWay: 'gidiş {t}', rtSale: 'satış', rtHour: 'saatte {n}', rtPick: 'Seç', rtBack: 'Kervan ekranına dön', rtNote: 'Tahmindir: aynı şehre çok mal satınca fiyat düşer, yolda saldırı olabilir. Saatlik kazanç gidiş-dönüş süresine göredir.',
    ldT: 'Kervan defteri', ldSub: 'Son 40 ticaret seferin', ldAll: 'Bütün seferler', ldSum: 'Tamamlanan {n} seferde toplam satış: {g} altın.', ldRoad: 'yolda', ldBack: 'dönüyor', ldDone: 'tamamlandı', ldRecalled: 'geri çağrıldı', ldLost: 'kaybedildi', ldHits: '{n} saldırı',
    ldSold: 'Satılan:', ldCarried: 'Götürülen:', ldBought: 'Alınan:', ldOrder: 'Sipariş: {q} {g} → {n} altın', ldHome: 'Eve getirilen: {n} altın', ldCapt: '{from} kervanı kaçırdı', ldHeld: '{from} saldırdı, kervan dayandı', ldRobbed: '{from} kervanı yağmaladı',
    rcBtn: 'Geri çağır', rcSure: 'Emin misin?', rcAsk: 'Kervan olduğu yerden geri döner, malları satmadan eve getirir. Onaylamak için bir daha bas.', rcDone: 'Kervan geri dönüyor, eve varışı {t}.', 'err.noRecall': 'Bu kervan artık geri çağrılamaz.', 'mv.recalled': 'Geri çağrıldı',
    'rp.turned': 'Kervan geri dönmüş', turnedText: 'Ordun vardığında kervan geri çağrılmış ve yolunu değiştirmişti; onu bulamadı ve eve dönüyor.',
    supSendT: 'Destek gönder', supSpyT: 'Çaşıt desteği gönder', supBdHint: 'Destek vardığında köy hâlâ haydut köyüyse sadece çaşıtlar kalır: buraya çaşıt gönderen herkes köydeki çaşıtlarla karşılaşır (köydeki her çaşıt bir buçuk çaşıt sayılır), yakalanan çaşıtların puanını çaşıt sayına göre sen alırsın ve rapor gelir; öteki askerler savaşmadan geri döner. O zamana kadar köyü sen ya da bir ocak arkadaşın fethederse hepsi köye girer. Destekleri Ordugâhtan istediğin zaman geri çağırırsın.', supArrNote: 'Destek, vardığı anda köy senin ya da bir ocak arkadaşının olursa köye girer (fethe giden Valinin arkasından gönderebilirsin); değilse savaşmadan geri döner.', supBackT: 'Geri dönenler', supBackBd: 'Köy haydut köyü olduğu için sadece çaşıtlar kaldı, öteki askerler geri dönüyor.', 'err.supBdSpy': 'Haydut köylerine sadece çaşıt desteği gönderilebilir.', 'rp.spiedSup': 'Çaşıtların yakaladı · {from} → {b}', spiedSupText: '{from} oyuncusu, çaşıtlarının destek olarak durduğu {b} köyüne ({h}) {n} çaşıt gönderdi; köydeki çaşıtlar {l} tanesini yakaladı.', supSendBtn: 'Desteği gönder', supSendHint: 'Askerlerin bu köyde durur ve saldırı gelirse savunur. Oradan saldıramaz, yağma yapamazlar. İstediğin zaman Ordugâhtan geri çağırırsın; köy sahibi de geri gönderebilir.', supOnlyClan: 'Destek askeri yalnızca ocak arkadaşlarına gönderilebilir.',
    supInP: '{n} oyuncusunun desteği', supOutP: 'Birliklerin {p} oyuncusunun {n} köyünde', supSentP: 'Destek sahibine geri gönderildi.', 'err.supClan': 'Yalnızca kendi köylerine ve ocak arkadaşlarına destek gönderebilirsin.', 'err.supPack': 'Katır ve deve destek olarak gönderilemez.',
    'rp.sup': 'Destek vardı: {n}', 'rp.supNo': 'Destek varamadı: {n}', 'rp.supin': '{from} destek gönderdi', 'rp.supleft': '{from} desteğini geri çağırdı', 'rp.suploss': 'Destek kayıp verdi: {n}', 'rp.supret': 'Destek geri gönderildi: {n}',
    'rpb.sup': 'Askerlerin {n} köyüne vardı ve orayı savunuyor.', 'rpb.supNoMate': 'Destek vardığında köy {n} kişisindeydi (senin ya da bir ocak arkadaşının değildi); askerler savaşmadan geri dönüyor.', 'rpb.supNo': 'Askerlerin {n} köyüne destek veremedi (köy değişti ya da artık ocak arkadaşın değil) ve geri dönüyor.', 'rpb.supin': '{from} köyüne destek gönderdi. Bu askerler köyünü savunur.', 'rpb.supleft': '{from} köyündeki desteğini geri çağırdı.', 'rpb.suploss': '{n} köyündeki destek askerlerin saldırıda kayıp verdi:', 'rpb.supret': '{n} köyündeki askerlerin geri gönderildi, eve dönüyorlar.',
    noTroops: 'Gönderecek askerin yok.',
    dipTab: 'Diplomasi', dipT: 'Ocak diplomasisi', dipText: 'Ocak lideri diğer ocakları müttefik, ahitli ya da hasım olarak işaretler. İşaretler haritada renkle görünür: müttefik turkuaz, ahitli mor, hasım pembe-kırmızı. İşaret tek taraflıdır; karşı ocak da kendi listesini tutar.',
    dipNoClan: 'Diplomasi için önce bir ocağa katıl.', dipAdd: 'Ocak ekle', dipClan: 'Ocak', dipRemove: 'Kaldır', dipNone: 'Henüz yok.', dipNoOther: 'Eklenecek başka ocak yok.',
    dipLeadHint: 'Müttefiklik ve ahit saldırıyı engellemez; saldırı ekranı seni uyarır. Ocak üyelerinin hepsi bu listeyi görür.', dipOnlyLead: 'Diplomasiyi yalnızca ocak lideri değiştirebilir.',
    'dip.a': 'Müttefik', 'dip.n': 'Ahitli', 'dip.e': 'Hasım', 'dip.as': 'Müttefikler', 'dip.ns': 'Ahitliler', 'dip.es': 'Hasımlar',
    'dipThey.a': 'onlar sizi müttefik ekledi', 'dipThey.n': 'onlar sizinle ahitleşti', 'dipThey.e': 'onlar sizi hasım ilan etti', dipUs: 'Sizi listesine ekleyen ocaklar',
    'dipIs.a': 'Bu oyuncunun ocağı müttefikiniz.', 'dipIs.n': 'Bu oyuncunun ocağıyla ahitlisiniz.', 'dipIs.e': 'Bu oyuncunun ocağı hasmınız.',
    'dipWarn.a': 'Dikkat: bu oyuncunun ocağı müttefikiniz.', 'dipWarn.n': 'Dikkat: bu oyuncunun ocağıyla ahitlisiniz.',
    'dipSet.a': '{n} müttefik olarak eklendi.', 'dipSet.n': '{n} ahitli olarak eklendi.', 'dipSet.e': '{n} hasım ilan edildi.', dipRemoved: 'Kaldırıldı.', dipPick: 'Önce bir ocak seç.', dipMax: 'En fazla 60 ocak işaretleyebilirsin.',
    'lg.al': 'Müttefik', 'lg.nap': 'Ahitli', 'lg.en': 'Hasım',
    'rk.pts': 'Puan', 'rk.clan': 'Ocaklar', 'rk.dom': 'Cihan hakimiyeti', 'rk.pr': 'Tüccar', 'rk.lo': 'Yağmacı', 'rk.cv': 'Kervan avcısı', 'rk.sp': 'Çaşıt', 'rk.cq': 'Fatih',
    'rk.od': 'Rakip yenme', 'od.o': 'Toplam', 'od.a': 'Saldırı', 'od.d': 'Savunma', 'od.s': 'Destek',
    'odT.o': 'En çok rakip yenenler', 'odT.a': 'Saldırıda en çok rakip yenenler', 'odT.d': 'Savunmada en çok rakip yenenler', 'odT.s': 'Destekte en çok rakip yenenler',
    'odh.o': 'Saldırı, savunma ve destekte yenilen düşman birliklerinin toplam puanı.', 'odh.a': 'Saldırdığın köylerde ve kervanlarda öldürdüğün savunma birlikleri. Mızraklı 4, yeniçeri 5, baltacı 1, kemankeş 5, akıncı 5, sipahi 6, koçbaşı 4, mancınık 12, çaşıt 1, Kervanbaşı 40, Vali 200 puan.',
    'odh.d': 'Köyünde ve kervanında öldürülen saldıran birlikler. Mızraklı 1, yeniçeri 2, baltacı 4, kemankeş 2, akıncı 13, sipahi 12, koçbaşı 8, mancınık 10, çaşıt 2, Kervanbaşı 20, Vali 200 puan. Köydeki destek askerleri payını alır.', 'odh.s': 'Başka oyuncuların köylerinde duran destek askerlerinin öldürdüğü saldıranlar: köydeki birlikler arasındaki payın kadar.',
    'odd.o': 'toplam puan', 'odd.a': 'saldırı puanı', 'odd.d': 'savunma puanı', 'odd.s': 'destek puanı', odClans: 'Rakip yenme: ocaklar',
    odT: 'Rakip yenme', odLine: 'Saldırı {a} · Savunma {d} · Destek {s}', odRepA: 'Rakip yenme (saldırı): +{n} puan', odRepD: 'Rakip yenme (savunma): +{n} puan', odRepS: 'Rakip yenme (destek): +{n} puan',
    'rkT.pts': 'En iyi oyuncular', 'rkT.pr': 'En iyi tüccarlar', 'rkT.lo': 'En büyük yağmacılar', 'rkT.cv': 'Kervan avcıları', 'rkT.sp': 'Çaşıtlar', 'rkT.cq': 'Fatihler',
    'rkh.pts': 'Bina seviyelerinden gelen puan.', 'rkh.pr': 'Kervan ticaretinden kazanılan toplam kâr.', 'rkh.lo': 'Köylerden ve kervanlardan yağmalanan toplam mal ve kaynak.', 'rkh.cv': 'Yağmalanan ve kaçırılan kervan sayısı.', 'rkh.sp': 'Gönderilen çaşıt sayısı.', 'rkh.cq': 'Fethedilen köy sayısı.',
    'rkd.pr': 'altın kâr', 'rkd.lo': 'yağma', 'rkd.cv': 'kervan', 'rkd.sp': 'çaşıt görevi', 'rkd.cq': 'fetih', rkEmpty: 'Bu sıralamada henüz kimse yok.',
    blindCv: 'Çaşıtsız saldırıda kervanın muhafızlarını bilmeden gidersin. Kaybedersen kervanın içini göremezsin.',
    moraleWarn: 'Şevk %{n}: bu oyuncu senden çok küçük, askerlerin gücünün sadece %{n} kadarıyla vurur.', moraleRep: 'Şevk %{n}: hedef senden çok küçük olduğu için askerlerin %{n} güçle vurdu.', morale: 'Şevk',
    lpL: 'Önce yağmalanacak kaynak', lpEven: 'Eşit paylaştır',
    spyChance: 'Başarı ihtimali', spyOddsUnknown: 'Köyde kaç çaşıt olduğunu bilmiyorsun. Köydeki her çaşıt bir buçuk çaşıt sayılır: gönderdiklerin onların 1,5 katından fazlaysa bir kısmı döner.', spyOddsFrom: 'Son çaşıt raporuna göre köyde {n} çaşıt var ({a}).',
    simMix: 'Saldırı türü', clsI: 'piyade', clsC: 'süvari', clsA: 'okçu', simMixHint: 'Savunanlar bu oranlara göre piyade, süvari ve okçu savunmalarıyla karşı koyar.', simOldIntel: 'Çaşıt bilgisi {a} alındı; köy o zamandan beri değişmiş olabilir. Sonuç tahminidir.',
    cvUnknown: 'Kervan', cvGoingTo: 'Gidiyor:', aVillage: 'bir köy',
    pnameLeft: 'İsmini en fazla 2 kez değiştirebilirsin. Kalan hakkın: {n}', 'err.pnameMax': 'İsmini zaten 2 kez değiştirdin.',
    bugT: 'Hata bildir', bugS: 'Yöneticiye doğrudan gider', bugL: 'Ne oldu?', bugPh: 'Ne yaparken oldu, ne bekliyordun, ne oldu?', bugSend: 'Gönder', bugNote: 'Oyun sürümü ve cihaz bilgisi de eklenir.', bugShort: 'Biraz daha ayrıntı yaz.', bugThanks: 'Teşekkürler, bildirimin yöneticiye ulaştı.', 'rep.bug': 'Hata bildirimi',
    buyHow: 'Almak istediğin her malın ya da kaynağın miktarını yaz; birden fazla seçebilirsin. Kervan yukarıdan aşağı sırayla, altını ve yük yeri yettiği kadar alır.', bFill: 'Doldur', bFillNoPack: 'Önce kervana katır ya da deve ekle.', bFillFull: 'Kervanda boş yer kalmadı.',
    buyOverCap: 'Kervan en fazla {n} yük taşır; fazlası alınmaz.', buyOverGold: 'Altın yetmeyebilir: kervan sırayla alabildiği kadarını alır.', loadU: 'yük',
    'nav.quests': 'Görevler', ovMainHint: 'Binayı aç ve yükselt', ovHint2: 'Köydeki Ana Han binasına dokununca bu pencere açılır.',
    rallyT: 'Ordugâh', supIn: '{n} köyünden gelen destek', supOut: 'Birliklerin {n} köyünde duruyor', supBack: 'Geri gönder', supCall: 'Geri çağır',
    supHint: 'Destek birlikleri durdukları köyü savunur ama saldırıda ve yağmada kullanılamaz. Geri gönderirsen geldikleri köye dönerler.', supSent: 'Birlikler {n} köyüne dönüyor.', supMerged: 'Birliklerin geldiği köy artık senin değil; birlikler bu köye katıldı.',
    stayedText: 'Fetheden birlikler {n} köyünde destek olarak kaldı. Genel bakıştaki Ordugâhtan geri gönderebilirsin:',
    spyAway: 'Dışarıdaki birlikler', spyAwayNone: 'Dışarıda birliği yok.', spyAwayHid: 'Dışarıdaki birlikleri görmek için çaşıtların %90\'ından fazlası dönmeli.',
    exMaxN: 'Çubuğun en sağı: {n} mücevher', exResGive: 'Ya da vereceğin {r} miktarını yaz', exResGet: 'Ya da almak istediğin {r} miktarını yaz', exTooLittle: 'Bu kadar {r} 1 mücevher etmez; 1 mücevher için en az {n} gerekir.', tipGoods: 'Ticaret malları (toplam)',
    exT: 'Sarraf', exIntro: 'Hammaddeni mücevhere, mücevherini hammaddeye anında çevir.', exSellS: 'Satış:', exBuyS: 'Alış:', exPer: 'Rakamlar 1 mücevherin kaç kaynak ettiğini gösterir.', exOpen: 'Sarrafa git',
    exSell: 'Hammadde sat', exBuy: 'Hammadde al', exNow: 'Şu anki fiyat', exRateSell: '1 mücevher için {n} {r}', exRateBuy: '1 mücevhere {n} {r}', exGemsGet: 'Kaç mücevher almak istiyorsun?', exGemsPay: 'Kaç mücevher harcamak istiyorsun?',
    exEnter: 'Mücevher sayısını yaz.', exGive: 'Vereceğin', exGet: 'Alacağın', exSellBtn: 'Sat', exBuyBtn: 'Satın al', exSold: '{n} {r} sattın, {g} mücevher aldın.', exBought: '{g} mücevherle {n} {r} aldın.',
    exHow: 'Fiyat değişkendir: bir kaynağı çok satarsan değeri düşer, çok alırsan yükselir; birkaç saat içinde eski haline döner. Fiyat köylerinin ortalama üretimine göre ayarlanır, üç hammaddenin fiyatı aynıdır. Sarraf satarken %5, alırken %8 pay alır: sattığın hammaddenin mücevheriyle başka bir hammadde alırsan yaklaşık %80\'i geri gelir.',
    'err.exNum': 'En az 1 mücevherlik işlem yap.', 'err.exDry': 'Sarrafın bu kaynak için mücevheri kalmadı, biraz sonra tekrar dene.', 'err.exRes': 'Bu kadar kaynağın yok.', 'err.exSpace': 'Ambarında bu kadar yer yok.',
    dngFx0: 'Satış {s}. Kervandaki çaşıtlar 3 kat güçlü, rakip çaşıtlar yarı güçte sayılır.', dngFx1: 'Satış {s}. Kervandaki çaşıtlar 2 kat güçlü, rakip çaşıtlar %25 zayıf sayılır.',
    dngFx2: 'Satış {s}. Çaşıtlar eşit güçte: kimin çaşıtı çoksa o kazanır.', dngFx3: 'Satış {s}. Kervanın haritada herkese açık: yükü, muhafızları ve gittiği yer çaşıtsız görünür.',
    cvSpyRule0: 'Güvenli yol: kervandaki her çaşıt 3, senin her çaşıtın yarım sayılır. Kervan çaşıtlarını geçemezsen çaşıtların yakalanır.', cvSpyRule1: 'Az tehlikeli yol: kervandaki her çaşıt 2, senin her çaşıtın 0,75 sayılır. Kervan çaşıtlarını geçemezsen çaşıtların yakalanır.',
    cvSpyRule2: 'Tehlikeli yol: çaşıtlar eşit güçte. Kervandakinden çok çaşıt gönderirsen kazanırsın; eşitlikte kervan kazanır.', cvSpyRule3: 'Çok tehlikeli yol: bu kervanın yükü ve muhafızları herkese açık. Çaşıtlar eşit güçte.',
    cvOpen: 'Çok tehlikeli yolda: yükü, muhafızları ve gittiği yer herkese açık.', cvSpyTip: 'Kervana çaşıt katarsan rakip çaşıtları yakalar. Güvenli yollarda kervan çaşıtları daha güçlüdür.', roadBonus: 'Yol primi',
    slowTag: 'ürkmüş', cvSlowNow: 'Ürkmüş: bu yolu yarı hızla gidiyor (bitiş {t})', spySlowNew: 'Kervan çaşıtı fark edip ürktü: bu yolun kalanını yarı hızla gidecek. Yeni varış: {t}', spySlowOld: 'Kervan zaten ürkmüş, yarı hızla gidiyor. Varış: {t}',
    spyCvSlow: 'Çaşıtın başarılı olursa kervan ürker ve bu yolun kalanını yarı hızla gider. Saldırına zaman kalır.', 'rp.pslow': '{from} kervanını gözetledi, kervan yavaşladı',
    pslowText: '{from} kervanını gözetledi. Kervan ürktü, {city} yolunun kalanını yarı hızla gidiyor. Şehre varış: {t}. Saldırı gelebilir!', pslowBack: '{from} kervanını gözetledi. Kervan ürktü, eve dönüş yolunu yarı hızla gidiyor. Eve varış: {t}. Saldırı gelebilir!',
    'nav.profile': 'Profil', profTab: 'Profilim', msgTab: 'Mesajlar', profJoin: 'Profilin, online dünyaya katılınca diğer oyunculara görünür.',
    rankN: '{n}. sırada', daysN: '{n} gündür oyunda', about: 'Hakkımda', bioPh: 'Kendini tanıt ya da rakiplerine meydan oku…', bioEmpty: 'Henüz bir şey yazmadın.', bioNone: 'Henüz bir şey yazmamış.',
    edit: 'Düzenle', saved: 'Kaydedildi', avPick: 'Profil resmini seç', avHint: 'Resme dokunup değiştirebilirsin',
    achs: 'Başarımlar', achN: '{a}/{b} açıldı', 'tier1': 'Bronz', 'tier2': 'Gümüş', 'tier3': 'Altın', 'tier4': 'Elmas', achLocked: 'Henüz açılmadı', achNext: 'Sonraki kademe: {t} · {v}/{n}', achMax: 'En yüksek kademeye ulaştı!', achGoal: 'Hedef', achNoneO: 'Henüz başarımı yok.',
    'ach.quests': 'Görevlerin Adamı', 'achd.quests': '{n} görev tamamla', 'acht.quests': '{n} görev tamamladı',
    'ach.trades': 'Tüccar', 'achd.trades': '{n} ticaret seferi yap', 'acht.trades': '{n} ticaret seferi yaptı',
    'ach.profit': 'Altın Kese', 'achd.profit': 'Ticaretten {n} altın kazan', 'acht.profit': 'Ticaretten {n} altın kazandı',
    'ach.builds': 'Usta Mimar', 'achd.builds': '{n} inşaat tamamla', 'acht.builds': '{n} inşaat tamamladı',
    'ach.trained': 'Komutan', 'achd.trained': '{n} birlik eğit', 'acht.trained': '{n} birlik eğitti',
    'ach.baseRaids': 'Yağmacı', 'achd.baseRaids': '{n} kervansaray yağmala', 'acht.baseRaids': '{n} kervansaray yağmaladı', 'ach.pAtks': 'Akıncı Beyi', 'achd.pAtks': 'Oyunculara {n} saldırı yap', 'acht.pAtks': 'Oyunculara {n} saldırı yaptı',
    'ach.cvRaids': 'Kervan Avcısı', 'achd.cvRaids': '{n} kervana saldır', 'acht.cvRaids': '{n} kervana saldırdı',
    'ach.hijacks': 'Yol Kesen', 'achd.hijacks': '{n} kervan kaçır', 'acht.hijacks': '{n} kervan kaçırdı',
    'ach.spies': 'Gölge', 'achd.spies': '{n} kez çaşıt gönder', 'acht.spies': '{n} kez çaşıt gönderdi',
    'ach.conquests': 'Fatih', 'achd.conquests': '{n} kervansaray fethet', 'acht.conquests': '{n} kervansaray fethetti',
    'ach.looted': 'Ganimetçi', 'achd.looted': 'Yağmadan {n} kaynak topla', 'acht.looted': 'Yağmadan {n} kaynak topladı',
    'ach.points': 'Yükselen Yıldız', 'achd.points': '{n} puana ulaş', 'acht.points': '{n} puana ulaştı',
    'ach.days': 'Sadık', 'achd.days': '{n} gün oyna', 'acht.days': '{n} gün oynadı',
    noMsgs: 'Henüz mesajın yok. Haritada ya da sıralamada bir oyuncuya dokunup "Mesaj gönder"e bas.', msgSend: 'Mesaj gönder', msgPh: 'Mesajını yaz…',
    block: 'Engelle', unblock: 'Engeli kaldır', blockedDone: 'Oyuncu engellendi. Artık sana mesaj atamaz.', unblockedDone: 'Engel kaldırıldı.', youBlocked: 'Bu oyuncuyu engelledin. Mesajlaşmak için engeli kaldır.',
    report: 'Şikayet et', reportT: 'Şikayet et', reportWhy: 'Neden şikayet ediyorsun?', 'rep.insult': 'Küfür veya hakaret', 'rep.harass': 'Taciz veya tehdit', 'rep.spam': 'Spam veya reklam', 'rep.profile': 'Uygunsuz isim veya profil yazısı', 'rep.cheat': 'Hile veya açık kullanımı', 'rep.other': 'Diğer',
    repNote: 'İstersen kısa bir açıklama ekle', repSend: 'Şikayeti gönder', repSent: 'Şikayetin yöneticiye iletildi. Teşekkürler!', repPick: 'Bir neden seç.',
    delChat: 'Sohbeti sil', delChatDone: 'Sohbet silindi.', viewProfile: 'Profili gör',
    rulesT: 'Topluluk kuralları', rulesIntro: 'Mesajlaşmadan önce kuralları kabul etmelisin:', 'rule1': 'Küfür, hakaret ve aşağılama yok.', 'rule2': 'Taciz, tehdit ve zorbalık yok.', 'rule3': 'Spam, reklam ve dolandırıcılık yok.', 'rule4': 'Kimsenin kişisel bilgisini (telefon, adres, şifre) isteme ve paylaşma.', 'rule5': 'Hile yapma; bulduğun açıkları yöneticiye bildir.',
    rulesBreak: 'Kurallara uymayanlar susturulur ya da oyundan uzaklaştırılır. Rahatsız olursan oyuncuyu engelleyebilir ve şikayet edebilirsin.', rulesOk: 'Kabul ediyorum',
    'err.muted': 'Susturuldun, şu an mesaj atamazsın. Bitiş: {t}', 'err.blocked': 'Bu oyuncu senden mesaj almıyor.', 'err.slow': 'Çok hızlı yazıyorsun, biraz bekle.', 'err.empty': 'Bir şey yaz.', 'err.pbad': 'Bu isim uygun değil, başka bir isim seç.',
    mutedTag: 'Susturuldu', mutedYou: 'Susturuldun. Bitiş: {t}', mutePerm: 'süresiz',
    ipT: 'Aynı internetten girenler', ipD: 'Bu oyuncular aynı internet bağlantısını kullanıyor; o yüzden birbirlerine saldıramaz, destek ya da takas gönderemezler. Aynı evde oturan kardeşler gibi gerçekten ayrı kişilerse izin ver, birbirleriyle normal oynasınlar.', ipAllow: 'İzin ver', ipRevoke: 'İzni kaldır', ipOkOn: 'İzin verildi: birbirleriyle oynayabilirler', ipOkOff: 'Birbirleriyle oynayamazlar', ipNone: 'Şu an aynı internetten giren oyuncu yok.', ipDone: 'İzin verildi. Artık birbirleriyle oynayabilirler.', ipUndone: 'İzin kaldırıldı.', adminNew: '{n} yeni bildirim var',
    adDelT: 'Hesap silme talebi', adDelD: 'destek@kervansavaslari.com adresine hesabının silinmesini isteyen biri yazarsa, e-postanın oyuncunun Google hesabından geldiğini kontrol et ve adını buraya yazıp sil. Köyleri haydut köyü olur. Sonra Firebase konsolunda Authentication → Users listesinden de o kişiyi sil. 30 gün içinde yapılmalı.', adDelBtn: 'Hesabı sil', adDelSure: 'Emin misin? Tekrar bas', adDelArm: '{n} adlı oyuncunun hesabını silmek için 10 saniye içinde tekrar bas.', adDelDone: 'Hesap silindi.', adminReports: 'Şikayetler', noCompl: 'Şikayet yok.', mute1: '1 gün sustur', mute7: '7 gün sustur', muteP: 'Süresiz sustur', unmute: 'Susturmayı kaldır', dismiss: 'Kapat', mutedList: 'Susturulanlar', mutedDone: 'Oyuncu susturuldu.', unmutedDone: 'Susturma kaldırıldı.', reportedTxt: 'Şikayet edilen içerik', repBy: '{a} şikayet etti',
    guideOff: 'Rehberi kapat', guideOffDone: 'Rehber kapatıldı. Hesap → Ayarlar\'dan yeniden açabilirsin.', guideSet: 'Görev rehberi', musicSet: 'Müzik', sfxSet: 'Dokunma sesi', guideOn: 'Açık', guideOffL: 'Kapalı', guideShow: 'Göster', guideTap: 'Buraya dokun', guideWait: 'Bitmesini bekle, sonra ödülünü al',
    ovGoods: 'mal', invDepot: 'Ambar dolu: {n} mal Hazine\'de bekliyor, yer açılınca ambara geçer.',
    depotT: 'Hazine', depotEmpty: 'Boş', depotNone: 'Hazine binası yok: ambar doluyken gelenler çöpe gider. Kurmak için dokun.', depotCapS: 'sığar', prodPaused: 'durdu', depotTip: 'Ambar doluyken kervandan, yağmadan, ödüllerden ve iadelerden gelenler çöpe gitmez: Hazine binasına girer. Ambarda yer açıldıkça kendiliğinden ambara geçer. Hazine yağmalanamaz; seviyesi arttıkça daha çok alır. Üretim ise ambar dolunca durur.',
    qEnds: 'Bitiş {t}', qWait: 'Sırada', qFinish: 'Bitir', bInQ: 'İnşaatta → {n}', 'err.busy': 'Bu bina zaten inşaatta. Bitince bir sonraki seviyeyi sıraya ekleyebilirsin; o arada başka binaları ekleyebilirsin.',
    wvAdd: 'Saldırı ekle', wvN: '{n}. dalga', wvMore: 'Diğer dalgalar ({n})', wvDel: 'Dalgayı sil', wvCount: 'Dalga', wvTag: 'dalga {i}/{n}', wvSent: '{n} dalga yola çıktı.', wvHint: 'Her basışta son dalganın bir kopyası eklenir; sayıları dalga dalga değiştirebilirsin. Dalgalar birlikte yürür ve hedefe sırayla, milisaniye arayla girer.', wvArr: '{n} dalga, ilki ile sonuncusu arasında {ms} milisaniye.',
    ovTitle: 'Genel bakış', ovSub: 'Kaynaklar, birlikler ve hareketler', ovUnits: 'Köydeki birlikler', ovAway: 'Dışarıda', ovMoves: 'Hareketler', ovBuild: 'İnşaat', ovTrain: 'Eğitim', ovHint: 'Köydeki Ana Han binasına dokununca bu pencere açılır.', ovGo: 'Köye git', perH: '/sa', newsT: 'Duyuru', newsFrom: 'Yönetici', newsOk: 'Anladım', newsAdmin: 'Duyuru gönder', newsAdminD: 'Yazdığın duyuru, oyunu açan herkesin ekranında bir kez açılır. Sonradan Hesap sekmesinden tekrar okunabilir.', newsSend: 'Herkese gönder', newsDel: 'Duyuruyu kaldır', newsSent: 'Duyuru gönderildi. Oyuncular oyunu açınca görecek.', newsRemoved: 'Duyuru kaldırıldı.', newsLive: 'Yayında olan duyuru: {t}', tradeGuideT: 'Kervan ticareti nasıl çalışır?', tradeGuide: "Selam kervancılar! Ticaret sistemi yenilendi, kısaca anlatayım:\n\n1) UCUZA AL, PAHALIYA SAT\nHer şehir bazı malları ucuza satar, bazılarını pahalıya alır. Pazar sekmesindeki fiyat tablosunda yeşil ucuz, turuncu pahalı demek.\n\n2) KÂR İKİ SEFERDE GELİR\n• Kervana altın koy, malı ucuz satan bir şehre gönder ve orada mal al (ör. 400 altına yaklaşık 400 tuz).\n• Kervan malı eve getirir. Raporda yazan \"Eve dönen altın\" kazanç değil, harcanmayan bozukluktur.\n• Sonra o malı pahalı alan şehre götürüp sat. Asıl kâr burada gelir (400 tuz yaklaşık 1.500 altın eder).\nKervan ekranı ve raporlar malın en iyi nerede satıldığını gösterir.\n\n3) ERZAK VE MALZEME DE ALINIR\nKervan ekranındaki \"Orada ne alınsın?\" listesinden Erzak ya da Malzeme seçebilirsin. Ormanlık kuzey şehirlerinde malzeme, bozkırda ve baharat kıyısında erzak ucuzdur.\n\n4) ŞEHİR SİPARİŞLERİ\nPazar sekmesinde şehirlerin istediği mallar yazar. Teslim edersen normal satıştan yaklaşık 1,6 kat fazla altın + erzak + malzeme alırsın. Siparişler 24 saat geçerli.\n\n5) İTİBAR\nAynı şehirle ticaret yaptıkça itibarın artar: Yabancı → Tanıdık → Dost → Saygın → Onurlu. Her seviye satışta +%3, alışta −%3 ve sipariş ödülünde +%10 kazandırır.\n\n6) İPUÇLARI\n• Ticaretten gelen altın ambar dolu olsa da kaybolmaz.\n• Tehlikeli yollarda haydut pusuları olabilir; kervanın yanına mızraklı ya da yeniçeri kat.\n• Aynı anda gönderebileceğin kervan sayısı Pazar seviyen kadardır. Pazar'ı yükselt, daha çok kervan gönder.\n\nİyi ticaretler!", resGroup: 'Kaynak', goodsGroup: 'Mal', resTip2: 'Kervan yaklaşık {q} {r} alıp eve getirecek; kaynak eve gelince ambar dolu olsa da kaybolmaz.', resPrices: 'Kaynak fiyatı (altın/adet)', repT: 'İtibar', rep0: 'Yabancı', rep1: 'Tanıdık', rep2: 'Dost', rep3: 'Saygın', rep4: 'Onurlu', repPerk: 'satış +%{s} · alış −%{b} · sipariş +%{o}', repNone: 'Ticaret yaptıkça indirim kazanırsın', repNext: 'Sonraki: {n} · {v}/{m}', repMax: 'En yüksek itibar!', repUp: '{c} şehrinde itibarın yükseldi: {n}!', ordersT: 'Şehir siparişleri', ordersD: 'Şehirler belirli malları istiyor. Teslim edersen normal satıştan çok daha fazla öder, üstüne erzak ve malzeme verir.', ordT: '{c}: {q} {g}', ordHave: 'Ambarında {n} var, gönderebilirsin', ordNeed: 'Ambarında {n} var · ucuz alınır: {c}', ordGo: 'Gönder', ordNone: 'Şu an sipariş yok, birazdan yenisi gelir.', ordWill: 'Sipariş teslim edilecek ({q} {g}), ödül:', ordDone: 'Sipariş teslim edildi: {q} {g}', saleIncome: 'Satıştan kazanç', tradeWorth: 'Aldığın {q} {g}, en iyi fiyatı veren {c} şehrinde yaklaşık {v} altın eder. Kârını almak için malı oraya götürüp sat.', tradeTip: 'Kervan {q} {g} alıp eve getirecek. Kâr, bu malı pahalı alan bir şehre götürüp sattığında gelir: en iyisi {c} (adedi {p}) → yaklaşık {v} altın.', tradeHow: 'Nasıl kâr edilir? 1) Altınla, malı ucuz satan bir şehirden mal al. 2) Kervan malı eve getirir. 3) O malı pahalı alan şehre götürüp sat. Kâr 3. adımda gelir.', updT: 'Yeni güncelleme var!', updD: 'Yeni özellikler için sayfayı yenile.', updBtn: 'Yenile', forN: '{n} birim için', basesH: 'Kervansarayları', 'mn.loot': 'Akın defteri', laS: 'Haydut köylerine hazır şablonla tek dokunuşta yağma', laHint: 'İki asker şablonu kaydet. Listede bir haydut köyünün yanındaki A ya da B\'ye basınca o şablondaki askerler açık köyünden yağmaya gider.', laTpl: 'Şablon {k}', laSave: 'Şablonları kaydet', laSaved: 'Şablonlar kaydedildi.', laNear: '{v} yakınındaki haydut köyleri', laNone: 'Yakında haydut köyü yok.', laFields: 'kare', laNever: 'Henüz yağmalamadın', laLoot: 'kazandın · {n} ganimet', laLost: 'kaybettin', laMoving: 'yolda', laSent: 'Yağma yola çıktı: {n}', laEmpty: 'Bu şablon boş. Önce askerleri yaz ve kaydet.', laShort: 'Köyde bu şablon için yeterli asker yok.', 'err.laNotReady': 'Bu şablon boş ya da köyde yeterli asker yok.', laLock: 'Akın defteri Premium üyelere açık. Haydut köylerini mesafeye göre sıralar, son yağmanın sonucunu gösterir ve kaydettiğin şablonla tek dokunuşta yağmaya gönderir.', allvT: 'Tüm köyler', allvS: 'Bütün köylerin tek tabloda', allvVil: 'Köy', allvTroops: 'Asker', allvBuild: 'İnşaat', allvTrain: 'Eğitimde', allvHint: 'Köyün adına basınca o köye geçersin. Kırmızı sayı: ambar dolmak üzere.', allvLock: 'Tüm köyler tablosu Premium üyelere açık. Bütün köylerinin kaynaklarını, ambarını, nüfusunu, askerlerini, inşaatını ve eğitimini tek ekranda görürsün.', premOnly: 'Premium ile açılır', premP3: 'Bütün köylerde üretim +%10.', premP4: 'Akın defteri: haydut köylerine kayıtlı şablonla tek dokunuşta yağma.', premP5: 'Tüm köyler tablosu: bütün köylerin tek ekranda.', premT: 'Premium üyelik', premOn: 'Premium · bitiş {t}', premNo: 'Premium üye değilsin', builder: 'İnşaatçı', bBusy: 'Meşgul', bIdle: 'Boşta', bNext: 'Bitiş', premPerks: 'Premium ile', premP1: 'İnşaat sırası 2 yerine 10 olur: uyumadan önce 10 binayı sıraya koy.', premP2: 'İnşaatçı göstergesi her zaman elinin altında.', premBuy: 'Premium al', premDays: '{n} gün', premGet: 'Satın al', premPick: 'Bir paket seç', 'err.premPick': 'Önce bir paket seç.', premDone: 'Premium etkin! İnşaat sırası 10, üretim +%10; akın defteri ve tüm köyler tablosu açık.', premExt: 'Premium varsa süresine eklenir.', bldrHint: 'İnşaatçı: {s} · sıra {n}/{m}', fullIn: '{t} sonra dolar', isFull: 'Ambar dolu!', resTip: 'Üretimi ya da kapasiteyi artırmak için satıra dokunup binayı yükselt.', circT: 'Ocak çağrısı', circD: 'Tek mesajla bütün ocak üyelerine yaz.', circNew: 'Çağrı yaz', circL: 'Çağrı', circTo: '{n} üyeye gidecek', circPh: 'Ocağına duyurunu yaz…', circSend: 'Tüm üyelere gönder', circSent: 'Çağrı {n} üyeye gönderildi.', 'err.notLead': 'Bunu sadece ocak lideri yapabilir.', 'err.youBlocked': 'Bu oyuncuyu engelledin. Mesajlaşmak için engeli kaldır.', ovTap: 'Birimin adını görmek için üstüne dokun.', bookT: 'Oyun kitapçığı', bookSub: 'Oyun nasıl oynanır, ne işe yarar', bookChip: 'Kitapçık', bookToc: 'İçindekiler', bookRead: 'Oyun kitapçığını oku', uInfo: 'Bilgi', 'ui.fight': 'Savaş', 'ui.move': 'Yol ve yük', 'ui.train': 'Eğitim', 'ui.noAtt': 'Saldırmaz', 'ui.defI': 'Piyadeye karşı savunma', 'ui.defC': 'Atlıya karşı savunma', 'ui.defA': 'Okçuya karşı savunma', 'ui.spd': 'Hız', 'ui.spdV': '1 kare: {s}', 'ui.spd10': '10 kare yol', 'ui.spdT': 'Kervanla giderken', 'ui.spdA': 'Saldırıda', 'ui.carryV': '{n} kaynak ya da mal', 'ui.noCarry': 'Ganimet taşımaz', 'ui.slow': 'Bir ordu ya da kervan, içindeki en yavaş birimin hızıyla gider. Kervanlar normal hızdan %40 hızlı, saldırılar %50 yavaş ilerler.', 'ui.cost': 'Maliyet (tek birim)', 'ui.pop': 'Nüfus', 'ui.time': 'Eğitim süresi', 'ui.where': 'Eğitildiği yer', 'ui.req': 'Gerekenler', 'ui.noCls': 'Savaşçı değil', 'ui.pack': 'Kervanlarda mal ve altın taşır. Saldırıya katılmaz; kervan saldırıya uğrarsa savunmaya biraz katkı verir.', 'ui.siege.ram': 'Suru yıkar: her sur seviyesi için seviye + 2 koçbaşı gerekir. Kaybedilen saldırıda bile yarısı kadar etki eder.', 'ui.siege.cat': 'Saldırı ekranında seçtiğin binayı yıkar. Saldırıyı kazanırsan sağ kalan mancınıklar iş görür.', 'ui.spy': 'Çaşıtlar savaşa girmez. Hedefin askerlerini, kaynaklarını ve sur seviyesini öğrenir.', 'ui.leader': 'Kervan ele geçirmek için gerekir: her kazanılan saldırıda kervanın refahını düşürür.', 'ui.gov': 'Köy ele geçirmek için gerekir: her kazanılan saldırıda köyün refahını 25-35 düşürür (bir saldırıda yalnız bir Vali sayılır).', 'ui.cls.i': 'Piyade: savunanlar ona piyade savunmasıyla karşı koyar.', 'ui.cls.c': 'Atlı: savunanlar ona atlı savunmasıyla karşı koyar. Mızraklılar atlılara karşı çok güçlüdür.', 'ui.cls.a': 'Okçu: savunanlar ona okçu savunmasıyla karşı koyar.', loyHint: 'Refah 0 olursa Vali saldırısıyla köy ele geçirilir. Saatte yaklaşık 10 puan geri dolar.', 'err.denied': 'Sunucu bu işleme izin vermedi (Firebase kuralı).', 'err.noclan': 'Bir ocakta değilsin.', 'u.ram': 'Koçbaşı', 'u.cat': 'Mancınık', 'ud.ram': 'Surları yıkar. Kazanırsan sur seviyesini düşürür; kaybetsen bile savaştan önce biraz zarar verir.', 'ud.cat': 'Binaları yıkar. Kazanırsan seçtiğin binanın seviyesini düşürür.', catTgt: 'Mancınık hedefi', catHint: 'Saldırıyı kazanırsan sağ kalan mancınıklar bu binanın seviyesini düşürür. Bina seviyesi yükseldikçe daha çok mancınık gerekir.', ramHint: 'Koçbaşılar savaştan önce suru zayıflatır, kazanırsan suru yıkar.', ramRes: 'Sur (koçbaşı)', catRes: '{b} (mancınık)', noDamage: 'hasar yok', 'err.siegeCv': 'Koçbaşı ve mancınık kervanlara saldıramaz.', invsT: 'Ocak davetleri', invBy: '{n} seni davet etti', invT: 'Oyuncu davet et', invD: 'Davet edilen oyuncu kabul ederse ocağın kapalı olsa bile katılır. Oyuncunun kartından da davet gönderebilirsin.', invPh: 'Oyuncu adı', invSend: 'Davet et', invSent: 'Gönderilen davetler', invUndo: 'Geri al', invBtn: 'Ocağa davet et', invDone: 'Ocak davetin gönderildi', invOk: '{n} ocağa davet edildi.', 'err.noPlayer': 'Bu isimde bir oyuncu bulunamadı.', 'err.inThisClan': 'Bu oyuncu zaten ocağında.', mvCancel: 'İptal', 'mv.cancelled': 'İptal edildi, geri dönüyor', mvCancelled: 'İptal edildi. Birlikler {t} içinde geri döner.', 'err.noCancel': 'Artık iptal edilemez: ilk 2 dakika geçti.', cancelHint: 'İlk 2 dakika içinde köy resmindeki deve ya da kılıç düğmesinden iptal edebilirsin.', blindWhy: 'Askerlerinden hiçbiri geri dönmedi. Düşmanın gücü hakkında bilgi toplanamadı.', blindDef: 'Bilinmiyor: geri dönen asker olmadığı için savunanlar görülemedi.'
  });
  Object.assign(L.en, {
    'err.sameip': 'You and this player used the same internet connection (the same Wi-Fi or line) in the last 30 days, so you cannot attack, support or trade with each other. If you are two different people, write to us with Report a bug; once approved the block is lifted.', 'err.server': 'The server could not do that, try again.', 'err.bad': 'The server did not accept this.', 'err.noPlayer': 'No player with that name.',
    introSet: 'Opening animation', introOn: 'On', introOff: 'Off', accFacebook: 'Facebook account', accDel: 'Delete my account', accDelS: 'Your account is deleted for good, your villages become bandit villages', accDelQ: 'Your account, resources, troops, reports and inbox are deleted for good. Your villages lose the names you gave them and become bandit villages. This cannot be undone. Are you sure?', accDelYes: 'Yes, delete my account', accDeleted: 'Your account was deleted.',
    'nav.menu': 'Menu', 'nav.home': 'Village', 'nav.account': 'Account', 'nav.profile': 'Profile', menuT: 'Menu', mEdit: 'Edit', mEditDone: 'Done', mEditHint: 'Tap two icons one after the other to swap them. Tap "Done" when you are finished.', mReset: 'Back to the first order', mResetDone: 'The menu is back in its first order',
    'mn.main': 'Main Hall', 'mn.recruit': 'Recruit', 'mn.rally': 'War Camp', 'mn.mail': 'Messages', 'mn.reports': 'Reports', 'mn.clan': 'Clan', 'mn.chat': 'Clan chat', 'mn.inc': 'Incoming', 'mn.rank': 'Rankings', 'mn.profile': 'Profile', 'mn.overview': 'Overview', 'mn.market': 'Market',
    'mn.trade': 'New caravan', 'mn.ledger': 'Caravan ledger', 'mn.gemx': 'Money Changer', 'mn.mass': 'Mass actions', 'mn.sim': 'Simulator', 'mn.marks': 'Map marks', 'mn.castle': 'Clan castle', 'mn.dip': 'Diplomacy', 'mn.book': 'Guidebook', 'mn.bug': 'Report a bug', 'mn.settings': 'Settings', 'mn.world': 'World news', supOwnT: 'Send support to my villages', supFrom: 'Which village sends it?', supFromOne: 'Sent from: {n}', renB: 'Rename {n}', renHint: 'Tap the pencil next to a village to rename it. Names are up to 24 letters and everyone sees them on the map.', uHomeT: 'In this village', uHomeTot: 'At home {h} · {n} with those out',
    recS: 'all training buildings', recNo: 'Not built yet: {b}', rallyS: 'troops and marches', rallyMap: 'Pick a target on the map', rallyHint: 'To send an attack or support, tap a village or a caravan on the map.',
    accNoName: 'Unnamed player', accRank: 'rank {n}', accVils: '{n} villages', accGemsH: 'Gems and Premium', accGemsL: 'Gems', accBal: 'Balance: {n}', accShopS: 'Gem packs', accPasif: 'Inactive', accGemxS: 'Turn resources into gems',
    accAccH: 'Account', accLogin: 'Account and sign-in', accClock: 'clock and connection', accSetH: 'Settings', accSetS: 'Language, guide, announcements, new game', accUpdS: 'The last 5 updates', accHelpH: 'Help', accBugS: 'Write to the admin', accLegalH: 'Legal', lgPriv: 'Privacy policy', lgPrivS: 'What is kept and how to delete it', lgTerms: 'Terms of use', lgTermsS: 'Game rules, virtual items and ads', lgDel: 'Account deletion', lgDelS: 'Ways to delete your account and data', lgMail: 'Support e-mail',
    itagT: 'Tag', itagPh: 'Your own note (e.g. 2nd wave)', itagDel: 'Remove tag', itagHint: 'Tags are only shown on your phone; they help you tell the attacks in the list apart.', itagSaved: 'Tag saved', itagRemoved: 'Tag removed',
    'itag.gov': 'Governor', 'itag.fake': 'Fake', 'itag.clear': 'Clearing', 'itag.spy': 'Spy', 'itag.big': 'Big army',
    incShare: 'Tell my clan', incShareMsg: '⚔ Attack coming: {from} · {b} → {to} · arrives {t}', incShared: 'Posted in clan chat',
    nightT: 'Cover of darkness', nightOn: 'active now', nightOff: 'not active now', nightNow: 'The cover of darkness is active now: player villages defend at double strength.', nightInc: 'This attack arrives during the cover of darkness: your defence counts double.', nightWarn: 'The arrival falls in the cover of darkness (00:00–08:00): the target defends at double strength.', nightSim: 'Cover of darkness', offL: 'off',
    nightRep: 'The attack arrived during the cover of darkness: the defence counted double.', nightRepD: 'Thanks to the cover of darkness your defence counted double.', nightRepS: 'Cover of darkness: the defence counted double.',
    repShare: 'Share with my clan', repShareMsg: '📜 Report: {s}', repShared: 'Report shared in clan chat', srepOpen: 'Tap to open the report', srepBy: 'shared by {n}', srepGone: 'This message is no longer in the chat.', srepBad: 'This report could not be opened.',
    srepSpyFail: 'The spies were caught; no information came back.', srepBld: 'Buildings', srepConq: 'The village was conquered!', srepAttWon: 'The attacker won', srepDefWon: 'The defender won', srepGo: 'Show on the map ({x}|{y})',
    'rp.ship': 'Resources delivered · {n}', shipText: 'The mules and camels left the resources in {n} and are walking back.', shipGone: 'The target village is no longer yours; the resources are coming back.', shipGot: 'Delivered', shipBack: 'Brought back', shipFull: 'The storehouse was full, so part of the load is coming back.',
    mkT: 'Mark on the map', 'mk.1': 'Target', 'mk.2': 'Careful', 'mk.3': 'Friend', 'mk.4': 'Blue', 'mk.5': 'Purple', mkNotePh: 'Note (optional)', mkDel: 'Remove mark', mkSaved: 'Mark saved', mkRemoved: 'Mark removed', mkList: 'My marks ({n})', mkNone: 'No marks yet. Tap a village and pick a colour at the bottom.',
    mapfT: 'Map filter', mapfS: 'Choose what the map shows. Your own villages are always shown.', mapfReset: 'Show everything',
    'mapf.ai': 'Bandit villages', 'mapf.pl': 'Other players', 'mapf.clan': 'My clan and friends', 'mapf.en': 'Foes', 'mapf.cv': 'Caravans', 'mapf.mk': 'Marked only',
    'mapfH.ai': 'Villages run by the computer', 'mapfH.pl': 'Players without a clan or in other clans', 'mapfH.clan': 'Clan mates, allied and sworn clans', 'mapfH.en': 'Foe clans and clans at war', 'mapfH.cv': 'Other people\'s caravans (yours are always shown)', 'mapfH.mk': 'When on, only villages you marked are shown',
    massOpen: 'Mass actions', shipOpen: 'Send resources to my villages', massT: 'Mass actions', massS: '{n} villages', massRec: 'Mass recruit', massRes: 'Send resources',
    massHome: '{n} at home', massQ: '{n} queued', massPer: 'each', massEach: 'Per village', massFill: 'Fill in', massGo: 'Train all', massHint: 'Each village trains with its own resources in its own building. "Fill in" writes your number for every village, or as many as a village can afford.',
    massTot: '{n} units · {v} villages', massEmpty: 'Write how many to train next to your villages.', massDone: 'Training started in {n} villages', massFail: 'not enough in {n} villages',
    shipOne: 'You need at least two villages to send resources.', shipTo: 'Village the resources go to', shipRoom: 'Free space in the target storehouse', shipCapL: 'carries {n}', shipGo: 'Send', shipAll: 'Send all',
    shipHint: 'Your villages\' mules and camels carry the resources; the faster mules are used first. The animals walk back empty after delivering. Whatever does not fit in the storehouse comes back.',
    shipTot: 'from {v} villages', shipEmpty: 'Write amounts in a village\'s boxes or tap "Max".', shipSent: '{n} shipments on the way · arrival {t}',
    'err.shipNone': 'Write an amount to send', 'err.shipCap': 'Not enough animals (they carry at most {n})', 'err.shipTo': 'You can only send to your own villages',
    'mv.ship': 'Resource shipment',
    fTab: 'Forum', fGen: 'General', fT: 'Clan forum', fIntro: 'Threads stay: plans, defence orders and rules live here. Chat flows away, the forum stays. Moderators open sections, pin and lock threads; hidden sections are only seen by those with the right.',
    fSecs: 'Sections', fSecEdit: 'Edit section', fHidden: 'Hidden section', fHiddenD: 'Only members with the hidden-forum right, moderators and leaders see it.', fDelSure: 'Yes, delete', fSecDel: 'Delete section',
    fPosts: '{n} posts', fLast: 'last: {n}', fNone: 'No threads in this section yet.', fNew: 'New thread', fTitle: 'Title', fText: 'Message', fNewBtn: 'Start thread',
    fSecAdd: 'Add section', fSecPh: 'Section name (e.g. Defence)', fSecAddBtn: 'Add section', fThreads: '{n} threads', fNewN: '{n} new', fGone: 'This thread is gone.',
    fUnpin: 'Unpin', fPin: 'Pin', fUnlock: 'Unlock', fLock: 'Lock', fMove: 'Move', fThDel: 'Delete thread', fEdited: 'edited', fEdit: 'Edit', fDel: 'Delete',
    fLocked: 'This thread is locked: only moderators can write.', fReply: 'Write a reply', fAttach: 'Add report', fAttachS: 'Add one of your reports to your post', fAttachNone: 'No report to add (attack, spy and defence reports can be added).',
    fThGone: 'Thread deleted.', fSecGone: 'Section and its threads deleted.', fLoading: 'Loading…',
    'err.fEmpty': 'Title and message cannot be empty.', 'err.fLocked': 'This thread is locked.', 'err.fMax': 'At most 12 sections.', 'err.notFounder': 'Only the clan founder can do this.',
    repFwd: 'Forward to a player', repFwdMsg: 'Passing you a report: {s}', repFwdOk: 'Report forwarded to {n}.', rfNote: 'Note (optional)', rfName: 'Player name', rfPick: 'Your clan mates and the players you write with',
    rights: 'Rights', rightsHint: 'The founder and leaders give members rights and titles. Only the founder gives and takes the leader right.', rFounder: 'Founder', myRights: 'Your rights',
    'r.L': 'Leader', 'r.d': 'Diplomacy', 'r.i': 'Recruiting', 'r.k': 'Removing members', 'r.c': 'Calls', 'r.f': 'Forum moderator', 'r.g': 'Hidden forum', 'r.p': 'Clan profile', 'r.e': 'Castle and convoys',
    'rd.L': 'Every right: also gives members rights and titles.', 'rd.d': 'Sets allies, sworn clans and foes, declares war.', 'rd.i': 'Sends invitations, accepts and rejects applications.', 'rd.k': 'Removes members from the clan.',
    'rd.c': 'Writes to the whole clan in one message.', 'rd.f': 'Opens and deletes sections, pins, locks, moves and deletes threads, edits posts.', 'rd.g': 'Sees and writes in hidden forum sections.', 'rd.p': 'Changes the clan description and open/closed setting.', 'rd.e': 'Founds and upgrades the clan castle, picks bonuses, starts clan convoys.',
    rTitle: 'Title', rTitlePh: 'e.g. Defence commander', rSaved: 'Rights saved.', crGone: 'This player is no longer in the clan.',
    spyBack: 'Spies coming back', spyAllDie: 'All of them die: send at least {n} spies (more than one and a half times the village\'s spies).', spySees1: 'Those back see the troops in the village.', spySees2: 'Those back see the troops and resources.', spySees3: 'Those back see the troops, resources and buildings.', spySees4: 'Those back see everything, troops away too.',
    spyNoRes: 'At least half of the spies must come back to see the resources.', spyNoBld: 'At least 70% of the spies must come back to see buildings, wall and prosperity.',
    spyLossText: 'You sent {n} spies: {l} were caught by the village\'s spies, {k} came back (the village had {e} spies).', spyDieText: 'All {n} spies you sent were caught. None came back, so you learned nothing about the village.',
    'rp.spied': 'Your village was spied on · {from}', 'rp.spiedNo': 'Spies caught · {from}',
    spiedText: '{from} sent {n} spies to {b}; your spies caught {l} of them.', spiedDead: '{n} of the {e} spies in the village died in this fight.', spiedNoDead: 'None of your spies in the village died.', spiedDeadSup: '{n} of your spies there died in this fight.', spyDlText: 'Your spies killed {n} of the {e} spies in the village.', spiedNone: 'All caught: they saw nothing.',
    spiedSaw1: 'Those who got away saw the troops in the village.', spiedSaw2: 'Those who got away saw your troops and resources.', spiedSaw3: 'Those who got away saw your troops, resources and buildings.', spiedSaw4: 'Those who got away saw everything, your troops away too.',
    spiedTip: 'Each spy in your village stops one and a half coming in: keep more than two thirds as many spies as come at you to stay hidden.',
    'mv.scav': 'At the pastures · {n}', rtU: 'Troops', rtS: 'Pastures', svS: 'pastures',
    'sv.0': 'Lazy gatherers', 'sv.1': 'Humble haulers', 'sv.2': 'Skilled gatherers', 'sv.3': 'Great gatherers',
    svIntro: 'Send the idle troops of your village to gather resources around it. Nobody can attack them; when they come back they bring provisions, materials and gold in almost equal shares. What they bring is their carry capacity times the share of the option: 10%, 25%, 50%, 75%. The bigger the share, the longer the trip.',
    svHint: 'All four options can run at the same time, but an option cannot start again before it is back. A trip cannot be called back; troops out gathering do not defend the village and spies do not see them in it. Resources that do not fit in the storehouse go to the Treasury, and are lost if it is full too. Spearmen, Janissaries, axemen, bowmen, raiders and Sipahis can go.',
    svLocked: 'This option is not open in this village yet. Once opened it stays open.', svCost: 'Cost to open', svUt: 'Opening time', svOpen: 'Open option',
    svNoRes: 'Not enough resources to open it.', svPrev: 'Open {n} first.', svOpening: 'Opening', svBack: 'Back', svHaul: 'They bring',
    svAll: 'All', svGo: 'Send to gather', svNoUnits: 'No troops in the village that can gather.', svPick: 'Type how many troops go: what they bring and the time show here.',
    svDur: 'Time and return', svUnits: 'Troops sent', svOpened: '{n} is opening: ready in {t}.', svSent: 'The troops are out at the pastures, back at {t}.',
    'rp.scav': 'Back from the pastures · {n}', 'rpb.scav': 'The troops of {b} came back from {n}.',
    'err.scvHave': 'This option is already open.', 'err.scvPrev': 'Open the option before it first.', 'err.scvLocked': 'This option is not open yet.', 'err.scvBusy': 'This option is already running; send again when the troops are back.',
    incBanner: '{n} attacks', incAll: 'All incoming attacks ({n})', incLike: 'at {u} speed', incT: 'Incoming attacks ({n})', incS: 'Village by village, in arrival order', incCv: 'Against your caravans', incHint: 'Tap an attack for details. Neither the number nor the kind of incoming troops is shown (spies look like an attack too); work out what is coming yourself and put your own label on the attack.', incNoKind: 'The game does not tell you what is coming: spies, a light probe, an army or a conquest with a Governor; you can work it out yourself from the distance and the arrival time.',
    incOne: 'Incoming attack', incGone: 'This attack has arrived or was called off.', incFromP: 'Attacker', incFromB: 'Attacker\'s village', incTo: 'Target', incFields: '{n} fields', incLeft: 'Set off', incRemain: 'Time left', incSlowest: 'The slowest unit at this speed: {u}', incSlowestHint: 'An army moves at the speed of its slowest unit. At Governor speed it may be coming to conquer your village.', incCvHint: 'The speed of an attack on your caravan cannot be worked out, because it cuts the caravan\'s road.', incGoVil: 'Switch to the target village', incBack: 'All incoming attacks',
    cvMerchant: 'Merchant {n}',
    csTab: 'Castle', csT: 'Clan castle', csNoClan: 'Join a clan to use the clan castle.', csIntro: 'The clan castle gives every member shared strength: production, building speed, training speed, caravan speed, plunder and conquest upgrades. The leader founds it; the castle and its upgrades are paid with goods clan caravans carry into it.', csFound: 'Found the castle', csOnlyLead: 'Only the leader runs the castle and its upgrades; you help by adding goods to the castle caravan.',
    csIntro2: 'The castle level caps the upgrades: at castle level 5 each upgrade can be at most +5%. Upgrades work for every member of the clan.', csStore: 'Castle store', csStoreEmpty: 'The store is empty. Send a castle caravan to bring goods.', csNext: 'Needed for level {n}', csUp: 'Upgrade the castle to level {n}', csMax: 'The castle is at its top level.', csPerks: 'Upgrades', csPerksHint: 'Each upgrade level gives +1%; it cannot pass the castle level.', csPerkCap: 'At the castle level; upgrade the castle first.',
    'pk.prod': 'Production', 'pk.build': 'Building speed', 'pk.train': 'Training speed', 'pk.cvspd': 'Caravan speed', 'pk.loot': 'Plunder', 'pk.conq': 'Conquest', 'pkd.prod': 'More provisions, materials and gold.', 'pkd.build': 'Buildings go up faster.', 'pkd.train': 'Units train faster.', 'pkd.cvspd': 'Trade caravans travel faster.', 'pkd.loot': 'Troops carry more loot.', 'pkd.conq': 'Governors lower prosperity more.',
    cskT: 'Castle caravan', cskIntro: 'The leader opens the castle caravan; while it gathers members add mules, camels, guards and goods. When it arrives the goods go into the castle store and the animals and troops go back to their owners. It can be robbed on the way: the robbing clan shares the loot among its members.', cskStart: 'Open the castle caravan', cskOnlyLead: 'Only the leader can open the castle caravan.', cskGoes: 'This caravan\'s goods go into the castle store.', cskRule: 'The goods you add are given to the castle and do not come back. Animals and troops come back when it returns. If it is attacked, losses are shared in proportion.', cskLoad: 'Goods / castle limit', cskPopL: 'Troop population / castle limit', cskCapNote: 'Castle {lvl} limit', cskAnimals: 'The animals can carry', cskRoom: 'Room left: {g} goods and {p} population of troops. The limit grows with the castle level (+1,000 goods and +60 population per level).', cskFull: 'The caravan is full: a level {lvl} castle carries at most {n} goods. The limit grows with the castle level (+1,000 goods per level).', cskRoad: 'The castle caravan is on the road. When it arrives the goods go into the castle store.', cskBusy: 'Your clan has a castle caravan out; only one clan caravan at a time.', csGo: 'Go to the castle',
    csFounded: 'The clan castle was founded.', csUpDone: 'The castle was upgraded.', csPerkDone: '{n} upgraded.', cskStarted: 'Castle caravan opened; members can add goods.', 'err.castleGoods': 'Not enough goods in the castle store.', 'err.perkCap': 'An upgrade cannot pass the castle level.', 'err.noCastle': 'Found the castle first.', 'err.max': 'At the top level.', 'rp.cskDone': 'The castle caravan reached the castle', cskDoneText: 'The castle caravan arrived; the goods you added are in the castle store.',
    govClimb: 'Every new Governor costs more: {n} Governors count right now (yours, in training and spent on conquests).',
    updNewT: 'The game was updated', updNewS: 'What changed in this update', updLater: 'You can read this again later in Account → Updates.', updsT: 'Updates', updsS: 'What changed in the last 5 updates',
    repDel: 'Delete report', repDeleted: 'Report deleted.', msgDel: 'Delete message', msgDeleted: 'Message deleted.',
    warBtn: 'Declare war on the chosen clan', warSure: 'Sure? Declare war', warAsk: 'You are about to declare war on {n}: every member of that clan is told. Tap again to confirm.', warDone: 'War declared on {n}.', warEnd: 'End the war',
    'dip.w': 'War', 'dip.ws': 'At war', 'dipThey.w': 'declared war on you', 'dipIs.w': 'You are at war with this player\'s clan.', 'dipSet.w': 'War declared on {n}.',
    'rp.war': '{n} declared war on you', warText: 'The clan {n} declared war on your clan (declared by {by}). You now see each other in the foe colour on the map. See Menu → Diplomacy.',
    reqNone: 'No applications yet. When someone applies they show here; accept or reject them.', rkOld: 'shows once they update the game',
    cvyT: 'Clan convoy', cvyIntro: 'Someone in your clan opens a convoy to a city; while it gathers everyone adds mules, camels, guards and goods. It travels as one big caravan and the guards defend it together. At the city everyone sells their own goods at their own prices, and the gold and animals go back to their owners.', cvyGather: 'Gathering time', cvyStart: 'Open a convoy',
    cvyBy: 'Opened by', cvyLeaves: 'Leaves in', cvyLoad: 'Load / capacity', cvyMembers: 'Members', cvyNobody: 'Nobody has joined yet.', cvyJoin: 'Join the convoy', cvyAddMore: 'Add more', cvyJoinBtn: 'Add', cvyRule: 'What you add leaves your village at once. If the convoy is attacked, losses are shared in proportion. It needs enough mules or camels to carry the load.', cvyRoad: 'The convoy is on the road. When it arrives everyone sells and gets back their share.',
    mybCur: 'current', mybEnter: 'Enter village', mybSel: 'Select this village', mybSelDone: 'Current village: {n}', mybInc: '{n} attacks incoming', mybAway: '{n} troops are out right now.', mybHint: 'Support and resources are sent here from your other villages. A caravan and the war camp open from this village.', mybOne: 'A caravan and the war camp open from this village. Once you have a second village you can also send support and resources here.',
    'mn.notif': 'Notifications', 'mn.friends': 'Friends', askT: 'Advisor', askS: 'Ask about the game; I check your village and answer', askPh: 'Ask… (e.g. why can\'t I train troops?)', askGo: 'Ask', askNote: 'The advisor is not an AI: it checks your village with the game\'s rules and searches the guide. It all runs on your phone; your question goes nowhere.', sgT: 'Beginner guide', sgSub: 'Tells a new player what to do, step by step', sgStep: 'Step {n}/{m}', sgDone: 'This step is done', sgTodo: 'Your next job: do the steps below', sgPrev: 'Back', sgNext: 'Next', sgEnd: 'Finish', sgNow: 'Step {n}/{m}: {s}', sgCont: 'Continue', sgHide: 'Hide', sgHidden: 'You can open the guide again from the Beginner guide row in the Account tab.', sgBack: 'Get back to the guide from the card at the top of the Quests tab.', sgOpenB: 'New to the game: Beginner guide', askErr: 'Something went wrong; try asking another way.', instT: 'Install the app', instS: 'Put the game on your phone\'s home screen', instW1: 'Opens with one tap, full screen', instW2: 'No address bar or tabs, like an app', instW3: 'Phone notifications (on iPhone only when opened from the home screen)', instOne: 'Your browser can install the game right away.', instGo: 'Install', instOk: 'The game is on your home screen!', instIos1: 'Tap <b>Share</b> at the bottom of Safari {i}', instIos1b: 'Tap your browser\'s <b>Share</b> button {i} (in Chrome, next to the address bar)', instIos2: 'Scroll down and choose <b>Add to Home Screen</b> {i}', instIos3: 'Tap <b>Add</b> at the top right. The game icon appears on your home screen.', instIosNote: 'The first time you open it from the home screen, sign in with Google once more; your village is just where you left it.', instApp1: 'It cannot be installed from inside this app. Open the <b>•••</b> menu at the top right and choose <b>Open in {b}</b>.', instApp2: 'On the page that opens, tap this button again.', instAnd1: 'Tap the <b>⋮</b> menu at the top right of your browser {i}', instAnd2: 'Choose <b>Install app</b> or <b>Add to Home screen</b>.', instPc1: 'Click the <b>install</b> icon at the right of the address bar, or open the browser menu.', instPc2: 'Choose <b>Install app</b>.', instHide: 'Do not show this button again', frS: 'Add friends and see who is in the game', frAddL: 'Player name', frAddB: 'Send request', frIn: 'Requests for you', frOut: 'Requests you sent', frList: 'Your friends ({n})', frOnN: '{n} online', frNone: 'No friends yet. Type a player\'s name above or send a request from their profile.', frOk: 'Accept', frNo: 'Decline', frCancel: 'Cancel', frAdd: 'Add friend', frSentT: 'Friend request sent.', frPend: 'Request sent', frIsF: 'Your friend', frDel: 'Remove friend', frDelQ: 'Sure? Tap again', frAccepted: 'You are friends now!', frWants: 'Wants to be your friend', frHint: 'Friends see whether the other is in the game and when they were last on. The other player has to accept your request. Up to 100 friends.', 'err.frNone': 'No player with that name.', 'err.frAlready': 'You are already friends.', 'err.frBlocked': 'You cannot be friends with this player (blocked).', 'err.frSent': 'Your request is already sent.', 'err.frFull': 'The friend list is full (100 at most).', 'nt.sub': 'News on your phone while the game is closed', 'nt.kinds': 'Which news?', 'nt.atk': 'Incoming attacks', 'nt.atkD': 'When an attack sets off for your village or caravan, on bandit raids and when an attack lands', 'nt.bld': 'Buildings and troops', 'nt.bldD': 'When a building is finished and when training is done', 'nt.cv': 'Caravan news', 'nt.cvD': 'Your caravan reached a city, came home, was robbed or spied on', 'nt.msg': 'Messages and clan', 'nt.msgD': 'New private messages, clan chat (at most once every 10 minutes) and declarations of war', 'nt.turnOn': 'Turn on notifications on this phone', 'nt.onDev': 'Notifications are on on this phone.', 'nt.offDev': 'Turn off on this phone', 'nt.test': 'Test notification', 'nt.testSent': 'Test notification sent; it should arrive in a few seconds.', 'nt.lastOk': 'Last notification {t}: sent to your phone.', 'nt.lastBad': 'Last notification {t}: could not be sent ({c}).', 'nt.onDone': 'Notifications are on.', 'nt.offDone': 'Notifications are off on this phone.', 'nt.fail': 'Notifications could not be turned on. Try again in a little while.', 'nt.noSup': 'This browser does not support notifications. Use Chrome, Edge or Firefox; on an iPhone, add the game to the Home Screen.', 'nt.denied': 'Notification permission is off. Allow notifications for this site in the browser settings, then try again.', 'nt.deniedIos': 'Notification permission is off. On the iPhone, turn it on in Settings → Notifications → Caravan Wars.', 'nt.iosT': 'Important for iPhone and iPad', 'nt.ios1': 'Open the game in Safari.', 'nt.ios2': 'Tap the Share button at the bottom (the square with an arrow) and choose "Add to Home Screen".', 'nt.ios3': 'Open the game from its icon on the Home Screen and turn notifications on here.', 'nt.iosWhy': 'Without this you get no notifications: Apple sends them only to games added to the Home Screen. iOS 16.4 or newer is needed.', 'nt.iosOk': 'The game is open from your Home Screen; you can get notifications.', 'nt.foot': 'No notifications come while the game is on the screen; you see the news in the game. Your choice of news is saved to your account; turn notifications on separately on each phone.', 
    'mn.sancak': 'Tughs', sancakS: 'Tughs that strengthen your villages',
    'mn.heybe': 'Saddlebag', heybeS: 'Your items and tughs', heyItems: 'Items', heybeShop: 'Buy chests or teleports in the shop', shopHeybe: 'For your Saddlebag',
    teleT: 'Teleport', teleD: 'Moves your village to a new place. Only while you have one village, nothing of yours is out and no attack is coming.', teleShopD: 'Puts 1 teleport in your Saddlebag.', teleHave: '{n} teleports in your Saddlebag', teleUse: 'Teleport', teleBuy: 'Buy for {n} gems', teleBought: 'A teleport went into your Saddlebag.',
    'teleMode.dir': 'Pick a direction', 'teleMode.near': 'Next to a friend', 'teleMode.clan': 'Near your clan',
    teleDirH: 'Your village moves to a free spot on that side of the world, at the edge where new players arrive.', teleNearH: 'Your village moves 7-11 fields from the player you pick, just outside their village\'s area.', teleClanH: 'Your village moves to a free spot near the middle of your clanmates\' villages.', teleClanN: '{n} clanmates',
    teleSearch: 'Search players', teleSure: 'Are you sure? Your village will move and this cannot be undone. 1 teleport leaves your Saddlebag.', teleYes: 'Yes, teleport', teleDone: 'Your village moved: {x}|{y}', teleRep: 'Your village moved from {a} to {b}.', killQ: '{n} × {u} being slaughtered', killNext: 'next', killAll: 'all', killHome: '{n} at home', killBtn: 'Slaughter', killing: '{n} {u} went to the slaughterhouse', killCancelled: 'Slaughter cancelled; the animals and materials came back.', killUse: 'Meat sells in the cities with a caravan, or turns into provisions or gold in Market → Convert resources: 1 meat = {n} provisions or {n} gold. A slaughtered animal frees its room in the Dormitory when it is done.', killSell: 'Sell by caravan', 'err.killUnits': 'There are not that many animals at home (the ones on the road cannot be slaughtered).', convMeat: '1 meat = {n} provisions or {n} gold.', convMeatDone: '{n} meat became {m} {b}.',  spreadRep: 'Your village stood inside another village or on a mountain, so it moved from {a} to the nearest good free spot, {b}, where it can be seen clearly on the map. Your buildings, troops and resources are all still there.', 'rp.tele': 'Your village teleported', 'rp.spread': 'Your village moved a little',
    'err.teleNone': 'No teleport in your Saddlebag.', 'err.teleOne': 'You can only teleport while you have one village.', 'err.teleMoves': 'You cannot teleport while troops, support or caravans of yours are out.', 'err.teleInc': 'You cannot teleport while an attack is coming.', 'err.teleClan': 'There is nobody else in your clan.', 'err.teleSpot': 'No free spot there; try another choice.',
    'dir.n': 'North', 'dir.ne': 'North-east', 'dir.e': 'East', 'dir.se': 'South-east', 'dir.s': 'South', 'dir.sw': 'South-west', 'dir.w': 'West', 'dir.nw': 'North-west', 'dir.rnd': 'Random',
    'dirS.n': 'N', 'dirS.ne': 'NE', 'dirS.e': 'E', 'dirS.se': 'SE', 'dirS.s': 'S', 'dirS.sw': 'SW', 'dirS.w': 'W', 'dirS.nw': 'NW',
    rsT: 'Start again', rsS: 'From scratch in the world, from the side you pick', rsWarnT: 'Everything except your gems will be reset.', rsWarn: 'Your villages, buildings, troops, resources and goods, the items and tughs in your Saddlebag, your reports, quests, achievements and your clan membership go. Your name stays. Gems you paid for stay; like a new player you also get the starting gems, 1 teleport and new-player protection.', rsDir: 'Where do you want to start?', rsGo: 'Reset everything and start', rsSure: 'Last time: are you sure? This cannot be undone.', rsYes: 'Yes, reset',
    scOne: 'Tugh', scVils: 'Tughs in your villages', scNoneV: 'No tugh up', scPut: 'Put up in this village', scTake: 'Take down', scLockT: 'can come down or be swapped in {t}', scInv: 'Your tughs',
    scInvNone: 'No tughs yet. You win them in battles, by training Governors, with achievements or from the chests in the shop.', scLv: 'Level {n}', scSpecial: 'Special tugh', scMerge: 'Combine: 3 → level {n}', scMergeNeed: '{n} more needed to combine.',
    scRule: 'Each village flies one tugh. A tugh put up can come down, or be swapped, after 24 hours. Three tughs of the same kind and level combine into one of the next level (up to 9). Special tughs do not combine.',
    scPutTo: 'Which village?', scSwap: 'This village flies {n} now; it goes back to your Saddlebag if you swap.', scPutDone: 'The tugh is up in {n}.', scTakeDone: 'The tugh went into your Saddlebag.', scMergeDone: 'Combined: {n}',
    scFound: 'You found a tugh on the battlefield!', 'scWhy.gov': 'You trained a new Governor; the Divan gave you a tugh.', 'scWhy.ach': 'Tughs won for your achievements:', 'rp.scGov': 'Governor tugh won', 'rp.scAch': 'Achievement tugh won',
    fortShared: 'This fort is the same for every player: if someone plunders it, it is empty for everyone, and its troops gather again in half an hour. It also takes spy support.', bdVil: 'Abandoned village', bdOwner: 'Bandit village', bdHint: 'The owner of this village started again and left it to the bandits. Its buildings and stored resources are still there, with no troops inside. You can plunder it or take it with a Governor.',
    chestA: 'Plain tugh chest', chestAD: 'A random tugh · level 1-2 · by watching a short ad, up to {n} times a day', chestG: 'Fine tugh chest', chestGD: 'A random tugh · level 3-5', chestGot: 'From the chest: {n}', chestOdds: 'Chances: {s}', chestPct: '{n}%', convT: 'Convert resources', convD: 'Turn provisions, materials and gold into each other, 1 for 1, at once. You can convert up to the free room in the storehouse for the resource you get.', convGet: 'I get', convRoom: 'Free room in the storehouse for {r}: {n}', convMax: 'Max', convBtn: 'Convert', convDone: '{n} {a} became {n} {b}.', 'err.convNone': 'Nothing to convert. Type an amount.', 'err.convFull': 'No room in the storehouse for that resource.', 'err.convSame': 'Pick two different resources.',
    'err.scNone': 'That tugh is not in your Saddlebag.', 'err.scLock': 'A tugh put up cannot come down or be swapped before 24 hours ({t} left).', 'err.scPop': 'Your village does not have enough population room, so the tugh cannot come down: the limit without it is {cap} and the village has {used}. Cut your troops or upgrade the Lodgings first.', scPopW: 'Not enough population room: the limit without it is {cap}, the village has {used}. This tugh cannot come down for now.', scLockSwap: 'The tugh in this village cannot be swapped before 24 hours ({t} left).', 'err.scMerge': 'Combining needs 3 tughs of the same kind and level.', 'err.adDay': 'You have used today\'s {n} ads. They come back at midnight.', adWatch: 'Watch ad', adLeft: '{n}/{m} left today', adNone: 'No ad to show right now. Try again shortly.', adSkip: 'The ad was closed before the end; no chest this time.',
    ovSc: 'Tugh', ovScNone: 'No tugh in this village', ovScHint: 'You can put up a tugh here from the Saddlebag.', 'scn.prod': 'Tugh of Plenty', 'scn.train': 'Tugh of Drill', 'scn.att': 'Tugh of Assault', 'scn.def': 'Tugh of Defence', 'scn.pop': 'Tugh of Hearth', 'scn.carry': 'Tugh of Plunder', 'scn.cvspd': 'Tugh of the Road', 'scn.gov': 'Tugh of the Divan', 'scn.axraid': 'Raider Tugh',
    'scs.prod': 'Production +{p}%', 'scs.train': 'Training +{p}%', 'scs.att': 'Attack +{p}%', 'scs.def': 'Defence +{p}%', 'scs.pop': 'Population +{p}%', 'scs.carry': 'Loot +{p}%', 'scs.cvspd': 'Caravans +{p}%', 'scs.gov': 'Governor −{p}%', 'scs.axraid': 'Axe, Raider +{p}%',
    'sce.prod': 'Provisions, materials and gold +{p}%', 'sce.train': 'Training speed +{p}%', 'sce.att': 'Attacks from this village +{p}% strength', 'sce.def': 'Defence of this village +{p}%', 'sce.pop': 'Population limit +{p}%', 'sce.carry': 'Loot carried +{p}%', 'sce.cvspd': 'Trade caravan speed +{p}%', 'sce.gov': 'Governor price −{p}%', 'sce.axraid': 'Axemen and Raiders attack +{p}%',
    cvyStarted: 'Convoy opened. Your clanmates can join.', cvyJoined: 'Added to the caravan.', 'err.ccvBusy': 'Your clan already has an open convoy.', 'err.noTrade': 'There is no caravan trade in this world.', 'err.w2noSell': 'Resources cannot be sold for gems in this world.', exNoSell: 'In this world the Money Changer only sells resources for gems; resources cannot be sold for gems (gems are shared by both worlds).', wldT: 'Worlds', wldW1: 'Caravan World 1 · change world', wldW2: 'Caravan World 2 · change world', w2Left: 'Caravan World 2 · ends in {t}', w2Rule: 'The player with the most villages wins', w2Mine: 'you have {n} villages', w2Over: 'Caravan World 2 has ended', w2Won: 'Winner: {n} · {v} villages', w2NoWin: 'No winner.', 'err.w2ended': 'This world has ended; no more moves can be made.', 'err.w2full': 'This world is full (50 players).', 'err.w2pre': 'This world has not opened yet.', 'err.ccvClosed': 'The convoy has left; you can no longer join.', 'err.ccvPop': 'That many troops do not fit in the convoy.', 'err.ccvCarry': 'Not enough mules or camels to carry this load.', 'err.ccvCargo': 'The convoy is full.', 'err.cskCargo': 'The castle caravan is full: a level {lvl} castle carries at most {cap} goods, room for {room} more. The limit grows with the castle level.', 'err.cskPop': 'That many troops do not fit in the castle caravan: a level {lvl} castle takes at most {cap} population of troops, room for {room} more.', 'err.noclan': 'Join a clan first.',
    'rp.cvyDone': 'The clan convoy reached {c}', 'rp.cvyCancel': 'The clan convoy did not leave', 'rp.cvyShare': 'Your share of the loot from the [{tag}] convoy', cvyDoneText: 'The convoy reached {c}. Your goods that survived were sold at your prices.', cvyCancelText: 'The convoy did not leave because it had too few mules or camels; what you added came back.', cvyBack: 'Came back', cvyShareText: 'Your clan robbed the [{tag}] convoy; the loot was shared equally among {n}.',
    repTab: 'Reports', newsTab: 'World', wNewsT: 'World news', newsHint: 'Caravans robbed in the last 24 hours. Tap one to see where on the map; the spot stays marked on the map for 2 hours.', newsNone: 'No caravan was robbed in the last 24 hours.',
    'nw.raid': '{by} plundered {vic}\'s caravan', 'nw.capt': '{by} hijacked {vic}\'s caravan', nwMerchant: 'merchant {n}', nwNear: 'on the road to {c}',
    wT: 'World domination', wRule: 'A clan that holds {p}% of all player villages for {d} days wins the world.', wNotYet: 'The world has {n} player villages now; the race starts after {m}.', wHolding: 'Holding the line: {t} left to win', wWonT: 'The world is won', wWon: 'The clan {n} has won the world!',
    ratioRule: 'The two sides of a trade can differ in value by at most 2 times (provisions, materials and gold count 1, goods count their price).', 'err.ratio': 'This trade is too uneven: the two sides can differ in value by at most 2 times.',
    mhT: 'Offer history', mhSub: 'Your last 30 market deals', 'mh.post': 'You posted an offer', 'mh.cancel': 'You withdrew your offer', 'mh.buy': 'You took {n}\'s offer', 'mh.sold': '{n} took your offer',
    bigT: 'Big order', bigWant: '{c} wants {q} {g}', bigPer: 'Each delivery', bigBonus: 'Bonus when finished:', bigLeft: 'Time left', bigHint: 'Deliver in parts with several caravans; each delivery is paid at once, and if all of it arrives in time you get the big bonus.',
    bigPartT: 'Big order: {d} {g} delivered ({got}/{q})', bigDoneT: 'Big order finished! ({q} {g})',
    rtOpen: 'Route calculator', rtT: 'Route calculator', rtSub: 'Same cargo, every city', rtGuess: 'You picked no cargo, so this uses the most valuable goods in your storehouse:', rtCargo: 'Your cargo:', rtAnimals: 'capacity {n}',
    rtOrder: 'order', rtWay: 'one way {t}', rtSale: 'sale', rtHour: '{n} an hour', rtPick: 'Pick', rtBack: 'Back to the caravan', rtNote: 'An estimate: selling a lot in one city lowers its price, and the caravan can be attacked. Per hour counts the round trip.',
    ldT: 'Caravan ledger', ldSub: 'Your last 40 trade trips', ldAll: 'All trips', ldSum: 'Total sales over {n} finished trips: {g} gold.', ldRoad: 'on the road', ldBack: 'coming back', ldDone: 'done', ldRecalled: 'called back', ldLost: 'lost', ldHits: '{n} attacks',
    ldSold: 'Sold:', ldCarried: 'Carried:', ldBought: 'Bought:', ldOrder: 'Order: {q} {g} → {n} gold', ldHome: 'Brought home: {n} gold', ldCapt: '{from} hijacked the caravan', ldHeld: '{from} attacked, the caravan held', ldRobbed: '{from} plundered the caravan',
    rcBtn: 'Call back', rcSure: 'Sure?', rcAsk: 'The caravan turns around where it is and brings the goods home unsold. Tap again to confirm.', rcDone: 'The caravan is coming back, home in {t}.', 'err.noRecall': 'This caravan can no longer be called back.', 'mv.recalled': 'Called back',
    'rp.turned': 'The caravan had turned back', turnedText: 'When your army arrived the caravan had been called back and changed its route; your army could not find it and is heading home.',
    supSendT: 'Send support', supSpyT: 'Send spy support', supBdHint: 'If it is still a bandit village when the support arrives, only the spies stay: anyone who sends spies here meets the spies in the village (each spy in the village counts as one and a half), you get points for the caught spies by your share of the spies, and a report; the other troops come back without fighting. If you or a clan mate conquer the village before then, all of it goes in. Call your support back from the war camp whenever you like.', supArrNote: 'Support goes into the village if, when it arrives, the village is yours or a clan mate\'s (you can send it behind a Governor); otherwise it comes back without fighting.', supBackT: 'Coming back', supBackBd: 'The village is a bandit village, so only the spies stayed; the other troops are coming back.', 'err.supBdSpy': 'Bandit villages take spy support only.', 'rp.spiedSup': 'Your spies caught · {from} → {b}', spiedSupText: '{from} sent {n} spies to {b} ({h}), where your spies stand as support; the spies in the village caught {l} of them.', supSendBtn: 'Send the support', supSendHint: 'Your troops stand in this village and defend it if it is attacked. They cannot attack or raid from there. Call them back any time from the War Camp; the owner can also send them back.', supOnlyClan: 'Support can only be sent to clan mates.',
    supInP: 'Support from {n}', supOutP: 'Your troops in {p}\'s village {n}', supSentP: 'The support was sent back to its owner.', 'err.supClan': 'You can only support your own villages and clan mates.', 'err.supPack': 'Mules and camels cannot be sent as support.',
    'rp.sup': 'Support arrived: {n}', 'rp.supNo': 'Support could not arrive: {n}', 'rp.supin': '{from} sent support', 'rp.supleft': '{from} called their support back', 'rp.suploss': 'Support took losses: {n}', 'rp.supret': 'Support sent back: {n}',
    'rpb.sup': 'Your troops reached {n} and are defending it.', 'rpb.supNoMate': 'When the support arrived the village belonged to {n} (not you or a clan mate); the troops are coming back without fighting.', 'rpb.supNo': 'Your troops could not support {n} (the village changed or they are no longer your clan mate) and are heading home.', 'rpb.supin': '{from} sent support to your village. These troops defend it.', 'rpb.supleft': '{from} called back their support from your village.', 'rpb.suploss': 'Your support troops in {n} took losses in an attack:', 'rpb.supret': 'Your troops in {n} were sent back and are heading home.',
    noTroops: 'You have no troops to send.',
    dipTab: 'Diplomacy', dipT: 'Clan diplomacy', dipText: 'The clan leader marks other clans as ally, sworn or foe. The marks show as colours on the map: ally turquoise, sworn purple, foe pink-red. Marks are one-sided; the other clan keeps its own list.',
    dipNoClan: 'Join a clan to use diplomacy.', dipAdd: 'Add a clan', dipClan: 'Clan', dipRemove: 'Remove', dipNone: 'None yet.', dipNoOther: 'There is no other clan to add.',
    dipLeadHint: 'Allies and sworn clans do not block attacks; the attack screen warns you. All clan members see this list.', dipOnlyLead: 'Only the clan leader can change diplomacy.',
    'dip.a': 'Ally', 'dip.n': 'Sworn', 'dip.e': 'Foe', 'dip.as': 'Allies', 'dip.ns': 'Sworn clans', 'dip.es': 'Foes',
    'dipThey.a': 'they marked you as ally', 'dipThey.n': 'they swore an oath with you', 'dipThey.e': 'they declared you a foe', dipUs: 'Clans that listed you',
    'dipIs.a': 'This player\'s clan is your ally.', 'dipIs.n': 'Your clan is sworn to this player\'s clan.', 'dipIs.e': 'This player\'s clan is your foe.',
    'dipWarn.a': 'Careful: this player\'s clan is your ally.', 'dipWarn.n': 'Careful: your clan is sworn to this player\'s clan.',
    'dipSet.a': '{n} added as ally.', 'dipSet.n': '{n} added as sworn.', 'dipSet.e': '{n} declared a foe.', dipRemoved: 'Removed.', dipPick: 'Pick a clan first.', dipMax: 'You can mark at most 60 clans.',
    'lg.al': 'Ally', 'lg.nap': 'Sworn', 'lg.en': 'Foe',
    'rk.pts': 'Points', 'rk.clan': 'Clans', 'rk.dom': 'World domination', 'rk.pr': 'Trader', 'rk.lo': 'Plunderer', 'rk.cv': 'Caravan hunter', 'rk.sp': 'Spy', 'rk.cq': 'Conqueror',
    'rk.od': 'Opponents defeated', 'od.o': 'Total', 'od.a': 'Attacking', 'od.d': 'Defending', 'od.s': 'Supporting',
    'odT.o': 'Most opponents defeated', 'odT.a': 'Most opponents defeated attacking', 'odT.d': 'Most opponents defeated defending', 'odT.s': 'Most opponents defeated supporting',
    'odh.o': 'Total points for enemy units defeated in attack, defence and support.', 'odh.a': 'Defending units you killed in villages and caravans you attacked. Spearman 4, Janissary 5, axeman 1, bowman 5, raider 5, Sipahi 6, ram 4, catapult 12, spy 1, Caravan Master 40, Governor 200 points.',
    'odh.d': 'Attacking units killed at your villages and caravans. Spearman 1, Janissary 2, axeman 4, bowman 2, raider 13, Sipahi 12, ram 8, catapult 10, spy 2, Caravan Master 20, Governor 200 points. Support troops in the village take their share.', 'odh.s': 'Attackers killed by your support troops standing in other players\' villages: your share of the troops in the village.',
    'odd.o': 'total points', 'odd.a': 'attack points', 'odd.d': 'defence points', 'odd.s': 'support points', odClans: 'Opponents defeated: clans',
    odT: 'Opponents defeated', odLine: 'Attacking {a} · Defending {d} · Supporting {s}', odRepA: 'Opponents defeated (attack): +{n} points', odRepD: 'Opponents defeated (defence): +{n} points', odRepS: 'Opponents defeated (support): +{n} points',
    'rkT.pts': 'Top players', 'rkT.pr': 'Top traders', 'rkT.lo': 'Top plunderers', 'rkT.cv': 'Caravan hunters', 'rkT.sp': 'Spies', 'rkT.cq': 'Conquerors',
    'rkh.pts': 'Points from building levels.', 'rkh.pr': 'Total profit from caravan trade.', 'rkh.lo': 'Total goods and resources plundered from villages and caravans.', 'rkh.cv': 'Caravans plundered and hijacked.', 'rkh.sp': 'Spy missions sent.', 'rkh.cq': 'Villages conquered.',
    'rkd.pr': 'gold profit', 'rkd.lo': 'plundered', 'rkd.cv': 'caravans', 'rkd.sp': 'missions', 'rkd.cq': 'conquests', rkEmpty: 'Nobody in this ranking yet.',
    blindCv: 'Without spying you go in blind to the guards. If you lose, you will not see inside the caravan.',
    moraleWarn: 'Zeal {n}%: this player is much smaller than you, so your troops hit with only {n}% of their strength.', moraleRep: 'Zeal {n}%: the target is much smaller than you, so your troops hit with {n}% strength.', morale: 'Zeal',
    lpL: 'Resource to plunder first', lpEven: 'Share equally',
    spyChance: 'Chance of success', spyOddsUnknown: 'You do not know how many spies the village has. Each spy in a village counts as one and a half: send more than one and a half times as many and some come back.', spyOddsFrom: 'Your last spy report saw {n} spies there ({a}).',
    simMix: 'Attack type', clsI: 'infantry', clsC: 'cavalry', clsA: 'archers', simMixHint: 'Defenders resist with their infantry, cavalry and archer defence in these shares.', simOldIntel: 'The spy report is from {a}; the village may have changed since. The result is an estimate.',
    cvUnknown: 'Caravan', cvGoingTo: 'Heading to:', aVillage: 'a village',
    pnameLeft: 'You can change your name at most twice. Changes left: {n}', 'err.pnameMax': 'You have already changed your name twice.',
    bugT: 'Report a bug', bugS: 'Goes straight to the admin', bugL: 'What happened?', bugPh: 'What were you doing, what did you expect, what happened?', bugSend: 'Send', bugNote: 'The game version and device details are added.', bugShort: 'Please add a little more detail.', bugThanks: 'Thanks, your report reached the admin.', 'rep.bug': 'Bug report',
    buyHow: 'Type how much of each good or resource to buy; you can pick several. The caravan buys from top to bottom as far as its gold and room allow.', bFill: 'Fill', bFillNoPack: 'Add mules or camels to the caravan first.', bFillFull: 'The caravan has no room left.',
    buyOverCap: 'The caravan carries at most {n}; the rest is not bought.', buyOverGold: 'Gold may run short: the caravan buys what it can, in order.', loadU: 'load',
    'nav.quests': 'Quests', ovMainHint: 'Open and upgrade the building', ovHint2: 'Tap the Main Hall in your village to open this window.',
    rallyT: 'War Camp', supIn: 'Support from {n}', supOut: 'Your troops standing in {n}', supBack: 'Send back', supCall: 'Call back',
    supHint: 'Support troops defend the village they stand in but cannot attack or raid from it. Send them back and they return to their home village.', supSent: 'The troops are heading back to {n}.', supMerged: 'Their home village is no longer yours; the troops joined this village.',
    stayedText: 'The troops that took {n} stay there as support. You can send them back from the War Camp in the overview:',
    spyAway: 'Troops away from home', spyAwayNone: 'No troops away from home.', spyAwayHid: 'To see troops away from home, more than 90% of the spies must come back.',
    exMaxN: 'Slider all the way right: {n} gems', exResGive: 'Or type how much {r} to give', exResGet: 'Or type how much {r} you want', exTooLittle: 'That much {r} is not worth 1 gem; 1 gem needs at least {n}.', tipGoods: 'Trade goods (total)',
    exT: 'Money Changer', exIntro: 'Turn your resources into gems, or gems into resources, at once.', exSellS: 'Sell:', exBuyS: 'Buy:', exPer: 'The numbers show how many resources 1 gem is worth.', exOpen: 'Visit the money changer',
    exSell: 'Sell resources', exBuy: 'Buy resources', exNow: 'Current price', exRateSell: '{n} {r} for 1 gem', exRateBuy: '1 gem buys {n} {r}', exGemsGet: 'How many gems do you want?', exGemsPay: 'How many gems do you want to spend?',
    exEnter: 'Type a number of gems.', exGive: 'You give', exGet: 'You get', exSellBtn: 'Sell', exBuyBtn: 'Buy', exSold: 'You sold {n} {r} for {g} gems.', exBought: 'You bought {n} {r} with {g} gems.',
    exHow: 'Prices move: sell a lot of one resource and it gets cheaper, buy a lot and it gets dearer; it returns to normal within a few hours. Prices follow your villages\' average production, the same for all three resources. The money changer keeps 5% when you sell and 8% when you buy: gems from one resource spent on another bring back about 80%.',
    'err.exNum': 'Trade at least 1 gem.', 'err.exDry': 'The money changer has no gems left for this resource; try again later.', 'err.exRes': 'You do not have that many resources.', 'err.exSpace': 'Your storehouse does not have that much room.',
    dngFx0: 'Sales {s}. Spies with the caravan count 3 times, enemy spies only half.', dngFx1: 'Sales {s}. Spies with the caravan count twice, enemy spies 25% weaker.',
    dngFx2: 'Sales {s}. Spies are equal: whoever sends more wins.', dngFx3: 'Sales {s}. Your caravan is open to everyone on the map: cargo, guards and destination show without spying.',
    cvSpyRule0: 'Safe road: each spy with the caravan counts as 3, each of yours as half. If you cannot beat its spies, yours are caught.', cvSpyRule1: 'Low-risk road: each spy with the caravan counts as 2, each of yours as 0.75. If you cannot beat its spies, yours are caught.',
    cvSpyRule2: 'Dangerous road: spies are equal. Send more than the caravan has to win; on a tie the caravan wins.', cvSpyRule3: 'Very dangerous road: this caravan\'s cargo and guards are open to everyone. Spies are equal.',
    cvOpen: 'On a very dangerous road: its cargo, guards and destination are open to everyone.', cvSpyTip: 'Spies riding with the caravan catch enemy spies. On safe roads they are stronger.', roadBonus: 'Road bonus',
    slowTag: 'spooked', cvSlowNow: 'Spooked: half speed on this road (until {t})', spySlowNew: 'The caravan noticed your spy and got spooked: it moves at half speed for the rest of this road. New arrival: {t}', spySlowOld: 'The caravan is already spooked and moving at half speed. Arrival: {t}',
    spyCvSlow: 'If your spy succeeds, the caravan gets spooked and moves at half speed for the rest of this road, giving your attack time to catch it.', 'rp.pslow': '{from} spied on your caravan; it slowed down',
    pslowText: '{from} spied on your caravan. It got spooked and moves at half speed for the rest of the road to {city}. Arrival at the city: {t}. An attack may follow!', pslowBack: '{from} spied on your caravan. It got spooked and moves at half speed on the way home. Arrival home: {t}. An attack may follow!',
    'nav.profile': 'Profile', profTab: 'My profile', msgTab: 'Messages', profJoin: 'Your profile becomes visible to other players once you join the online world.',
    rankN: 'Rank #{n}', daysN: 'Playing for {n} days', about: 'About me', bioPh: 'Introduce yourself or challenge your rivals…', bioEmpty: 'Nothing written yet.', bioNone: 'Nothing written yet.',
    edit: 'Edit', saved: 'Saved', avPick: 'Choose your picture', avHint: 'Tap the picture to change it',
    achs: 'Achievements', achN: '{a}/{b} unlocked', 'tier1': 'Bronze', 'tier2': 'Silver', 'tier3': 'Gold', 'tier4': 'Diamond', achLocked: 'Not unlocked yet', achNext: 'Next tier: {t} · {v}/{n}', achMax: 'Top tier reached!', achGoal: 'Goal', achNoneO: 'No achievements yet.',
    'ach.quests': 'Quest Master', 'achd.quests': 'Complete {n} quests', 'acht.quests': 'Completed {n} quests',
    'ach.trades': 'Merchant', 'achd.trades': 'Make {n} trade runs', 'acht.trades': 'Made {n} trade runs',
    'ach.profit': 'Golden Purse', 'achd.profit': 'Earn {n} gold from trade', 'acht.profit': 'Earned {n} gold from trade',
    'ach.builds': 'Master Builder', 'achd.builds': 'Complete {n} constructions', 'acht.builds': 'Completed {n} constructions',
    'ach.trained': 'Commander', 'achd.trained': 'Train {n} units', 'acht.trained': 'Trained {n} units',
    'ach.baseRaids': 'Raider', 'achd.baseRaids': 'Plunder {n} caravanserais', 'acht.baseRaids': 'Plundered {n} caravanserais', 'ach.pAtks': 'Raider Lord', 'achd.pAtks': 'Attack players {n} times', 'acht.pAtks': 'Attacked players {n} times',
    'ach.cvRaids': 'Caravan Hunter', 'achd.cvRaids': 'Attack {n} caravans', 'acht.cvRaids': 'Attacked {n} caravans',
    'ach.hijacks': 'Highwayman', 'achd.hijacks': 'Hijack {n} caravans', 'acht.hijacks': 'Hijacked {n} caravans',
    'ach.spies': 'Shadow', 'achd.spies': 'Send spies {n} times', 'acht.spies': 'Sent spies {n} times',
    'ach.conquests': 'Conqueror', 'achd.conquests': 'Conquer {n} caravanserais', 'acht.conquests': 'Conquered {n} caravanserais',
    'ach.looted': 'Plunderer', 'achd.looted': 'Loot {n} resources', 'acht.looted': 'Looted {n} resources',
    'ach.points': 'Rising Star', 'achd.points': 'Reach {n} points', 'acht.points': 'Reached {n} points',
    'ach.days': 'Loyal', 'achd.days': 'Play on {n} days', 'acht.days': 'Played on {n} days',
    noMsgs: 'No messages yet. Tap a player on the map or in the ranking and press "Send message".', msgSend: 'Send message', msgPh: 'Write a message…',
    block: 'Block', unblock: 'Unblock', blockedDone: 'Player blocked. They can no longer message you.', unblockedDone: 'Player unblocked.', youBlocked: 'You blocked this player. Unblock to message them.',
    report: 'Report', reportT: 'Report', reportWhy: 'Why are you reporting?', 'rep.insult': 'Swearing or insults', 'rep.harass': 'Harassment or threats', 'rep.spam': 'Spam or advertising', 'rep.profile': 'Offensive name or profile text', 'rep.cheat': 'Cheating or exploiting a bug', 'rep.other': 'Other',
    repNote: 'Add a short note if you like', repSend: 'Send report', repSent: 'Your report was sent to the admin. Thank you!', repPick: 'Pick a reason.',
    delChat: 'Delete chat', delChatDone: 'Chat deleted.', viewProfile: 'View profile',
    rulesT: 'Community rules', rulesIntro: 'Accept the rules before you send messages:', 'rule1': 'No swearing, insults or put-downs.', 'rule2': 'No harassment, threats or bullying.', 'rule3': 'No spam, advertising or scams.', 'rule4': 'Never ask for or share personal details (phone, address, passwords).', 'rule5': 'No cheating; report any bugs you find to the admin.',
    rulesBreak: 'Players who break the rules are muted or removed from the game. If someone bothers you, you can block and report them.', rulesOk: 'I accept',
    'err.muted': 'You are muted and cannot send messages right now. Ends: {t}', 'err.blocked': 'This player does not accept your messages.', 'err.slow': 'You are typing too fast, wait a moment.', 'err.empty': 'Write something.', 'err.pbad': 'That name is not allowed, pick another.',
    mutedTag: 'Muted', mutedYou: 'You are muted. Ends: {t}', mutePerm: 'indefinitely',
    ipT: 'Same internet connection', ipD: 'These players use the same internet connection, so they cannot attack, support or trade with each other. If they really are different people, like siblings at home, allow them to play together normally.', ipAllow: 'Allow', ipRevoke: 'Take back', ipOkOn: 'Allowed: they can play with each other', ipOkOff: 'They cannot play with each other', ipNone: 'No players share an internet connection right now.', ipDone: 'Allowed. They can now play with each other.', ipUndone: 'Permission taken back.', adminNew: '{n} new to read',
    adDelT: 'Account deletion request', adDelD: 'If someone writes to destek@kervansavaslari.com asking for their account to be deleted, check that the e-mail came from the player\'s Google account, type their name here and delete it. Their villages become bandit villages. Then also delete the person under Authentication → Users in the Firebase console. Do it within 30 days.', adDelBtn: 'Delete account', adDelSure: 'Sure? Press again', adDelArm: 'Press again within 10 seconds to delete {n}\'s account.', adDelDone: 'Account deleted.', adminReports: 'Reports', noCompl: 'No reports.', mute1: 'Mute 1 day', mute7: 'Mute 7 days', muteP: 'Mute indefinitely', unmute: 'Unmute', dismiss: 'Dismiss', mutedList: 'Muted players', mutedDone: 'Player muted.', unmutedDone: 'Player unmuted.', reportedTxt: 'Reported content', repBy: 'reported by {a}',
    guideOff: 'Turn off guide', guideOffDone: 'Guide turned off. You can turn it back on in Account → Settings.', guideSet: 'Quest guide', musicSet: 'Music', sfxSet: 'Tap sound', guideOn: 'On', guideOffL: 'Off', guideShow: 'Show me', guideTap: 'Tap here', guideWait: 'Wait for it to finish, then claim',
    ovGoods: 'goods', invDepot: 'Storehouse full: {n} goods wait in the Treasury and move in as room appears.',
    depotT: 'Treasury', depotEmpty: 'Empty', depotNone: 'No Treasury yet: what arrives while the storehouse is full is lost. Tap to build it.', depotCapS: 'fits', prodPaused: 'paused', depotTip: 'While the storehouse is full, what comes from caravans, loot, rewards and refunds is not thrown away: it goes into the Treasury building and flows into the storehouse by itself as room appears. The Treasury cannot be looted and holds more at higher levels. Production stops while the storehouse is full.',
    qEnds: 'Done at {t}', qWait: 'Waiting', qFinish: 'Finish', bInQ: 'Building → {n}', 'err.busy': 'This building is already under construction. Queue its next level when it is done; meanwhile you can queue other buildings.',
    wvAdd: 'Add attack', wvN: 'Wave {n}', wvMore: 'More waves ({n})', wvDel: 'Remove wave', wvCount: 'Waves', wvTag: 'wave {i}/{n}', wvSent: '{n} waves are on their way.', wvHint: 'Each tap adds a copy of the last wave; change the numbers wave by wave. The waves march together and hit the target one after another, milliseconds apart.', wvArr: '{n} waves, {ms} milliseconds between the first and the last.',
    ovTitle: 'Overview', ovSub: 'Resources, units and movements', ovUnits: 'Units at home', ovAway: 'Away', ovMoves: 'Movements', ovBuild: 'Construction', ovTrain: 'Training', ovHint: 'Tap the Main Hall in your village to open this window.', ovGo: 'Go to village', perH: '/h', newsT: 'Announcement', newsFrom: 'Admin', newsOk: 'Got it', newsAdmin: 'Send an announcement', newsAdminD: 'Your announcement pops up once for everyone who opens the game. It can be read again in the Account tab.', newsSend: 'Send to everyone', newsDel: 'Remove announcement', newsSent: 'Announcement sent. Players will see it when they open the game.', newsRemoved: 'Announcement removed.', newsLive: 'Live announcement: {t}', tradeGuideT: 'How caravan trading works', tradeGuide: "Hello caravaneers! Trading has been updated, here is how it works:\n\n1) BUY LOW, SELL HIGH\nEvery city sells some goods cheap and pays well for others. In the Market price table green means cheap, orange means dear.\n\n2) PROFIT COMES IN TWO TRIPS\n\u2022 Load gold, send the caravan to a city that sells a good cheap and buy it there (e.g. about 400 salt for 400 gold).\n\u2022 The caravan brings the goods home. \"Unspent gold coming home\" in the report is change, not profit.\n\u2022 Then take the goods to a city that pays well and sell them. That is where the profit comes (400 salt \u2248 1,500 gold).\nThe trade screen and reports show where a good sells best.\n\n3) YOU CAN BUY PROVISIONS AND MATERIALS\nPick Provisions or Materials under \"What to buy there?\". Materials are cheap in the northern woods, provisions on the steppe and the spice coast.\n\n4) CITY ORDERS\nThe Market tab lists goods that cities want. Deliver them for about 1.6\u00d7 the market value in gold plus provisions and materials. Orders last 24 hours.\n\n5) REPUTATION\nTrading with the same city raises your standing: Stranger \u2192 Known \u2192 Friend \u2192 Respected \u2192 Honoured. Each level gives +3% when selling, \u22123% when buying and +10% on order rewards.\n\n6) TIPS\n\u2022 Gold from trade is never lost, even with full storage.\n\u2022 Dangerous roads can have bandit ambushes; send spearmen or Janissaries along.\n\u2022 You can run as many caravans at once as your Market level. Upgrade the Market to send more.\n\nHappy trading!", resGroup: 'Resources', goodsGroup: 'Goods', resTip2: 'The caravan will bring home about {q} {r}; it is never lost, even if your storage is full.', resPrices: 'Resource price (gold each)', repT: 'Reputation', rep0: 'Stranger', rep1: 'Known', rep2: 'Friend', rep3: 'Respected', rep4: 'Honoured', repPerk: 'sell +{s}% · buy −{b}% · orders +{o}%', repNone: 'Trade here to earn better prices', repNext: 'Next: {n} · {v}/{m}', repMax: 'Highest reputation!', repUp: 'Your reputation in {c} rose: {n}!', ordersT: 'City orders', ordersD: 'Cities ask for certain goods. Deliver them and they pay far more than the market, plus provisions and materials.', ordT: '{c}: {q} {g}', ordHave: 'You have {n} in storage, ready to send', ordNeed: 'You have {n} · cheap in {c}', ordGo: 'Send', ordNone: 'No orders right now, a new one comes soon.', ordWill: 'Order will be delivered ({q} {g}), reward:', ordDone: 'Order delivered: {q} {g}', saleIncome: 'Income from sales', tradeWorth: 'The {q} {g} you bought are worth about {v} gold in {c}, which pays the most. Take them there and sell to make your profit.', tradeTip: 'The caravan will bring home {q} {g}. Profit comes when you sell them in a city that pays well: best is {c} ({p} each) → about {v} gold.', tradeHow: 'How to profit: 1) Use gold to buy goods where they are cheap. 2) The caravan brings them home. 3) Take them to a city that pays well and sell. Profit comes in step 3.', updT: 'A new update is out!', updD: 'Reload the page to get the new features.', updBtn: 'Reload', forN: 'for {n} units', basesH: 'Caravanserais', 'mn.loot': 'Raid ledger', laS: 'Raid bandit villages with a saved template in one tap', laHint: 'Save two troop templates. Tap A or B next to a bandit village and that template\'s troops leave your open village to raid it.', laTpl: 'Template {k}', laSave: 'Save templates', laSaved: 'Templates saved.', laNear: 'Bandit villages near {v}', laNone: 'No bandit villages nearby.', laFields: 'fields', laNever: 'Not raided yet', laLoot: 'won · {n} loot', laLost: 'lost', laMoving: 'on the way', laSent: 'Raid sent: {n}', laEmpty: 'This template is empty. Type the troops and save first.', laShort: 'Not enough troops in the village for this template.', 'err.laNotReady': 'This template is empty or the village lacks the troops.', laLock: 'The raid ledger is for Premium members. It lists bandit villages by distance, shows how your last raid went and sends a saved template in one tap.', allvT: 'All villages', allvS: 'All your villages in one table', allvVil: 'Village', allvTroops: 'Troops', allvBuild: 'Building', allvTrain: 'Training', allvHint: 'Tap a village name to switch to it. Red number: the storehouse is nearly full.', allvLock: 'The all-villages table is for Premium members. See every village\'s resources, storehouse, population, troops, building and training on one screen.', premOnly: 'Opens with Premium', premP3: '10% more production in all villages.', premP4: 'Raid ledger: raid bandit villages with a saved template in one tap.', premP5: 'All-villages table: every village on one screen.', premT: 'Premium membership', premOn: 'Premium · ends {t}', premNo: 'You are not a Premium member', builder: 'Builder', bBusy: 'Busy', bIdle: 'Idle', bNext: 'Done in', premPerks: 'With Premium', premP1: 'Build queue of 10 instead of 2: line up 10 buildings before you sleep.', premP2: 'The builder status is always at hand.', premBuy: 'Get Premium', premDays: '{n} days', premGet: 'Buy', premPick: 'Pick a plan', 'err.premPick': 'Pick a plan first.', premDone: 'Premium active! Build queue 10, production +10%, raid ledger and all-villages table unlocked.', premExt: 'If you already have Premium, the time is added.', bldrHint: 'Builder: {s} · queue {n}/{m}', fullIn: 'full in {t}', isFull: 'Storage full!', resTip: 'Tap a row and upgrade the building to raise production or capacity.', circT: 'Clan call', circD: 'Write to every clan member with one message.', circNew: 'Write a call', circL: 'Call', circTo: 'Goes to {n} members', circPh: 'Write your announcement to the clan…', circSend: 'Send to all members', circSent: 'Call sent to {n} members.', 'err.notLead': 'Only the clan leader can do this.', 'err.youBlocked': 'You blocked this player. Unblock to message them.', ovTap: 'Tap a unit to see its name.', bookT: 'Guidebook', bookSub: 'How to play and what everything does', bookChip: 'Guide', bookToc: 'Contents', bookRead: 'Read the guidebook', uInfo: 'Info', 'ui.fight': 'Combat', 'ui.move': 'Travel and load', 'ui.train': 'Training', 'ui.noAtt': 'Does not attack', 'ui.defI': 'Defence vs infantry', 'ui.defC': 'Defence vs cavalry', 'ui.defA': 'Defence vs archers', 'ui.spd': 'Speed', 'ui.spdV': '{s} per field', 'ui.spd10': '10 fields away', 'ui.spdT': 'With a caravan', 'ui.spdA': 'In an attack', 'ui.carryV': '{n} resources or goods', 'ui.noCarry': 'Carries no loot', 'ui.slow': 'An army or caravan moves at the speed of its slowest unit. Caravans travel 40% faster than the base pace, attacks 50% slower.', 'ui.cost': 'Cost (one unit)', 'ui.pop': 'Population', 'ui.time': 'Training time', 'ui.where': 'Trained in', 'ui.req': 'Requires', 'ui.noCls': 'Not a fighter', 'ui.pack': 'Carries goods and gold in caravans. It does not attack; if the caravan is attacked it adds a little defence.', 'ui.siege.ram': 'Breaks walls: each wall level needs level + 2 rams. Even in a lost attack it does half the work.', 'ui.siege.cat': 'Destroys the building you pick in the attack screen. If you win, the surviving catapults do the damage.', 'ui.spy': 'Spies do not fight. They learn the target\'s troops, resources and wall level.', 'ui.leader': 'Needed to capture caravans: each won attack lowers the caravan\'s prosperity.', 'ui.gov': 'Needed to capture villages: each won attack lowers the village\'s prosperity by 25-35 (only one Governor counts per attack).', 'ui.cls.i': 'Infantry: defenders meet it with their infantry defence.', 'ui.cls.c': 'Cavalry: defenders meet it with their cavalry defence. Spearmen are very strong against cavalry.', 'ui.cls.a': 'Archer: defenders meet it with their archer defence.', loyHint: 'At 0 prosperity a Governor attack takes the village. It refills by about 10 points an hour.', 'err.denied': 'The server refused this (Firebase rule).', 'err.noclan': 'You are not in a clan.', 'u.ram': 'Ram', 'u.cat': 'Catapult', 'ud.ram': 'Breaks walls. If you win it lowers the wall; even in defeat it does some damage before the battle.', 'ud.cat': 'Destroys buildings. If you win it lowers the building you chose.', catTgt: 'Catapult target', catHint: 'If you win, the surviving catapults lower this building. Higher levels need more catapults.', ramHint: 'Rams weaken the wall before the battle and break it if you win.', ramRes: 'Wall (rams)', catRes: '{b} (catapults)', noDamage: 'no damage', 'err.siegeCv': 'Rams and catapults cannot attack caravans.', invsT: 'Clan invitations', invBy: '{n} invited you', invT: 'Invite a player', invD: 'If the player accepts, they join even if your clan is closed. You can also invite from a player\'s card.', invPh: 'Player name', invSend: 'Invite', invSent: 'Sent invitations', invUndo: 'Withdraw', invBtn: 'Invite to clan', invDone: 'Clan invitation sent', invOk: '{n} was invited to the clan.', 'err.noPlayer': 'No player with that name.', 'err.inThisClan': 'This player is already in your clan.', mvCancel: 'Cancel', 'mv.cancelled': 'Cancelled, returning', mvCancelled: 'Cancelled. The troops will be back in {t}.', 'err.noCancel': 'Too late to cancel: the first 2 minutes have passed.', cancelHint: 'You can cancel it within 2 minutes from the camel or swords button on the village picture.', blindWhy: 'None of your troops returned. No information about the enemy strength could be gathered.', blindDef: 'Unknown: no troops came back, so the defenders could not be seen.'
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Kervan Savaşları — online layer: shared world, clans, chat, player market, cloud save, Turkey clock.
   Everything goes through the artifact's shared database (claude.use('db')). Without it the game stays single-player. */
(function (root) {
  'use strict';
  const D = root.KD, G = root.KG;
  const PROT = root.KON_PROT != null ? root.KON_PROT : 3 * 86400; // new-player protection: 3 days, like Tribal Wars beginner protection (seconds)
  const ONLINE = 180;              // seen within 3 min = online
  const K = {
    st: 'off',                     // off | wait | on | ro (cannot write) | none (no shared data here)
    uid: null, db: null, user: null, off: 0, synced: false,
    P: {}, C: {}, M: {}, Q: {}, I: {}, castles: {}, ccvs: {}, offers: {}, marches: [], hits: [], chat: [], mail: [], bans: {}, blocks: [], reports: [],
    loaded: {}, dirty: {}, onChange: null, err: null, PROT
  };
  const tsNow = () => (Date.now() + K.off) / 1000;
  K.now = tsNow;

  // ---------- Turkey time (UTC+3 all year)
  const TR_OFF = 3 * 3600;
  const pad = n => String(n).padStart(2, '0');
  K.clock = (ts, sec) => { const d = new Date((ts + TR_OFF) * 1000); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}${sec === false ? '' : ':' + pad(d.getUTCSeconds())}`; };
  const MON = { tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  K.dayKey = ts => { const d = new Date((ts + TR_OFF) * 1000); return d.getUTCFullYear() * 400 + d.getUTCMonth() * 32 + d.getUTCDate(); };
  K.date = (ts, lang) => { const d = new Date((ts + TR_OFF) * 1000); return `${d.getUTCDate()} ${(MON[lang] || MON.en)[d.getUTCMonth()]}`; };
  K.when = (ts, lang, today, yest) => {
    const k = K.dayKey(ts), n = K.dayKey(tsNow());
    const day = k === n ? today : k === K.dayKey(tsNow() - 86400) ? yest : K.date(ts, lang);
    return `${day} ${K.clock(ts, false)}`;
  };
  async function clockSync() {
    try {
      const t0 = Date.now();
      const r = await fetch(location.href.split('#')[0], { method: 'HEAD', cache: 'no-store' });
      const t1 = Date.now(), d = r.headers.get('date');
      const srv = d ? Date.parse(d) : NaN;
      if (isFinite(srv)) { const off = srv + 500 - (t0 + t1) / 2; if (Math.abs(off) > 1500) K.off = off; K.synced = true; }
    } catch (e) { /* device clock stays */ }
  }

  // ---------- helpers
  const emit = what => { K.dirty[what] = true; if (K.onChange) K.onChange(what); };
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const num = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  const str = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, '').slice(0, n);
  const cleanB = b => { const o = {}; for (const k of D.BORDER) o[k] = Math.max(0, Math.min(40, Math.floor(num(b && b[k], 0)))); return o; };
  const cleanU = u => { const o = {}; for (const k of D.UORDER) { const n = Math.floor(num(u && u[k], 0)); if (n > 0) o[k] = Math.min(1e6, n); } return o; };
  const cleanG = g => { const o = {}; for (const k of D.GORDER) { const n = Math.floor(num(g && g[k], 0)); if (n > 0) o[k] = Math.min(1e7, n); } return o; };
  const snapU = u => { const o = {}; for (const k in u) { const n = Math.floor(u[k] || 0); if (n > 0) o[k] = n; } return o; };
  const r2 = p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100];
  const flat = pts => { const o = []; for (const p of pts) { const q = r2(p); o.push(q[0], q[1]); } return o; };
  function handleErr(e) {
    const c = e && e.code;
    if (c === 'invalid_argument') { K.st = 'ro'; K.err = 'write'; emit('state'); }
    else if (c === 'revoked' || c === 'not_granted' || c === 'capability_disabled' || c === 'capability_removed') { K.st = 'none'; emit('state'); }
    else if (c === 'quota_exceeded') { K.err = 'quota'; emit('state'); }
  }
  const mapDocs = sn => { const o = {}; sn.docs.forEach(d => { if (d.exists) o[d.id] = d.data(); }); return o; };

  // ---------- land test (for spawn spots)
  function pip(p, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  K.isLand = p => {
    if (!((pip(p, D.LAND) && !pip(p, D.INSEA)) || D.ISLANDS.some(s => pip(p, s)))) return false;
    for (const [x, y, rx, ry] of D.LAKES) if (((p[0] - x) / (rx + 1.5)) ** 2 + ((p[1] - y) / (ry + 1.5)) ** 2 < 1) return false;
    return true;
  };
  // New players: a random direction, near enough to be neighbours (9-18 fields from the closest player),
  // preferring the outer edge of the settled area and spots with bandit caravanserais around (Tribal Wars style).
  K.SPAWN = { min: 9, max: 18 };
  K.findSpot = (S, prefer, rnd) => {
    rnd = rnd || Math.random;
    const taken = [];
    for (const uid in K.P) if (uid !== K.uid) for (const b of (K.P[uid].bases || [])) { const x = +b.x, y = +b.y; if (isFinite(x) && isFinite(y)) taken.push([x, y]); }
    const forts = D.AIB.map(a => [a[0], a[1]]);   // the fort spots are fixed (shared forts are not in the player's own state)
    const cities = D.CORDER.map(c => D.CITIES[c].p);
    const ok = p => K.spotOk(p);
    const near = p => forts.filter(q => G.dist(p, q) <= 15).length;
    if (!taken.length) {
      const c = D.PLAYER; let best = null;
      for (let i = 0; i < 300; i++) {
        const a = rnd() * Math.PI * 2, r = rnd() * 14, p = [Math.round(c[0] + Math.cos(a) * r), Math.round(c[1] + Math.sin(a) * r * 0.75)];
        if (!ok(p)) continue;
        const sc = Math.min(near(p), 4) * 3 + rnd() * 4;
        if (!best || sc > best.sc) best = { p, sc };
      }
      return best ? best.p : (prefer && ok(prefer) ? prefer : c.slice());
    }
    const cx = taken.reduce((a, q) => a + q[0], 0) / taken.length, cy = taken.reduce((a, q) => a + q[1], 0) / taken.length;
    for (const MIN of [K.SPAWN.min, 7, 5.5, 4]) {
      const MAX = Math.max(K.SPAWN.max, MIN + 8);
      let best = null;
      for (let i = 0; i < 900; i++) {
        const q = taken[Math.floor(rnd() * taken.length)], a = rnd() * Math.PI * 2, r = MIN + rnd() * (MAX - MIN);
        const p = [Math.round(q[0] + Math.cos(a) * r), Math.round(q[1] + Math.sin(a) * r)];
        if (!ok(p) || taken.some(t => G.crowd(p, t))) continue;
        let dmin = Infinity; for (const t of taken) dmin = Math.min(dmin, G.dist(p, t));
        if (dmin < MIN || dmin > MAX) continue;
        // fill in around the middle of the settled world (a compact group that grows evenly in every direction),
        // a few fields from everyone; a little weight for bandit forts nearby and some chance so it is not a grid
        const sc = -Math.hypot(p[0] - cx, p[1] - cy) + Math.min(near(p), 4) * 1.5 + rnd() * 4;
        if (!best || sc > best.sc) best = { p, sc };
      }
      if (best) return best.p;
    }
    for (let r = 5; r < 160; r += 1.5) {
      const a0 = rnd() * Math.PI * 2;
      for (let k = 0; k < 24; k++) {
        const a = a0 + k / 24 * Math.PI * 2, p = [Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.75)];
        if (ok(p) && !taken.some(t => G.crowd(p, t))) return p;
      }
    }
    return prefer || D.PLAYER.slice();
  };


  // ---------- where a village may stand: on land, away from bandit forts and cities, not on top of another village
  // the mountain ranges as the map draws them (the same smooth curve as maprender.js), and how far a village keeps from
  // their ridge: the peaks stand up to 1.3 fields off it and are tall, the village picture reaches about 3.6 fields to each side
  K.MTN_GAP = 7.5;
  let ridges = null;
  const ridgeLines = () => ridges || (ridges = D.MOUNTAINS.map(pts => {
    const n = pts.length, Q = i => pts[Math.max(0, Math.min(n - 1, i))], out = [];
    for (let i = 0; i < n - 1; i++) {
      const p0 = Q(i - 1), p1 = Q(i), p2 = Q(i + 1), p3 = Q(i + 2);
      for (let k = 0; k < 4; k++) {
        const t = k / 4, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(j => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[n - 1]);
    return out;
  }));
  const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0; return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); };
  K.mtnDist = p => { let d = 1e9; for (const rg of ridgeLines()) for (let k = 1; k < rg.length; k++) d = Math.min(d, segD(p, rg[k - 1], rg[k])); return d; };
  // a village on a mountain (or in the water) does not belong there
  K.badGround = p => !K.isLand(p) || K.mtnDist(p) < K.MTN_GAP;
  // the ground itself: on land with land around, off the mountains, inside the map edge, away from the fort spots and the cities
  K.spotOk = p => {
    const forts = D.AIB, cities = D.CORDER;   // the fort spots are fixed (shared forts are not in the player's own state)
    return p[0] > 6 && p[0] < D.W - 6 && p[1] > 6 && p[1] < D.H - 6 && K.isLand(p) && forts.every(a => G.dist(p, a) >= 7) && cities.every(c => G.dist(p, D.CITIES[c].p) >= 5) && K.isLand([p[0] + 2, p[1]]) && K.isLand([p[0] - 2, p[1]]) && K.isLand([p[0], p[1] + 2]) && K.isLand([p[0], p[1] - 2]) && K.mtnDist(p) >= K.MTN_GAP;
  };
  function spotEnv(S) {
    const taken = [];
    for (const uid in K.P) if (uid !== K.uid) for (const b of (K.P[uid].bases || [])) { const x = +b.x, y = +b.y; if (isFinite(x) && isFinite(y)) taken.push([x, y]); }
    // free: outside every other village's zone (G.ZONE), so no two villages stand inside each other on the map
    return { taken, ok: K.spotOk, free: p => taken.every(q => !G.crowd(p, q)) };
  }
  // the eight directions (north is up on the map)
  K.DIRS = { n: [0, -1], ne: [1, -1], e: [1, 0], se: [1, 1], s: [0, 1], sw: [-1, 1], w: [-1, 0], nw: [-1, -1] };
  // a free spot in one direction of the settled world, out at its edge where new players come in (Tribal Wars "start direction")
  K.spotDir = (S, dir, rnd) => {
    rnd = rnd || Math.random;
    const v = K.DIRS[dir]; if (!v) return K.findSpot(S, null, rnd);
    const { taken, ok, free } = spotEnv(S), pts = taken.length ? taken : [D.PLAYER];
    const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cy = pts.reduce((a, q) => a + q[1], 0) / pts.length;
    const R = taken.length ? Math.max(10, ...taken.map(q => G.dist(q, [cx, cy]))) : 10, ang = Math.atan2(v[1], v[0]);
    for (const spread of [0.39, 0.6, 0.9]) {
      let best = null;
      for (let i = 0; i < 1500; i++) {
        const a = ang + (rnd() * 2 - 1) * spread, r = Math.max(5, R * (0.55 + rnd() * 0.75));
        const p = [Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r)];
        if (!ok(p) || !free(p)) continue;
        const sc = Math.abs(r - R) + Math.abs(a - ang) * 4 + rnd() * 3;
        if (!best || sc < best.sc) best = { p, sc };
      }
      if (best) return best.p;
    }
    return K.findSpot(S, null, rnd);
  };
  // a free spot near a point (next to a friend, or by the clan)
  K.spotNear = (S, c, rmin, rmax, rnd) => {
    rnd = rnd || Math.random;
    const { ok, free } = spotEnv(S);
    for (let tries = 0; tries < 4; tries++, rmax += 5) {
      let best = null;
      for (let i = 0; i < 800; i++) {
        const a = rnd() * Math.PI * 2, r = rmin + rnd() * (rmax - rmin), p = [Math.round(c[0] + Math.cos(a) * r), Math.round(c[1] + Math.sin(a) * r)];
        if (!ok(p) || !free(p)) continue;
        const sc = G.dist(p, c) + rnd();
        if (!best || sc < best.sc) best = { p, sc };
      }
      if (best) return best.p;
    }
    return null;
  };
  // teleport (from the Heybe): only with one village, nothing of mine on the road and no attack coming
  K.teleport = async (S, mode, arg) => {
    const T = tsNow(); G.advance(S, T);
    const inv = G.inv(S), mine = G.myBases(S);
    if (!(inv.tele > 0)) return { ok: false, err: 'teleNone' };
    if (mine.length !== 1) return { ok: false, err: 'teleOne' };
    if (S.moves.length || mine[0].sup && mine[0].sup.some(g => !g.uid)) return { ok: false, err: 'teleMoves' };
    if ((K.marches || []).some(x => x.kind === 'atk' && num(x.t1, 0) > T)) return { ok: false, err: 'teleInc' };
    let p = null;
    if (mode === 'dir') { if (!K.DIRS[arg]) return { ok: false, err: 'bad' }; p = K.spotDir(S, arg); }
    else if (mode === 'near') {
      const P = K.P[arg]; if (!P || arg === K.uid || !Array.isArray(P.bases) || !P.bases.length) return { ok: false, err: 'noPlayer' };
      const pb = P.bases.slice().sort((a, b) => num(b.pts, 0) - num(a.pts, 0))[0]; p = K.spotNear(S, [num(pb.x, 0), num(pb.y, 0)], 7, 11);
    } else if (mode === 'clan') {
      const cid = K.myClan(); if (!cid) return { ok: false, err: 'noclan' };
      const pts = []; for (const u of K.members(cid)) if (u !== K.uid && K.P[u]) for (const b of K.P[u].bases || []) pts.push([num(b.x, 0), num(b.y, 0)]);
      if (!pts.length) return { ok: false, err: 'teleClan' };
      const c = [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
      p = K.spotNear(S, c, 7, 13);
    } else return { ok: false, err: 'bad' };
    if (!p) return { ok: false, err: 'teleSpot' };
    const b = mine[0], from = b.xy.slice();
    b.xy = p.slice(); inv.tele--;
    G.report(S, { type: 'tele', home: b.id, from, to: p.slice(), mode });
    await K.publish(S, true);
    return { ok: true, xy: p.slice() };
  };
  // start again (Tribal Wars "restart"): a brand-new village in the chosen direction; only the name, the settings
  // and the gems that were paid for stay
  K.restartState = (S, dir, T) => {
    const N = G.newGame(T, {});
    for (const k of ['pname', 'nameCh', 'np', 'chatSeen', 'clSeen', 'newsSeen', 'rulesOk', 'menuOrder', 'av', 'bio', 'mapF', 'mread', 'rread', 'rdel', 'fr']) if (S[k] !== undefined) N[k] = clone0(S[k]);
    const paid = Math.max(0, Math.min(Math.floor(S.gems || 0), Math.floor(S.gemsPaid || 0)));
    N.gems = G.START_GEMS + paid; N.gemsPaid = paid;
    const b = G.myBases(N)[0];
    if (b) {
      b.xy = (K.DIRS[dir] ? K.spotDir(N, dir) : K.findSpot(N, b.xy)).slice();
      b.id = 'p' + Math.floor(T).toString(36); N.cur = b.id;   // a new id, so nothing aimed at the old village lands on the new one
    }
    if (N.pname) N.prot = T + (G.W.prot0 || PROT);
    return N;
  };
  const clone0 = x => (x && typeof x === 'object' ? JSON.parse(JSON.stringify(x)) : x);
  // achievements bring sancaks: every tier reached gives one of that level; the last tier of "attacks on players"
  // gives the special Akıncı sancak. Earlier tiers count too, so nobody misses out.
  K.achRewards = S => {
    if (!root.KSOC || !S || !S.pname) return 0;
    const got = S.achGot || (S.achGot = {}), list = [];
    for (const a of root.KSOC.achState(S, G)) {
      const have = Math.floor(got[a.k] || 0);
      for (let t = have + 1; t <= a.tier; t++) {
        const key = a.k === 'pAtks' && t === 4 ? 'axraid.0' : G.scKey(G.SC[Math.floor(Math.random() * G.SC.length)], t);
        G.scAdd(S, key, 1); list.push({ k: a.k, t, sc: key });
      }
      if (a.tier > have) got[a.k] = a.tier;
    }
    if (list.length) G.report(S, { type: 'sc', why: 'ach', home: S.cur, list: list.slice(0, 40), sc: list[0].sc });
    return list.length;
  };

  // ---------- relations
  K.clanOf = uid => { const m = K.M[uid]; return m && m.cid && K.C[m.cid] ? m.cid : null; };
  K.myClan = () => K.clanOf(K.uid);
  K.rel = uid => uid === K.uid ? 'me' : (K.myClan() && K.clanOf(uid) === K.myClan() ? 'clan' : 'other');
  K.online = uid => { const p = K.P[uid]; return !!(p && num(p.seen, 0) > tsNow() - ONLINE); };
  K.prot = uid => { const p = K.P[uid]; return p ? Math.max(0, num(p.prot, 0) - tsNow()) : 0; };
  K.canHit = uid => {
    if (!uid) return null;
    if (uid === K.uid) return 'self';
    if (K.rel(uid) === 'clan') return 'clan';
    if (K.prot(uid) > 0) return 'prot';
    return null;
  };
  K.isBd = u => !!(K.P[u] && K.P[u].bd);
  K.players = () => Object.keys(K.P).filter(u => !K.isBd(u));   // real players only, without the bandit village holders
  K.onlineCount = () => K.players().filter(K.online).length;
  // clan diplomacy (like Tribal Wars): a clan's leader marks other clans as ally (a), non-aggression pact (n) or enemy (e)
  //   and can declare war (w): the other clan is told, and war shows on both sides' maps
  const DIPV = ['a', 'n', 'e', 'w'];
  K.dipOf = cid => { const c = K.C[cid], d = c && c.dip && typeof c.dip === 'object' ? c.dip : {}, o = {}; for (const k in d) if (k !== cid && K.C[k] && DIPV.includes(d[k])) o[k] = d[k]; return o; };
  K.dipRel = uid => {
    const me = K.myClan(), o = uid ? K.clanOf(uid) : null; if (!me || !o || o === me) return null;
    return K.dipOf(me)[o] || (K.dipOf(o)[me] === 'w' ? 'w' : null);
  };
  K.dipToUs = () => { const me = K.myClan(); if (!me) return []; return Object.keys(K.C).filter(c => c !== me && K.dipOf(c)[me]).map(c => ({ c, r: K.dipOf(c)[me] })); };
  K.tagOf = uid => { const c = K.clanOf(uid); return c ? str(K.C[c].tag, 6) : ''; };
  K.nameOf = uid => (K.P[uid] ? str(K.P[uid].n, 20) : '?');
  K.members = cid => Object.keys(K.M).filter(u => K.M[u].cid === cid && K.P[u]);
  K.clanPts = cid => K.members(cid).reduce((a, u) => a + num(K.P[u].pts, 0), 0);

  // ---------- start
  let unChat = null, chatCid = null;
  K.init = async function () {
    if (!(root.claude && typeof root.claude.use === 'function')) { K.st = 'none'; emit('state'); return false; }
    K.st = 'wait'; emit('state');
    clockSync();
    let db = null, user = null;
    try { [db, user] = await Promise.all([root.claude.use('db'), root.claude.use('user')]); } catch (e) { db = null; }
    if (!db || !user) { K.st = 'none'; emit('state'); return false; }
    let uid = null; try { uid = await user.id(); } catch (e) { uid = null; }
    if (!uid) { K.st = 'none'; emit('state'); return false; }
    K.db = db; K.user = user; K.uid = uid;
    try { if (typeof user.can === 'function' && (await user.can('data.write')) === false) { K.st = 'ro'; K.err = 'write'; } } catch (e) { /* unknown: try writing */ }
    subscribe();
    if (K.st === 'wait') K.st = 'on';
    emit('state');
    return true;
  };
  function sub(q, fn, key) {
    q.onSnapshot(sn => { fn(sn); if (!sn.metadata.fromCache) K.loaded[key] = true; emit(key); }, e => { handleErr(e); K.loaded[key] = true; emit(key); });
  }
  function subscribe() {
    const db = K.db;
    sub(db.collection('players'), sn => { K.P = mapDocs(sn); }, 'players');
    sub(db.collection('clans'), sn => { K.C = mapDocs(sn); chatSub(); applyPerks(); }, 'clans');
    sub(db.collection('members'), sn => { K.M = mapDocs(sn); chatSub(); applyPerks(); }, 'members');
    sub(db.collection('clanreq'), sn => { K.Q = mapDocs(sn); }, 'reqs');
    sub(db.collection('claninv'), sn => { K.I = mapDocs(sn); }, 'invs');
    sub(db.collection('castle'), sn => { K.castles = mapDocs(sn); applyPerks(); }, 'castle');
    sub(db.collection('ccv'), sn => { K.ccvs = mapDocs(sn); }, 'ccv');
    sub(db.collection('offers'), sn => { K.offers = mapDocs(sn); }, 'offers');
    sub(db.collection('marches').where('to', '==', K.uid), sn => { K.marches = sn.docs.filter(d => d.exists).map(d => Object.assign({ id: d.id }, d.data())); }, 'marches');
    sub(db.collection('hits').where('to', '==', K.uid), sn => { K.hits = sn.docs.filter(d => d.exists).map(d => Object.assign({}, d.data(), { id: d.id })); }, 'hits');
    sub(db.collection('mail/' + K.uid + '/m').orderBy('t', 'desc').limit(300), sn => { K.mail = sn.docs.filter(d => d.exists).map(d => Object.assign({ id: d.id }, d.data())).reverse(); }, 'mail');
    sub(db.collection('bans'), sn => { K.bans = mapDocs(sn); }, 'bans');
    db.doc('blocks/' + K.uid).onSnapshot(sn => { const d = sn.exists ? sn.data() : null; K.blocks = d && Array.isArray(d.u) ? d.u.map(String) : []; K.loaded.blocks = true; emit('blocks'); }, e => { handleErr(e); K.loaded.blocks = true; });
  }
  function chatSub() {
    const cid = K.myClan();
    if (cid === chatCid) return;
    if (unChat) { unChat(); unChat = null; }
    chatCid = cid; K.chat = []; emit('chat');
    if (!cid) return;
    unChat = K.db.collection('clanchat/' + cid + '/m').orderBy('t', 'desc').limit(60).onSnapshot(sn => {
      K.chat = sn.docs.filter(d => d.exists).map(d => Object.assign({ id: d.id }, d.data())).reverse();
      emit('chat');
    }, e => handleErr(e));
  }
  K.ready = () => K.st === 'on' && K.loaded.players && K.loaded.members;
  K.canWrite = () => K.st === 'on';

  // ---------- cloud save (private to each player)
  K.loadCloud = async () => {
    if (!K.db || !K.uid) return null;
    try {
      const sn = await K.db.doc('data/users/' + K.uid + '/save').get();
      if (sn.exists) { const d = sn.data(); return d && typeof d.s === 'string' ? JSON.parse(d.s) : null; }
    } catch (e) { handleErr(e); }
    return null;
  };
  let lastCloud = '', cloudBusy = false;
  K.saveCloud = async S => {
    if (K.st !== 'on' || cloudBusy || !S) return;
    const s = JSON.stringify(S);
    if (s === lastCloud || s.length > 240000) return;
    cloudBusy = true;
    try { await K.db.doc('data/users/' + K.uid + '/save').set({ s, upd: Date.now() }); lastCloud = s; } catch (e) { handleErr(e); }
    cloudBusy = false;
  };

  // ---------- my public record
  function cvPub(m) {
    const base = { id: m.id, spd: m.spd, u: snapU(m.units), c: cleanG(m.cargo), city: m.tgt.id, home: m.home, d: m.dng != null ? m.dng : G.segsDng(m.segs) };
    if (m.sl) base.sl = m.sl.slice();
    if (m.recalled) base.rc = Math.floor(m.recalled);
    if (m.phase === 'out') {
      const back = m.path.slice().reverse().slice(1);
      return Object.assign(base, { pts: flat(m.path.concat(back)), t0: m.legT0, t1: m.legT0 + 2 * m.L * m.spd + G.slowLost(m.sl) });
    }
    return Object.assign(base, { pts: flat(m.pts), t0: m.legT0, t1: m.t2, back: true });
  }
  // numbers for the separate rankings: trader, plunderer, caravan hunter, spy, conqueror
  function rankStats(S) {
    const st = S.stats || {}, n = k => Math.max(0, Math.floor(num(st[k], 0)));
    return { pr: n('profit'), tr: n('trades'), lo: n('looted'), cv: n('cvRaids') + n('hijacks'), sp: n('spies'), cq: n('conquests'), oa: n('oda'), od: n('odd'), os: n('ods') };
  }
  function buildPub(S) {
    return {
      v: 1, n: S.pname, pts: G.points(S), rt: S.t, seen: tsNow(), prot: S.prot || 0, ah: (S.ah || []).slice(-40),
      news: S.news && S.news.id ? { id: num(S.news.id, 0), t: num(S.news.t, 0), title: str(S.news.title, 80), text: String(S.news.text || '').replace(/[\u0000-\u0009\u000b-\u001f]/g, '').slice(0, 2400) } : null,
      bd: S.bandit ? 1 : undefined,   // a bandit village holder (the villages a player left behind when starting again)
      av: str(S.av || '', 20), bio: root.KSOC ? root.KSOC.clean(str(S.bio || '', 160)) : str(S.bio || '', 160), ach: root.KSOC ? root.KSOC.achPub(S, G) : {}, days: S.days || 1,
      bases: G.myBases(S).map(b => ({ id: b.id, n: str(b.name, 24), x: r2(b.xy)[0], y: r2(b.xy)[1], b: Object.assign({}, b.b), u: snapU(G.defUnits(b)), a: snapU(G.awayUnits(S, b.id)), r: b.res.map(Math.floor), loy: Math.round(b.loy * 100) / 100, pts: G.basePts(b), fl: b.fort ? Math.floor(b.fort) : undefined, sc: b.sc ? { k: str(b.sc.k, 12), l: Math.floor(num(b.sc.l, 0)) } : null })),
      cvs: S.moves.filter(m => m.kind === 'trade' && m.phase !== 'done').map(cvPub),
      rs: rankStats(S),
      ev: (S.wev || []).filter(e => tsNow() - num(e.t, 0) < 86400).slice(-10).map(e => ({ t: num(e.t, 0), k: e.k === 'capt' ? 'capt' : 'raid', x: num(e.x, 0), y: num(e.y, 0), vic: str(e.vic, 30), pl: !!e.pl, city: D.CITIES[e.city] ? e.city : null }))
    };
  }
  K.buildPub = buildPub;
  // the parts of the copies of other players worth keeping when a state is saved or sent without them
  K.keepOf = S => {
    const b = {}, c = {};
    for (const x of S.bases) if (x.owner === 'pl' && x.intel) b[x.id] = x.intel;
    for (const x of S.cvs) if (x.remote) c[x.id] = { loy: x.loy, rev: x.rev, sl: x.sl || null, t0: x.t0, t1: x.t1 };
    return Object.keys(b).length || Object.keys(c).length ? { b, c } : null;
  };
  const sigOf = d => JSON.stringify([d.n, d.pts, d.prot, d.ah, d.news ? d.news.id : 0, d.av, d.bio, d.ach, d.days, d.bases.map(b => [b.id, b.n, b.x, b.y, b.b, b.u, b.a, b.sc]), d.cvs.map(c => [c.id, c.t0, c.t1, c.u, c.c, c.rc]), d.rs, d.ev.length, d.ev.length ? d.ev[d.ev.length - 1].t : 0]);
  let lastSig = '', lastPub = 0, pubBusy = false;
  K.publish = async (S, force) => {
    if (K.st !== 'on' || !S || !S.pname || pubBusy) return;
    if (!K.net) K.achRewards(S);
    const d = buildPub(S), sig = sigOf(d), T = Date.now();
    if (!force) {
      if (sig === lastSig && T - lastPub < 150000) return;
      if (T - lastPub < 5000) return;
    }
    pubBusy = true;
    try { await K.db.doc('players/' + K.uid).set(d); lastSig = sig; lastPub = T; } catch (e) { handleErr(e); }
    pubBusy = false;
  };

  // ---------- outbox: engine side effects that must reach other players
  let flushing = false;
  K.flush = async S => {
    if (K.st !== 'on' || flushing || !S || !S.outbox || !S.outbox.length) return;
    flushing = true;
    try {
      while (S.outbox.length) {
        const x = S.outbox[0];
        if (x.type === 'hit') {
          if (!x.hid) x.hid = rid();
          const fb = G.base(S, x.from);
          const body = Object.assign({}, x, { id: x.hid, fromU: K.uid, fromN: x.fromN || S.pname || '?', fromB: fb ? str(fb.name, 24) : '' });
          delete body.type; delete body.hid; delete body.from;
          await K.db.doc('hits/' + x.hid).set(body);
          if (x.k === 'cvslow' && x.to !== K.uid) {
            S.pend = S.pend || {};
            (S.pend[x.to] = S.pend[x.to] || []).push({ id: x.hid, k: 'cvslow', mid: x.mid, at: x.at, f: x.f, t: tsNow() });
          }
          if ((x.k === 'base' || x.k === 'cv') && x.to !== K.uid) {
            S.pend = S.pend || {};
            (S.pend[x.to] = S.pend[x.to] || []).push({ id: x.hid, k: x.k, bid: x.bid, mid: x.mid, defLoss: x.defLoss || {}, lootRes: x.lootRes || null, lootG: x.lootG || null, loyDrop: x.loyDrop || 0, captured: !!x.captured, conq: !!x.conq, wallDrop: x.wallDrop || 0, catK: x.catK || null, catDrop: x.catDrop || 0, t: tsNow() });
          }
        } else if (x.type === 'march') {
          const fb = G.base(S, x.from);
          await K.db.doc('marches/' + K.uid + '~' + x.mid).set({ to: x.to, fromU: K.uid, fromN: S.pname || '?', fromB: fb ? str(fb.name, 24) : '', fx: fb ? fb.xy[0] : 0, fy: fb ? fb.xy[1] : 0, kind: x.kind, action: x.action, tb: x.tb, tc: x.tc, t0: x.t0, t1: x.t1 });
        } else if (x.type === 'unmarch') {
          await K.db.doc('marches/' + K.uid + '~' + x.mid).delete();
        } else if (x.type === 'ccvhit') {
          const d = K.ccvs[x.id];
          if (d) {
            const xs = K.ccvState(d, tsNow()), units = Object.assign({}, xs.units), cargo = Object.assign({}, xs.cargo);
            for (const u in x.defLoss || {}) units[u] = Math.max(0, (units[u] || 0) - Math.floor(num(x.defLoss[u], 0)));
            for (const g in x.lootG || {}) cargo[g] = Math.max(0, (cargo[g] || 0) - Math.floor(num(x.lootG[g], 0)));
            const myC = K.myClan(), hit = { uid: K.uid, n: str(S.pname || '?', 20), cid: myC || null, tag: myC && K.C[myC] ? str(K.C[myC].tag, 6) : '', win: !!x.win, lootG: cleanG(x.lootG), pot: !!x.pot, t: tsNow() };
            const hits = (Array.isArray(d.hits) ? d.hits : []).slice(-80).concat([hit]);
            await K.db.doc('ccv/' + x.id).update({ units: cleanU(units), cargo: cleanG(cargo), hits, st: 'road', spd: xs.spd, t1: xs.t1 });
          }
        }
        S.outbox.shift();
      }
    } catch (e) {
      handleErr(e);
      if (e && (e.code === 'denied' || e.code === 'invalid_argument' || e.code === 'not_found')) S.outbox.shift();
    }
    flushing = false;
  };

  // ---------- apply what other players did to me (in time order)
  const done = new Set();
  K.process = S => {
    if (!K.hits.length) return 0;
    const T = tsNow(); let n = 0;
    const due = K.hits.filter(h => !done.has(h.id) && num(h.at, 0) <= T + 0.5).sort((a, b) => a.at - b.at);
    for (const h of due) {
      done.add(h.id);
      if (h.at > S.t) G.advance(S, Math.min(h.at, T));
      if (G.applyHit(S, h)) n++;
      K.db.doc('hits/' + h.id).delete().catch(handleErr);
    }
    return n;
  };
  K.deliveries = () => K.hits.filter(h => h.k === 'pay' && !done.has(h.id)).sort((a, b) => a.at - b.at);

  // ---------- bring other players into my world
  K.sync = S => {
    if (!K.uid || !S) return;
    const T = S.t, me = K.uid, mine = G.myBases(S), mineIds = new Set(mine.map(b => b.id));
    const oldB = {}; for (const b of S.bases) if (b.owner === 'pl') oldB[b.id] = b;
    const oldC = {}; for (const c of S.cvs) if (c.remote) oldC[c.id] = c;
    // what this player learned about others (spy reports, spooked or revealed caravans), kept while the copies were away
    if (S.plKeep) { for (const id in S.plKeep.b || {}) if (!oldB[id]) oldB[id] = { intel: S.plKeep.b[id] }; for (const id in S.plKeep.c || {}) if (!oldC[id]) oldC[id] = S.plKeep.c[id]; delete S.plKeep; }
    S.bases = S.bases.filter(b => b.owner !== 'pl');
    S.cvs = S.cvs.filter(c => !c.remote);
    const occupied = [];
    S.pend = S.pend || {};
    for (const uid in K.P) {
      if (uid === me) continue;
      const p = K.P[uid];
      if (!p || !Array.isArray(p.bases)) continue;
      const ack = new Set(Array.isArray(p.ah) ? p.ah : []);
      const pend = (S.pend[uid] || []).filter(x => !ack.has(x.id) && T - x.t < 2 * 86400);
      if (pend.length) S.pend[uid] = pend; else delete S.pend[uid];
      const dt = Math.max(0, T - num(p.rt, T)), pname = str(p.n, 20);
      for (const pb of p.bases.slice(0, 50)) {
        const id = 'r~' + uid + '~' + str(pb.id, 40), xy = [num(pb.x, NaN), num(pb.y, NaN)];
        if (!isFinite(xy[0]) || !isFinite(xy[1]) || mineIds.has(id)) continue;
        if (mine.some(b => G.dist(b.xy, xy) < 1)) continue;
        const b = G.mkBase(id, 'pl', xy, str(pb.n, 24), cleanB(pb.b), [0, 0, 0], cleanU(pb.u));
        b.uid = uid; b.bid = str(pb.id, 40); b.pname = pname; if (p.bd) b.bd = true; if (p.bd && num(pb.fl, 0) > 0) { b.fort = Math.min(20, Math.floor(num(pb.fl, 0))); b.lvl = b.fort; } if (pb.sc && G.scOk(G.scKey(str(pb.sc.k, 12), num(pb.sc.l, 0)))) b.sc = { k: str(pb.sc.k, 12), l: num(pb.sc.l, 0) }; b.lastBase = !p.bd && p.bases.length <= 1 && !G.W.lastVil; b.pts = num(pb.pts, 0); b.ppts = num(p.pts, 0); b.away = cleanU(pb.a);
        const prod = G.prod(b), cap = G.cap(b), r = Array.isArray(pb.r) ? pb.r : [];
        b.res = [0, 1, 2].map(i => Math.min(cap, Math.max(0, num(r[i], 0)) + prod[i] * dt));
        b.loy = Math.min(100, Math.max(0, num(pb.loy, 100)) + dt / 360);
        if (oldB[id] && oldB[id].intel) b.intel = oldB[id].intel;
        for (const x of pend) if (x.k === 'base' && x.bid === b.bid) {
          for (const u in x.defLoss) b.units[u] = Math.max(0, (b.units[u] || 0) - x.defLoss[u]);
          if (x.lootRes) for (let i = 0; i < 3; i++) b.res[i] = Math.max(0, b.res[i] - (x.lootRes[i] || 0));
          b.loy = Math.max(0, b.loy - (x.loyDrop || 0));
          if (x.wallDrop > 0) b.b.wall = Math.max(0, b.b.wall - x.wallDrop);
          if (x.catK && D.B[x.catK] && x.catDrop > 0) b.b[x.catK] = Math.max(0, b.b[x.catK] - x.catDrop);
        }
        S.bases.push(b); occupied.push(xy);
      }
      for (const c of (Array.isArray(p.cvs) ? p.cvs : []).slice(0, 30)) {
        const id = 'r~' + uid + '~' + c.id, t0 = num(c.t0, 0), spd = num(c.spd, 0);
        const t1 = num(c.t1, 0);
        const csl = Array.isArray(c.sl) && c.sl.length === 3 ? c.sl.map(q => num(q, 0)) : null;
        const pubSl = csl && csl[1] > csl[0] && csl[2] > 1 && csl[2] <= 4 ? csl : null;
        if (!(spd > 0) || !Array.isArray(c.pts) || c.pts.length < 2) continue;
        let pts;
        if (Array.isArray(c.pts[0])) pts = c.pts.map(q => [num(q[0], 0), num(q[1], 0)]);
        else { pts = []; for (let i = 0; i + 1 < c.pts.length; i += 2) pts.push([num(c.pts[i], 0), num(c.pts[i + 1], 0)]); }
        if (pts.length < 2) continue;
        let L = 0; for (let i = 1; i < pts.length; i++) L += G.dist(pts[i - 1], pts[i]);
        const units = cleanU(c.u), cargo = cleanG(c.c);
        let gone = false;
        for (const x of pend) if (x.k === 'cv' && x.mid === c.id) {
          if (x.captured) gone = true;
          for (const u in x.defLoss) units[u] = Math.max(0, (units[u] || 0) - x.defLoss[u]);
          if (x.lootG) for (const g in x.lootG) cargo[g] = Math.max(0, (cargo[g] || 0) - x.lootG[g]);
        }
        if (gone) continue;
        const city = D.CITIES[c.city] ? c.city : null, o = oldC[id];
        const size = num(c.z, 0) || Object.keys(units).reduce((a, u) => a + D.U[u].pts * units[u], 0);
        let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
        const dng = Math.max(0, Math.min(3, Math.floor(num(c.d, 1))));
        const cv = { id, remote: true, uid, mid: c.id, a: c.back ? city : null, b: c.back ? null : city, back: !!c.back, homeN: '', pts, L, spd, t0, t1, units, cargo, spies: Math.floor(units.spy || 0), dng, loy: o ? o.loy : 100, rev: o ? o.rev : 0, jx: ((h % 100) / 100 - 0.5) * 8, jy: (((h >> 8) % 100) / 100 - 0.5) * 8, tier: Math.max(1, Math.min(5, Math.ceil(size / 40))), name: pname };
        cv.rc = Math.max(0, Math.floor(num(c.rc, 0)));
        if (pubSl) cv.sl = pubSl;
        else {
          // my spy spooked it but the owner has not confirmed yet: keep it slow on my map
          const ps = pend.find(x => x.k === 'cvslow' && x.mid === c.id);
          if (ps) G.slowCv(cv, num(ps.at, T), num(ps.f, G.SPY_SLOW));
          else if (o && o.sl && o.t0 === t0) G.slowCv(cv, o.sl[0], o.sl[2]);
        }
        if (!(cv.t1 > T)) continue;
        if ((o && o.rev >= o.t1 - 1) || G.dng(dng).open) cv.rev = Math.max(cv.rev, cv.t1);
        S.cvs.push(cv);
      }
    }
    if (occupied.length) S.bases = S.bases.filter(b => b.owner !== 'ai' || !occupied.some(xy => G.dist(xy, b.xy) < 1.5));
    // clan caravans on the road are on everyone's map
    for (const id in K.ccvs) {
      const d = K.ccvs[id], x = K.ccvState(d, T);
      if (x.st !== 'road' || !(x.t1 > T)) continue;
      const pts = ccvPts(d); if (pts.length < 2) continue;
      const cl = K.C[d.cid], tag = str(d.tag, 6);
      S.cvs.push({ id: 'cc~' + id, remote: true, ccv: id, ccvCid: d.cid, ccvTag: tag, uid: null, a: null, b: D.CITIES[d.to] ? d.to : null, back: false, homeN: '', pts, L: num(d.L, 0), spd: x.spd, t0: num(d.tg, 0), t1: x.t1, units: x.units, cargo: x.cargo, spies: 0, dng: Math.max(0, Math.min(3, Math.floor(num(d.d, 1)))), loy: 100, rev: 1e12, jx: 0, jy: 0, tier: 5, name: (cl ? str(cl.n, 24) : str(d.cn, 24)) + ' [' + tag + ']' });
    }
  };

  // ---------- joining the world
  K.nameOk = name => /^[\p{L}\p{N} _.\-]{3,16}$/u.test(name);
  K.nameTaken = name => K.players().some(u => u !== K.uid && str(K.P[u].n, 20).toLowerCase() === name.toLowerCase());
  K.join = async (S, name) => {
    name = name.trim();
    if (!K.nameOk(name)) return { ok: false, err: 'pname' };
    if (root.KSOC && root.KSOC.bad(name)) return { ok: false, err: 'pbad' };
    if (K.nameTaken(name)) return { ok: false, err: 'ptaken' };
    if (K.st !== 'on') return { ok: false, err: 'offline' };
    const first = !K.P[K.uid];
    // a player name can be changed at most twice after joining
    if (!first && S.pname && S.pname !== name) { if ((S.nameCh || 0) >= 2) return { ok: false, err: 'pnameMax' }; S.nameCh = (S.nameCh || 0) + 1; }
    S.pname = name;
    if (first) {
      const mine = G.myBases(S);
      if (mine.length === 1) {
        const b = mine[0], xy = K.findSpot(S, b.xy);
        if (xy !== b.xy) {
          b.xy = xy.slice();
          for (const m of S.moves) if (m.home === b.id) { /* moves keep their path; they return to the new spot */ }
        }
      }
      if (!S.prot) S.prot = tsNow() + (G.W.prot0 || PROT);
    }
    await K.publish(S, true);
    return { ok: true, moved: first };
  };

  // ---------- private messages, blocks, reports, mutes
  // mail/<owner>/m/<id>: every message is written twice, into the receiver's box and into the sender's own box.
  const nowMs = () => Date.now() + K.off;
  K.PERM = 4102444800000; // muted "for good" (year 2100)
  K.mutedUntil = uid => { const b = K.bans[uid]; const u = b ? num(b.until, 0) : 0; return u > nowMs() ? u : 0; };
  const sentBy = {};
  K.sendDM = async (S, to, txt, rp) => {
    const sentAt = sentBy[K.uid] || (sentBy[K.uid] = []);
    if (K.st !== 'on' || !S || !S.pname) return { ok: false, err: 'offline' };
    txt = str(txt, 400).trim();
    if (!txt && !rp) return { ok: false, err: 'empty' };
    if (K.mutedUntil(K.uid)) return { ok: false, err: 'muted' };
    if (K.blocks.includes(to)) return { ok: false, err: 'youBlocked' };
    const T = Date.now();
    while (sentAt.length && T - sentAt[0] > 30000) sentAt.shift();
    if (sentAt.length >= 6 || (sentAt.length && T - sentAt[sentAt.length - 1] < 1200)) return { ok: false, err: 'slow' };
    if (root.KSOC) txt = root.KSOC.clean(txt);
    const id = rid(), m = { from: K.uid, to: String(to), fn: str(S.pname, 20), txt, t: tsNow() };
    // a report passed on to the player rides along (the same fields as one shared in clan chat)
    if (rp && typeof rp === 'object') { try { const js = JSON.stringify(rp); if (js.length < 6000) m.rp = JSON.parse(js); } catch (e) { /* not shareable */ } }
    try { await K.db.doc('mail/' + to + '/m/' + id).set(m); } catch (e) { handleErr(e); return { ok: false, err: e && e.code === 'denied' ? (K.mutedUntil(K.uid) ? 'muted' : 'blocked') : 'net' }; }
    sentAt.push(T);
    try { await K.db.doc('mail/' + K.uid + '/m/' + id).set(m); } catch (e) { handleErr(e); }
    if (!K.mail.some(x => x.id === id)) { K.mail.push(Object.assign({ id }, m)); emit('mail'); }
    return { ok: true };
  };
  // clan circular: the leader writes once, every member gets it in their own mailbox
  const circBy = {};
  K.sendCircular = async (S, txt) => {
    if (K.st !== 'on' || !S || !S.pname) return { ok: false, err: 'offline' };
    const cid = K.myClan();
    if (!cid || !K.can('c')) return { ok: false, err: 'notLead' };
    txt = str(txt, 400).trim();
    if (!txt) return { ok: false, err: 'empty' };
    if (K.mutedUntil(K.uid)) return { ok: false, err: 'muted' };
    if (Date.now() - (circBy[K.uid] || 0) < 60000) return { ok: false, err: 'slow' };
    if (root.KSOC) txt = root.KSOC.clean(txt);
    const id = rid(), base = { from: K.uid, fn: str(S.pname, 20), txt, t: tsNow(), c: str(K.C[cid].tag, 6) };
    let n = 0;
    for (const u of K.members(cid)) {
      if (u === K.uid) continue;
      try { await K.db.doc('mail/' + u + '/m/' + id).set(Object.assign({ to: u }, base)); n++; } catch (e) { handleErr(e); }
    }
    const mine = Object.assign({ to: 'clan:' + cid }, base);
    try { await K.db.doc('mail/' + K.uid + '/m/' + id).set(mine); } catch (e) { handleErr(e); }
    circBy[K.uid] = Date.now();
    if (!K.mail.some(x => x.id === id)) { K.mail.push(Object.assign({ id }, mine)); emit('mail'); }
    return { ok: true, n };
  };
  K.other = m => (m.from === K.uid ? m.to : m.from);
  K.convs = S => {
    const by = {}, read = (S && S.mread) || {};
    for (const m of K.mail) {
      const u = K.other(m); if (!u || K.blocks.includes(u)) continue;
      const c = by[u] || (by[u] = { u, last: null, unread: 0, n: 0, name: '' });
      c.n++; c.last = m; if (m.from !== K.uid) { c.name = str(m.fn, 20); if (num(m.t, 0) > (read[u] || 0)) c.unread++; }
    }
    return Object.values(by).sort((a, b) => num(b.last.t, 0) - num(a.last.t, 0));
  };
  K.unreadDM = S => K.convs(S).filter(c => c.unread).length;
  K.thread = u => K.mail.filter(m => K.other(m) === u);
  // delete one message from my own mailbox (the other side keeps their copy)
  K.delMsg = async id => {
    if (!id || !K.mail.some(m => m.id === id)) return { ok: false };
    try { await K.db.doc('mail/' + K.uid + '/m/' + id).delete(); } catch (e) { handleErr(e); return { ok: false }; }
    K.mail = K.mail.filter(m => m.id !== id);
    return { ok: true };
  };
  K.delChat = async u => {
    const mine = K.thread(u);
    for (const m of mine) { try { await K.db.doc('mail/' + K.uid + '/m/' + m.id).delete(); } catch (e) { handleErr(e); } }
    K.mail = K.mail.filter(m => K.other(m) !== u); emit('mail');
    return { ok: true };
  };
  K.setBlocked = async (uid, on) => {
    const s = new Set(K.blocks); if (on) s.add(String(uid)); else s.delete(String(uid));
    const u = [...s].slice(-300);
    try { await K.db.doc('blocks/' + K.uid).set({ u }); K.blocks = u; emit('blocks'); return { ok: true }; } catch (e) { handleErr(e); return { ok: false, err: 'net' }; }
  };
  K.report = async (S, target, reason, note, txt) => {
    if (K.st !== 'on') return { ok: false, err: 'offline' };
    const id = rid();
    try {
      await K.db.doc('reports/' + id).set({ from: K.uid, fn: str(S && S.pname, 20), target: String(target), tn: K.nameOf(target), reason: str(reason, 20), note: str(note, 300), txt: str(txt, 1500), t: tsNow() });
      return { ok: true };
    } catch (e) { handleErr(e); return { ok: false, err: 'net' }; }
  };
  let unRep = null;
  K.watchReports = () => {
    if (unRep || !K.db) return;
    unRep = K.db.collection('reports').orderBy('t', 'desc').limit(100).onSnapshot(sn => { K.reports = sn.docs.filter(d => d.exists).map(d => Object.assign({ id: d.id }, d.data())); emit('reports'); }, e => handleErr(e));
  };
  K.mute = async (uid, secs) => {
    try { await K.db.doc('bans/' + uid).set({ until: secs ? Math.round(nowMs() + secs * 1000) : K.PERM, n: K.nameOf(uid), by: K.uid, t: tsNow() }); return { ok: true }; } catch (e) { handleErr(e); return { ok: false, err: 'net' }; }
  };
  K.unmute = async uid => { try { await K.db.doc('bans/' + uid).delete(); return { ok: true }; } catch (e) { handleErr(e); return { ok: false, err: 'net' }; } };
  K.delReport = async id => { try { await K.db.doc('reports/' + id).delete(); K.reports = K.reports.filter(r => r.id !== id); emit('reports'); return { ok: true }; } catch (e) { handleErr(e); return { ok: false, err: 'net' }; } };

  // ---------- clans
  const clanErr = e => { handleErr(e); return { ok: false, err: e && e.code === 'denied' ? 'denied' : 'net' }; };
  K.tagOk = tag => /^[\p{L}\p{N}]{2,5}$/u.test(tag);
  K.createClan = async (name, tag) => {
    name = name.trim(); tag = tag.trim().toUpperCase();
    if (name.length < 3 || name.length > 24) return { ok: false, err: 'cname' };
    if (!K.tagOk(tag)) return { ok: false, err: 'ctag' };
    if (Object.values(K.C).some(c => str(c.tag, 6).toUpperCase() === tag)) return { ok: false, err: 'ctaken' };
    if (K.myClan()) return { ok: false, err: 'inclan' };
    const cid = rid();
    try {
      await K.db.doc('clans/' + cid).set({ n: name, tag, d: '', lead: K.uid, open: true, t: tsNow() });
      await K.db.doc('members/' + K.uid).set({ cid, t: tsNow() });
      if (K.Q[K.uid]) await K.db.doc('clanreq/' + K.uid).delete();
    } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.joinClan = async cid => {
    const c = K.C[cid]; if (!c) return { ok: false, err: 'gone' };
    if (K.myClan()) return { ok: false, err: 'inclan' };
    try {
      if (c.open) { await K.db.doc('members/' + K.uid).set({ cid, t: tsNow() }); if (K.Q[K.uid]) await K.db.doc('clanreq/' + K.uid).delete(); return { ok: true, joined: true }; }
      await K.db.doc('clanreq/' + K.uid).set({ cid, t: tsNow(), n: str(K.nameOf(K.uid), 20) });
    } catch (e) { return clanErr(e); }
    return { ok: true, joined: false };
  };
  K.cancelReq = async () => { try { await K.db.doc('clanreq/' + K.uid).delete(); } catch (e) { return clanErr(e); } return { ok: true }; };
  // clan rights: the founder (lead) has every right; the founder and leaders hand out rights and titles to members:
  // L leader (every right), d diplomacy, i taking in members (invites, applications), k removing members, c circulars,
  // f forum moderator, g hidden forum sections, p clan profile, e castle and clan convoys
  K.RIGHTS = ['L', 'd', 'i', 'k', 'c', 'f', 'g', 'p', 'e'];
  K.rightsOf = (u, cid) => { cid = cid || K.clanOf(u); const C = cid && K.C[cid]; if (!C) return ''; if (C.lead === u) return 'L'; const g = C.rg && C.rg[u]; return g && typeof g.r === 'string' ? g.r.split('').filter(x => K.RIGHTS.includes(x)).join('') : ''; };
  K.titleOf = (u, cid) => { cid = cid || K.clanOf(u); const C = cid && K.C[cid]; const g = C && C.rg && C.rg[u]; return g && g.t ? str(g.t, 24) : ''; };
  K.can = (f, u) => { u = u || K.uid; const cid = K.clanOf(u); if (!cid) return false; const r = K.rightsOf(u, cid); return r.includes('L') || r.includes(f); };
  const isLead = () => { const c = K.myClan(); return !!(c && (K.C[c].lead === K.uid || K.rightsOf(K.uid, c).includes('L'))); };
  const isFounder = () => { const c = K.myClan(); return !!(c && K.C[c].lead === K.uid); };
  K.isLead = isLead; K.isFounder = isFounder;
  const dropRights = async (cid, u) => { const C = K.C[cid]; if (C && C.rg && C.rg[u]) { const rg = Object.assign({}, C.rg); delete rg[u]; await K.db.doc('clans/' + cid).update({ rg }); } };
  K.setRights = async (u, r, title) => {
    const cid = K.myClan(); if (!cid || !isLead()) return { ok: false, err: 'notLead' };
    const C = K.C[cid]; if (K.clanOf(u) !== cid || u === C.lead) return { ok: false, err: 'gone' };
    const was = K.rightsOf(u, cid);
    let want = String(r || '').split('').filter((x, i, a) => K.RIGHTS.includes(x) && a.indexOf(x) === i);
    if (!isFounder()) {
      // a leader cannot make or unmake leaders: only the founder can
      if (was.includes('L')) return { ok: false, err: 'notFounder' };
      want = want.filter(x => x !== 'L');
    }
    let tt = str(title || '', 24).trim(); if (tt && root.KSOC) tt = root.KSOC.clean(tt);
    const rg = Object.assign({}, C.rg || {});
    if (want.length || tt) rg[u] = { r: want.join(''), t: tt }; else delete rg[u];
    if (Object.keys(rg).length > 120) return { ok: false, err: 'bad' };
    try { await K.db.doc('clans/' + cid).update({ rg }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.accept = async u => {
    const cid = K.myClan(); if (!K.can('i') || !K.Q[u] || K.Q[u].cid !== cid) return { ok: false };
    try { if (!K.clanOf(u)) await K.db.doc('members/' + u).set({ cid, t: tsNow() }); await K.db.doc('clanreq/' + u).delete(); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  // invitations: the leader invites a player; the player accepts and joins even a closed clan
  K.invited = u => { const cid = K.myClan(); return !!(cid && K.I[u + '_' + cid]); };
  K.sentInvites = () => { const cid = K.myClan(); return Object.values(K.I).filter(v => v && v.cid === cid && K.P[v.u] && K.clanOf(v.u) !== cid); };
  K.myInvites = () => Object.values(K.I).filter(v => v && v.u === K.uid && K.C[v.cid]);
  K.invite = async u => {
    const cid = K.myClan(); if (!K.can('i')) return { ok: false, err: 'notLead' };
    if (!K.P[u] || u === K.uid) return { ok: false, err: 'gone' };
    if (K.clanOf(u) === cid) return { ok: false, err: 'inThisClan' };
    try { await K.db.doc('claninv/' + u + '_' + cid).set({ u, cid, by: K.uid, t: tsNow() }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.cancelInvite = async u => { const cid = K.myClan(); if (!K.can('i')) return { ok: false }; try { await K.db.doc('claninv/' + u + '_' + cid).delete(); } catch (e) { return clanErr(e); } return { ok: true }; };
  K.acceptInvite = async cid => {
    if (!K.C[cid] || !K.I[K.uid + '_' + cid]) return { ok: false, err: 'gone' };
    if (K.myClan()) return { ok: false, err: 'inclan' };
    try {
      await K.db.doc('members/' + K.uid).set({ cid, t: tsNow() });
      await K.db.doc('claninv/' + K.uid + '_' + cid).delete();
      if (K.Q[K.uid]) await K.db.doc('clanreq/' + K.uid).delete();
    } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.declineInvite = async cid => { try { await K.db.doc('claninv/' + K.uid + '_' + cid).delete(); } catch (e) { return clanErr(e); } return { ok: true }; };
  K.reject = async u => { if (!K.can('i')) return { ok: false }; try { await K.db.doc('clanreq/' + u).delete(); } catch (e) { return clanErr(e); } return { ok: true }; };
  K.kick = async u => {
    const cid = K.myClan(); if (!K.can('k') || u === K.uid || K.clanOf(u) !== cid) return { ok: false };
    // nobody removes the founder; only the founder removes a leader
    if (K.C[cid].lead === u || (K.rightsOf(u, cid).includes('L') && !isFounder())) return { ok: false, err: 'notFounder' };
    try { await dropRights(cid, u); await K.db.doc('members/' + u).delete(); } catch (e) { return clanErr(e); } return { ok: true };
  };
  K.leave = async () => {
    const cid = K.myClan(); if (!cid) return { ok: false };
    const others = K.members(cid).filter(u => u !== K.uid).sort((a, b) => num(K.P[b].pts, 0) - num(K.P[a].pts, 0));
    try {
      if (K.C[cid].lead === K.uid) {
        // the founder leaves: a leader takes over first, else the member with most points
        const next = others.find(u => K.rightsOf(u, cid).includes('L')) || others[0];
        if (next) { const rg = Object.assign({}, K.C[cid].rg || {}); delete rg[next]; delete rg[K.uid]; await K.db.doc('clans/' + cid).update({ lead: next, rg }); }
        else await K.db.doc('clans/' + cid).delete();
      } else await dropRights(cid, K.uid);
      await K.db.doc('members/' + K.uid).delete();
    } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.setClan = async f => {
    const cid = K.myClan(); if (!K.can('p')) return { ok: false };
    const o = {}; if (f.d != null) o.d = str(f.d, 300); if (f.open != null) o.open = !!f.open;
    try { await K.db.doc('clans/' + cid).update(o); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.setDip = async (cid, r) => {
    const me = K.myClan(); if (!K.can('d') || !K.C[cid] || cid === me) return { ok: false };
    const d = Object.assign({}, K.dipOf(me)); if (DIPV.includes(r)) d[cid] = r; else delete d[cid];
    if (Object.keys(d).length > 60) return { ok: false, err: 'dipMax' };
    try { await K.db.doc('clans/' + me).update({ dip: d }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  // ---------- world news: caravans robbed in the last day, from everyone's published record
  K.news = () => {
    const out = [], T = tsNow();
    for (const u in K.P) for (const e of Array.isArray(K.P[u].ev) ? K.P[u].ev : []) {
      const t = num(e.t, 0); if (!(T - t < 86400)) continue;
      out.push({ t, k: e.k === 'capt' ? 'capt' : 'raid', x: num(e.x, 0), y: num(e.y, 0), vic: str(e.vic, 30), pl: !!e.pl, city: D.CITIES[e.city] ? e.city : null, by: K.nameOf(u), uid: u });
    }
    return out.sort((a, b) => b.t - a.t).slice(0, 40);
  };
  // ---------- world victory (like Tribal Wars): a clan holding 70% of all player villages for 14 days wins the world
  K.WIN_SHARE = 0.7; K.WIN_DAYS = 14; K.WIN_MIN = 20;
  K.world = () => {
    let total = 0; const by = {};
    // the shared bandit forts are nobody's villages: they do not count
    for (const u in K.P) { const n = (K.P[u].bases || []).length; if (!n || (K.P[u].bd && K.P[u].bases.some(b => b.fl))) continue; total += n; const c = K.clanOf(u); if (c) by[c] = (by[c] || 0) + n; }
    const rows = Object.keys(by).map(c => ({ c, v: by[c], share: total ? by[c] / total : 0, dom: num(K.C[c].dom, 0), won: num(K.C[c].won, 0) })).sort((a, b) => b.v - a.v);
    const winner = rows.find(r => r.won > 0) || null;
    return { total, rows, winner, ready: total >= K.WIN_MIN };
  };
  // the leader's game keeps the clan's clock: when it took 70%, and when the 14 days were up
  let domBusy = false;
  K.keepDom = async () => {
    const cid = K.myClan(); if (!cid || !isFounder() || domBusy || K.st !== 'on') return;
    const w = K.world(), r = w.rows.find(x => x.c === cid), C = K.C[cid], T = tsNow(), o = {};
    const hold = !!(r && w.ready && r.share >= K.WIN_SHARE);
    if (C.won) return;
    if (hold && !C.dom) o.dom = T;
    else if (!hold && C.dom) o.dom = 0;
    else if (hold && C.dom && T - C.dom >= K.WIN_DAYS * 86400 && !w.winner) o.won = T;
    if (!Object.keys(o).length) return;
    domBusy = true;
    try { await K.db.doc('clans/' + cid).update(o); } catch (e) { handleErr(e); }
    domBusy = false;
  };
  // war: mark the clan and tell every one of its members (a report in their game)
  K.declareWar = async (S, cid) => {
    const me = K.myClan(); if (!K.can('d') || !K.C[cid] || cid === me) return { ok: false, err: 'notLead' };
    const r = await K.setDip(cid, 'w'); if (!r.ok) return r;
    const T = tsNow();
    for (const u of K.members(cid)) (S.outbox = S.outbox || []).push({ type: 'hit', to: u, at: T, k: 'war', cn: str(K.C[me].n, 24), tag: str(K.C[me].tag, 6) });
    K.flush(S);
    return { ok: true };
  };
  K.say = async (text, rp) => {
    const cid = K.myClan(); text = str(text, 200).trim();
    if (!text) return { ok: false };
    if (!cid) return { ok: false, err: 'noclan' };
    if (K.st !== 'on') return { ok: false, err: 'offline' };
    if (K.mutedUntil(K.uid)) return { ok: false, err: 'muted' };
    if (root.KSOC) text = root.KSOC.clean(text);
    const col = K.db.collection('clanchat/' + cid + '/m');
    const doc = { uid: K.uid, m: text, t: tsNow() };
    if (rp && typeof rp === 'object') { try { const js = JSON.stringify(rp); if (js.length < 6000) doc.rp = JSON.parse(js); } catch (e) { /* not shareable */ } }
    try { await col.doc(rid()).set(doc); } catch (e) { return clanErr(e); }
    if (K.chat.length >= 55) {
      col.orderBy('t', 'desc').limit(300).get().then(sn => sn.docs.slice(50).forEach(d => col.doc(d.id).delete().catch(() => {}))).catch(() => {});
    }
    return { ok: true };
  };

  // ---------- clan forum: sections (k 's') and threads (k 't') live in cforum/{cid}/x and go to every member allowed to see them;
  // the posts of a thread (cforum/{cid}/p) are read when the thread is opened. 'gen' is the General section every clan has.
  // Hidden sections are for members with the hidden-forum right (and moderators and leaders)
  K.forum = [];
  const FX = cid => 'cforum/' + cid + '/x', FP = cid => 'cforum/' + cid + '/p';
  const fxGet = async (cid, id) => { if (!id || id === 'gen') return null; const d = await K.db.doc(FX(cid) + '/' + id).get(); return d.exists ? d.data() : null; };
  K.forumSee = (sec, u) => !sec || !sec.h || K.can('g', u) || K.can('f', u);
  const fText = (x, n) => { x = String(x == null ? '' : x).replace(/\r/g, '').replace(/[\u0000-\u0009\u000b-\u001f]/g, '').slice(0, n).trim(); return root.KSOC ? root.KSOC.clean(x) : x; };
  const fGate = () => { const cid = K.myClan(); if (!cid) return { err: 'noclan' }; if (K.st !== 'on') return { err: 'offline' }; if (K.mutedUntil(K.uid)) return { err: 'muted' }; return { cid }; };
  async function fThread(cid, th) { const d = await K.db.doc(FX(cid) + '/' + th).get(); const v = d.exists ? d.data() : null; return v && v.k === 't' ? v : null; }
  async function fDropThread(cid, th) {
    const ps = await K.db.collection(FP(cid)).where('th', '==', th).get();
    for (const d of ps.docs) await K.db.doc(FP(cid) + '/' + d.id).delete();
    await K.db.doc(FX(cid) + '/' + th).delete();
  }
  K.forumSec = async (id, name, hidden) => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    if (!K.can('f')) return { ok: false, err: 'notLead' };
    name = fText(name, 40); if (!name) return { ok: false, err: 'empty' };
    if (id) {
      const d = await fxGet(cid, id); if (!d || d.k !== 's') return { ok: false, err: 'gone' };
      await K.db.doc(FX(cid) + '/' + id).update({ n: name, h: hidden ? 1 : 0 });
      return { ok: true, id };
    }
    const n = (await K.db.collection(FX(cid)).where('k', '==', 's').get()).size;
    if (n >= 12) return { ok: false, err: 'fMax' };
    const nid = rid(); await K.db.doc(FX(cid) + '/' + nid).set({ k: 's', n: name, h: hidden ? 1 : 0, t: tsNow() });
    return { ok: true, id: nid };
  };
  K.forumSecDel = async id => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    if (!K.can('f')) return { ok: false, err: 'notLead' };
    const d = await fxGet(cid, id); if (!d || d.k !== 's') return { ok: false, err: 'gone' };
    const ts = await K.db.collection(FX(cid)).where('s', '==', id).get();
    for (const x of ts.docs) await fDropThread(cid, x.id);
    await K.db.doc(FX(cid) + '/' + id).delete();
    return { ok: true };
  };
  K.forumNew = async (S, sid, title, text) => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    sid = sid && sid !== 'gen' ? String(sid) : 'gen';
    const sec = await fxGet(cid, sid); if (sid !== 'gen' && (!sec || sec.k !== 's')) return { ok: false, err: 'gone' };
    if (!K.forumSee(sec)) return { ok: false, err: 'notLead' };
    title = fText(title, 80); text = fText(text, 3000);
    if (!title || !text) return { ok: false, err: 'empty' };
    const all = (await K.db.collection(FX(cid)).where('k', '==', 't').get()).docs.map(d => Object.assign({ id: d.id }, d.data()));
    if (all.length >= 300) { const old = all.filter(x => !x.pin).sort((a, b) => num(a.lt, 0) - num(b.lt, 0))[0]; if (old) await fDropThread(cid, old.id); }
    const th = rid(), T = tsNow(), nm = str(S && S.pname ? S.pname : '?', 20);
    await K.db.doc(FX(cid) + '/' + th).set({ k: 't', s: sid, n: title, u: K.uid, un: nm, t: T, lt: T, lu: nm, lw: K.uid, pc: 1, pin: 0, lk: 0 });
    await K.db.doc(FP(cid) + '/' + rid()).set({ th, u: K.uid, un: nm, x: text, t: T });
    return { ok: true, id: th };
  };
  K.forumPost = async (S, th, text, rp) => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    const t0 = await fThread(cid, th); if (!t0) return { ok: false, err: 'gone' };
    if (!K.forumSee(await fxGet(cid, t0.s))) return { ok: false, err: 'notLead' };
    if (t0.lk && !K.can('f')) return { ok: false, err: 'fLocked' };
    text = fText(text, 3000); if (!text && !rp) return { ok: false, err: 'empty' };
    const T = tsNow(), nm = str(S && S.pname ? S.pname : '?', 20), doc = { th, u: K.uid, un: nm, x: text, t: T };
    if (rp && typeof rp === 'object') { try { const js = JSON.stringify(rp); if (js.length < 6000) doc.rp = JSON.parse(js); } catch (e) { /* not shareable */ } }
    await K.db.doc(FP(cid) + '/' + rid()).set(doc);
    const ps = (await K.db.collection(FP(cid)).where('th', '==', th).get()).docs.map(d => ({ id: d.id, t: num(d.data().t, 0) })).sort((a, b) => a.t - b.t);
    for (const x of ps.slice(0, Math.max(0, ps.length - 500))) await K.db.doc(FP(cid) + '/' + x.id).delete();
    await K.db.doc(FX(cid) + '/' + th).update({ lt: T, lu: nm, lw: K.uid, pc: Math.min(ps.length, 500) });
    return { ok: true };
  };
  K.forumEdit = async (pid, text) => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    const d = await K.db.doc(FP(cid) + '/' + pid).get(); const p = d.exists ? d.data() : null; if (!p) return { ok: false, err: 'gone' };
    if (p.u !== K.uid && !K.can('f')) return { ok: false, err: 'notLead' };
    text = fText(text, 3000); if (!text) return { ok: false, err: 'empty' };
    await K.db.doc(FP(cid) + '/' + pid).update({ x: text, e: tsNow() });
    const t0 = await fThread(cid, p.th); if (t0) await K.db.doc(FX(cid) + '/' + p.th).update({ ed: tsNow() });   // tells the readers to look again
    return { ok: true };
  };
  K.forumDel = async pid => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    const d = await K.db.doc(FP(cid) + '/' + pid).get(); const p = d.exists ? d.data() : null; if (!p) return { ok: false, err: 'gone' };
    if (p.u !== K.uid && !K.can('f')) return { ok: false, err: 'notLead' };
    await K.db.doc(FP(cid) + '/' + pid).delete();
    const left = (await K.db.collection(FP(cid)).where('th', '==', p.th).get()).size;
    if (!left) await K.db.doc(FX(cid) + '/' + p.th).delete(); else if (await fThread(cid, p.th)) await K.db.doc(FX(cid) + '/' + p.th).update({ pc: left, ed: tsNow() });
    return { ok: true, gone: !left };
  };
  // moderators: pin, lock, rename, move or delete a thread
  K.forumMod = async (th, o) => {
    const g = fGate(); if (g.err) return { ok: false, err: g.err }; const cid = g.cid;
    if (!K.can('f')) return { ok: false, err: 'notLead' };
    const t0 = await fThread(cid, th); if (!t0) return { ok: false, err: 'gone' };
    o = o && typeof o === 'object' ? o : {};
    if (o.del) { await fDropThread(cid, th); return { ok: true, gone: true }; }
    const up = {};
    if (o.pin != null) up.pin = o.pin ? 1 : 0;
    if (o.lk != null) up.lk = o.lk ? 1 : 0;
    if (o.n != null) { const n = fText(o.n, 80); if (n) up.n = n; }
    if (o.s != null) { const sid = String(o.s); if (sid === 'gen' || ((await fxGet(cid, sid)) || {}).k === 's') up.s = sid; }
    if (Object.keys(up).length) await K.db.doc(FX(cid) + '/' + th).update(up);
    return { ok: true };
  };
  K.forumRead = async th => {
    const cid = K.myClan(); if (!cid) return { ok: false, err: 'noclan' };
    const t0 = await fThread(cid, th); if (!t0) return { ok: false, err: 'gone' };
    if (!K.forumSee(await fxGet(cid, t0.s))) return { ok: false, err: 'notLead' };
    const ps = (await K.db.collection(FP(cid)).where('th', '==', th).get()).docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => num(a.t, 0) - num(b.t, 0)).slice(-300);
    return { ok: true, posts: ps.map(p => ({ id: p.id, u: str(p.u, 120), un: str(p.un, 20), x: String(p.x || ''), t: num(p.t, 0), e: p.e ? num(p.e, 0) : 0, rp: p.rp || null })) };
  };

  // ---------- clan castle: shared upgrades paid with goods brought in by clan caravans
  K.PERKS = ['prod', 'build', 'train', 'cvspd', 'loot', 'conq'];
  K.PERK_G = { prod: ['salt', 'oil'], build: ['glass', 'amber'], train: ['fur', 'carpet'], cvspd: ['silk', 'spice'], loot: ['fur', 'salt'], conq: ['amber', 'silk'] };
  K.CASTLE_MAX = 20;
  K.castleCost = L => { const c = Math.round(300 * Math.pow(1.28, L - 2)); return { silk: c, fur: c, carpet: c, amber: c }; };
  K.perkCost = (k, P) => { const c = Math.round(200 * Math.pow(1.25, P - 1)), o = {}; for (const g of K.PERK_G[k]) o[g] = c; return o; };
  K.ccvCap = lvl => ({ cargo: 2000 + 1000 * lvl, pop: 100 + 60 * lvl });
  K.CCV_DUR = [1800, 3600, 7200];
  K.myCastle = () => { const c = K.myClan(); return c ? K.castles[c] || null : null; };
  K.perkLvl = (cs, k) => (cs ? Math.min(Math.max(0, Math.floor(num(cs.perk && cs.perk[k], 0))), Math.floor(num(cs.lvl, 0))) : 0);
  function applyPerks() { const cs = K.myCastle(); for (const k of K.PERKS) G.PERK[k] = K.perkLvl(cs, k) * 0.01; }
  K.applyPerks = applyPerks;
  const gEnough = (store, cost) => Object.keys(cost).every(g => num(store && store[g], 0) >= cost[g]);
  const gMinus = (store, cost) => { const o = cleanG(store || {}); for (const g in cost) o[g] = Math.max(0, num(o[g], 0) - cost[g]); return cleanG(o); };
  const gAdd = (a, b) => { const o = Object.assign({}, a); for (const k in b) o[k] = (o[k] || 0) + b[k]; return o; };
  K.castleFound = async () => {
    const cid = K.myClan(); if (!K.can('e')) return { ok: false, err: 'notLead' };
    if (K.castles[cid]) return { ok: true };
    try { await K.db.doc('castle/' + cid).set({ lvl: 1, perk: {}, store: {}, t: tsNow() }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.castleUp = async () => {
    const cid = K.myClan(), cs = K.castles[cid]; if (!K.can('e') || !cs) return { ok: false, err: 'notLead' };
    const L = Math.floor(num(cs.lvl, 1)) + 1; if (L > K.CASTLE_MAX) return { ok: false, err: 'max' };
    const cost = K.castleCost(L); if (!gEnough(cs.store, cost)) return { ok: false, err: 'castleGoods' };
    try { await K.db.doc('castle/' + cid).update({ lvl: L, store: gMinus(cs.store, cost) }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.perkUp = async k => {
    const cid = K.myClan(), cs = K.castles[cid]; if (!K.can('e') || !cs || !K.PERK_G[k]) return { ok: false, err: 'notLead' };
    const P = Math.floor(num(cs.perk && cs.perk[k], 0)) + 1; if (P > Math.floor(num(cs.lvl, 1))) return { ok: false, err: 'perkCap' };
    const cost = K.perkCost(k, P); if (!gEnough(cs.store, cost)) return { ok: false, err: 'castleGoods' };
    try { await K.db.doc('castle/' + cid).update({ ['perk.' + k]: P, store: gMinus(cs.store, cost) }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };

  // ---------- clan caravans
  const ccvPts = d => { const a = Array.isArray(d.pts) ? d.pts : [], p = []; for (let i = 0; i + 1 < a.length; i += 2) p.push([num(a[i], 0), num(a[i + 1], 0)]); return p; };
  K.ccvList = () => Object.keys(K.ccvs).map(id => Object.assign({ id }, K.ccvs[id]));
  K.ccvActive = cid => K.ccvList().filter(d => d.cid === cid && (d.st === 'gather' || d.st === 'road')).sort((a, b) => num(b.t0, 0) - num(a.t0, 0))[0] || null;
  // the caravan's state worked out from its document and the clock, the same on every phone
  // a clan caravan is a big, heavy column: it never crosses a field faster than this (minutes), so horsemen (15) can chase it down
  K.CCV_SLOW = 18 * D.MARCH_F; K.CCV_FLOOR = 16 * D.MARCH_F;   // the castle's caravan-speed bonus can bring 18 down, but never below 16
  K.ccvState = (d, T) => {
    let units = {}, cargo = {};
    if (d.units) { units = cleanU(d.units); cargo = cleanG(d.cargo); }
    else for (const u in d.contrib || {}) { const c = d.contrib[u] || {}; units = gAdd(units, cleanU(c.u)); cargo = gAdd(cargo, cleanG(c.g)); }
    const tg = num(d.tg, 0), L = num(d.L, 0), cs = K.castles[d.cid];
    const animals = (units.mule || 0) + (units.camel || 0);
    const spd = num(d.spd, 0) || Math.max(Math.max(G.speed(units) * G.TRADE_SPD, K.CCV_SLOW) * (1 - K.perkLvl(cs, 'cvspd') * 0.01), K.CCV_FLOOR);
    const t1 = num(d.t1, 0) || tg + L * spd;
    let st = d.st;
    if (st === 'gather' && T >= tg) st = animals > 0 ? 'road' : 'cancel';
    if (st === 'road' && T >= t1) st = 'arrived';
    return { st, units, cargo, spd, t1, tg };
  };
  // clan convoy: any member opens it toward a city, members add animals, guards and goods while it gathers,
  // it travels as one big caravan, and at the city each member sells their own share at their own prices
  K.CONVOY_POP = 2000;
  K.convoyStart = async (S, dur, city) => {
    if (!G.W.trade) return { ok: false, err: 'noTrade' };   // no caravan trade in Kervan Dünyası 2
    const cid = K.myClan(); if (!cid) return { ok: false, err: 'noclan' };
    if (K.ccvActive(cid)) return { ok: false, err: 'ccvBusy' };
    const b = G.base(S, S.cur); if (!b || b.owner !== 'me') return { ok: false, err: 'gone' };
    if (!D.CITIES[city]) return { ok: false, err: 'gone' };
    if (!K.CCV_DUR.includes(dur)) dur = K.CCV_DUR[1];
    const p = G.pathToCity(b, city); if (!p || !p.pts || p.pts.length < 2) return { ok: false, err: 'gone' };
    const flat = []; for (const q of p.pts) flat.push(Math.round(q[0] * 100) / 100, Math.round(q[1] * 100) / 100);
    const T = tsNow(), id = rid();
    try { await K.db.doc('ccv/' + id).set({ cid, tag: str(K.C[cid].tag, 6), cn: str(K.C[cid].n, 24), lead: K.uid, ln: str(S.pname || '?', 20), mode: 'sell', st: 'gather', t0: T, tg: T + dur, to: city, d: G.segsDng(p.segs), pts: flat, L: Math.round(p.L * 100) / 100, contrib: {}, hits: [] }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.ccvStart = async (S, dur) => {
    if (!G.W.trade) return { ok: false, err: 'noTrade' };   // no caravan trade in Kervan Dünyası 2
    const cid = K.myClan(), cs = K.castles[cid]; if (!K.can('e')) return { ok: false, err: 'notLead' };
    if (!cs) return { ok: false, err: 'noCastle' };
    if (K.ccvActive(cid)) return { ok: false, err: 'ccvBusy' };
    const b = G.base(S, S.cur); if (!b || b.owner !== 'me') return { ok: false, err: 'gone' };
    if (!K.CCV_DUR.includes(dur)) dur = K.CCV_DUR[1];
    // the road to the castle treasury: the nearest city at least 18 fields away
    const all = D.CORDER.map(c => ({ c, p: G.pathToCity(b, c) })).filter(o => o.p && o.p.pts && o.p.pts.length > 1);
    const far = all.filter(o => o.p.L >= 18).sort((x, y) => x.p.L - y.p.L), o = far[0] || all.sort((x, y) => y.p.L - x.p.L)[0];
    if (!o) return { ok: false, err: 'gone' };
    const flat = []; for (const q of o.p.pts) flat.push(Math.round(q[0] * 100) / 100, Math.round(q[1] * 100) / 100);
    const T = tsNow(), id = rid();
    try { await K.db.doc('ccv/' + id).set({ cid, tag: str(K.C[cid].tag, 6), cn: str(K.C[cid].n, 24), lead: K.uid, st: 'gather', t0: T, tg: T + dur, to: o.c, pts: flat, L: Math.round(o.p.L * 100) / 100, contrib: {}, hits: [] }); } catch (e) { return clanErr(e); }
    return { ok: true };
  };
  K.ccvJoin = async (S, units, goods) => {
    if (!G.W.trade) return { ok: false, err: 'noTrade' };   // no caravan trade in Kervan Dünyası 2
    const cid = K.myClan(), d = K.ccvActive(cid), T = tsNow();
    if (!d || d.st !== 'gather' || T >= num(d.tg, 0)) return { ok: false, err: 'ccvClosed' };
    const cs = K.castles[cid], cap = d.mode === 'sell' ? { cargo: 1e9, pop: K.CONVOY_POP } : K.ccvCap(Math.floor(num(cs && cs.lvl, 1))), x = K.ccvState(d, T);
    const U2 = gAdd(x.units, cleanU(units)), load = Object.values(gAdd(x.cargo, cleanG(goods))).reduce((a, v) => a + v, 0);
    const pop = Object.keys(U2).reduce((a, u) => a + (D.U[u].pack ? 0 : D.U[u].pop * U2[u]), 0);
    // the castle caravan's limits come from the castle level (K.ccvCap); say which limit and how much room is left
    const lvl = Math.floor(num(cs && cs.lvl, 1)), sell = d.mode === 'sell';
    const pop0 = Object.keys(x.units).reduce((a, u) => a + (D.U[u].pack ? 0 : D.U[u].pop * x.units[u]), 0), load0 = Object.values(x.cargo).reduce((a, v) => a + v, 0);
    if (pop > cap.pop) return sell ? { ok: false, err: 'ccvPop' } : { ok: false, err: 'cskPop', lvl, cap: cap.pop, room: Math.max(0, cap.pop - pop0) };
    if (load > cap.cargo) return sell ? { ok: false, err: 'ccvCargo' } : { ok: false, err: 'cskCargo', lvl, cap: cap.cargo, room: Math.max(0, cap.cargo - load0) };
    if (load > G.cargoCap(U2)) return { ok: false, err: 'ccvCarry' };
    const r = G.ccvTake(S, S.cur, units, goods); if (!r.ok) return r;
    const mine = (d.contrib && d.contrib[K.uid]) || {};
    try { await K.db.doc('ccv/' + d.id).update({ ['contrib.' + K.uid]: { n: str(S.pname || '?', 20), u: gAdd(cleanU(mine.u), r.units), g: gAdd(cleanG(mine.g), r.goods), t: T } }); }
    catch (e) { G.ccvGive(S, r.units, r.goods); return clanErr(e); }
    return { ok: true };
  };
  const ccvBusy = {};
  // departures, deliveries, returns and loot shares; any clan member's phone can do the bookkeeping
  K.ccvTick = S => {
    if (!K.uid || !S || K.st !== 'on') return false;
    const T = tsNow(), me = K.uid, myC = K.myClan();
    let changed = false;
    S.ccvGot = S.ccvGot || {}; S.ccvPot = S.ccvPot || {};
    for (const id in K.ccvs) {
      const d = K.ccvs[id], x = K.ccvState(d, T), ref = K.db.doc('ccv/' + id);
      if (d.cid === myC && !ccvBusy[id]) {
        if (d.st === 'gather' && x.st === 'road') { ccvBusy[id] = 1; ref.update({ st: 'road', units: x.units, cargo: x.cargo, spd: x.spd, t1: x.t1 }).catch(handleErr).finally(() => { delete ccvBusy[id]; }); }
        else if (d.st === 'gather' && x.st === 'cancel') { ccvBusy[id] = 1; ref.update({ st: 'cancel', fin: T }).catch(handleErr).finally(() => { delete ccvBusy[id]; }); }
        else if (x.st === 'arrived' && !d.dlv) {
          ccvBusy[id] = 1;
          const cs = K.castles[d.cid];
          ref.update({ st: 'done', dlv: true, fin: T, units: x.units, cargo: x.cargo, spd: x.spd, t1: x.t1 })
            .then(() => cs && d.mode !== 'sell' ? K.db.doc('castle/' + d.cid).update({ store: gAdd(cleanG(cs.store), x.cargo) }) : null)
            .catch(handleErr).finally(() => { delete ccvBusy[id]; });
        }
      }
      // members get back what survived (everything, if the caravan never left)
      const mine = d.contrib && d.contrib[me];
      if (mine && !S.ccvGot[id] && (d.st === 'done' || d.st === 'cancel')) {
        const mu = cleanU(mine.u), mg = cleanG(mine.g), back = {}, lost = {};
        if (d.st === 'cancel') Object.assign(back, mu);
        else {
          const tot = {}; for (const u in d.contrib) { const cu = cleanU((d.contrib[u] || {}).u); for (const k in cu) tot[k] = (tot[k] || 0) + cu[k]; }
          const fin = cleanU(d.units);
          for (const k in mu) { const n = Math.min(mu[k], Math.floor(mu[k] * Math.min(1, (fin[k] || 0) / (tot[k] || 1)))); if (n > 0) back[k] = n; if (mu[k] - n > 0) lost[k] = mu[k] - n; }
        }
        let sale = null;
        if (d.st === 'done' && d.mode === 'sell') {
          // my goods that survived the road, in the same share as the convoy's cargo survived, sold at my prices
          const totG = {}; for (const u in d.contrib) { const cg = cleanG((d.contrib[u] || {}).g); for (const g in cg) totG[g] = (totG[g] || 0) + cg[g]; }
          const finG = cleanG(d.cargo), myG = {};
          for (const g in mg) { const q = Math.floor(mg[g] * Math.min(1, (finG[g] || 0) / (totG[g] || 1))); if (q > 0) myG[g] = q; }
          sale = G.convoySell(S, d.to, myG, num(d.d, 1));
        }
        const b = G.ccvGive(S, back, d.st === 'cancel' ? mg : null);
        if (b && sale && sale.rev > 0) b.res[2] += sale.rev;
        S.ccvGot[id] = 1; changed = true;
        G.report(S, { type: 'ccvret', home: b ? b.id : null, tag: str(d.tag, 6), cancel: d.st === 'cancel', castle: d.mode !== 'sell', back, lost, goods: mg, city: d.to || null, sold: sale ? sale.sold : null, rev: sale ? sale.rev : 0 });
      }
      // raiders from one clan share that clan's loot equally
      if (d.st === 'done' && myC && d.cid !== myC && !S.ccvPot[id]) {
        const hs = (Array.isArray(d.hits) ? d.hits : []).filter(h => h && h.cid === myC), who = [...new Set(hs.map(h => h.uid))];
        if (who.includes(me)) {
          let pot = {}; for (const h of hs) if (h.pot) pot = gAdd(pot, cleanG(h.lootG));
          const share = {}; for (const g in pot) { const q = Math.floor(pot[g] / who.length); if (q > 0) share[g] = q; }
          const b = G.ccvGive(S, {}, share);
          G.report(S, { type: 'ccvshare', home: b ? b.id : null, tag: str(d.tag, 6), share, n: who.length });
          changed = true;
        }
        S.ccvPot[id] = 1;
      }
      // old clan caravans are cleared away after three days
      if ((d.st === 'done' || d.st === 'cancel') && d.cid === myC && T - num(d.fin, T) > 3 * 86400 && !ccvBusy[id]) { ccvBusy[id] = 1; ref.delete().catch(handleErr); }
    }
    return changed;
  };

  // ---------- player market (offers between players)
  K.resKey = k => /^r[012]$/.test(k) || !!D.GOODS[k];
  K.have = (b, k) => (/^r[012]$/.test(k) ? Math.floor(b.res[+k[1]]) : Math.floor(b.goods[k] || 0));
  const take = (b, k, q) => { if (/^r[012]$/.test(k)) b.res[+k[1]] -= q; else { b.goods[k] -= q; if (b.goods[k] <= 0) delete b.goods[k]; } };
  const give = (b, k, q) => { if (/^r[012]$/.test(k)) b.res[+k[1]] += q; else b.goods[k] = (b.goods[k] || 0) + q; };
  K.myOffers = () => Object.keys(K.offers).filter(id => K.offers[id].uid === K.uid);
  K.travel = (a, b) => Math.max(60, G.dist(a, b) * D.U.mule.spd * G.TRADE_SPD);
  // market value of an offer side: provisions, materials and gold count 1 each, a good counts its base price
  K.val = (k, q) => (/^r[012]$/.test(k) ? 1 : D.GOODS[k] || 0) * Math.max(0, q || 0);
  K.RATIO = 2;
  K.ratioOk = (gk, gq, wk, wq) => { const a = K.val(gk, gq), w = K.val(wk, wq); return a > 0 && w > 0 && a <= K.RATIO * w && w <= K.RATIO * a; };
  const mh = (S, e) => { S.mh = S.mh || []; S.mh.unshift(Object.assign({ t: tsNow() }, e)); if (S.mh.length > 30) S.mh.length = 30; };
  K.postOffer = async (S, b, gk, gq, wk, wq) => {
    gq = Math.floor(gq); wq = Math.floor(wq);
    if (!K.resKey(gk) || !K.resKey(wk) || gk === wk || !(gq > 0) || !(wq > 0)) return { ok: false, err: 'offer' };
    if (!K.ratioOk(gk, gq, wk, wq)) return { ok: false, err: 'ratio' };
    if (K.have(b, gk) < gq) return { ok: false, err: 'res' };
    if (K.myOffers().length >= 5) return { ok: false, err: 'offers' };
    take(b, gk, gq);
    const id = rid();
    try { await K.db.doc('offers/' + id).set({ uid: K.uid, n: S.pname || '?', bid: b.id, x: b.xy[0], y: b.xy[1], gk, gq, wk, wq, t: tsNow() }); }
    catch (e) { give(b, gk, gq); return clanErr(e); }
    mh(S, { id, k: 'post', gk, gq, wk, wq });
    return { ok: true };
  };
  K.cancelOffer = async (S, id) => {
    const o = K.offers[id]; if (!o || o.uid !== K.uid) return { ok: false };
    try { const sn = await K.db.doc('offers/' + id).get(); if (!sn.exists) return { ok: false, err: 'gone' }; await K.db.doc('offers/' + id).delete(); } catch (e) { return clanErr(e); }
    const b = G.base(S, o.bid) && G.base(S, o.bid).owner === 'me' ? G.base(S, o.bid) : G.myBases(S)[0];
    give(b, o.gk, o.gq);
    mh(S, { id, k: 'cancel', gk: o.gk, gq: o.gq, wk: o.wk, wq: o.wq });
    return { ok: true };
  };
  K.acceptOffer = async (S, id, b) => {
    const o = K.offers[id]; if (!o || o.uid === K.uid) return { ok: false, err: 'gone' };
    if (K.have(b, o.wk) < o.wq) return { ok: false, err: 'res' };
    if (!K.ratioOk(o.gk, o.gq, o.wk, o.wq)) return { ok: false, err: 'ratio' };
    try { const sn = await K.db.doc('offers/' + id).get(); if (!sn.exists) return { ok: false, err: 'gone' }; await K.db.doc('offers/' + id).delete(); } catch (e) { return clanErr(e); }
    take(b, o.wk, o.wq);
    const T = tsNow(), at = T + K.travel(b.xy, [o.x, o.y]);
    (S.outbox = S.outbox || []).push({ type: 'hit', to: o.uid, at, k: 'pay', bid: o.bid, oid: id, items: { [o.wk]: o.wq }, from: b.id });
    S.outbox.push({ type: 'hit', to: K.uid, at, k: 'pay', bid: b.id, items: { [o.gk]: o.gq }, from: b.id, fromN: str(o.n, 20) });
    mh(S, { id, k: 'buy', who: str(o.n, 20), gk: o.gk, gq: o.gq, wk: o.wk, wq: o.wq });
    K.flush(S);
    return { ok: true, at };
  };

  // ---------- game server mode: the server keeps the world and runs every action; this phone only asks
  const NET = root.KNET;
  if (NET) {
    K.net = true;
    K.CMDS = ['join', 'sendDM', 'sendCircular', 'delMsg', 'delChat', 'setBlocked', 'report', 'mute', 'unmute', 'delReport', 'createClan', 'joinClan', 'cancelReq', 'accept', 'reject', 'invite', 'cancelInvite', 'acceptInvite', 'declineInvite', 'kick', 'leave', 'setClan', 'setDip', 'declareWar', 'say', 'castleFound', 'castleUp', 'perkUp', 'convoyStart', 'ccvStart', 'ccvJoin', 'postOffer', 'cancelOffer', 'acceptOffer', 'teleport', 'setRights', 'forumSec', 'forumSecDel', 'forumNew', 'forumPost', 'forumEdit', 'forumDel', 'forumMod', 'forumRead'];
    const enc = x => (x && typeof x === 'object' && x.v === 2 && Array.isArray(x.bases) ? '$S'
      : x && typeof x === 'object' && Array.isArray(x.xy) && Array.isArray(x.res) && x.id != null && x.owner ? { $b: x.id } : x);
    for (const name of K.CMDS) K[name] = (...args) => NET.rpc('K.' + name, args.map(enc));
    K.loadCloud = async () => (NET.welcome ? NET.welcome.S : null);
    K.saveCloud = async () => {};
    K.publish = async () => {};
    K.flush = async S => { if (S) S.outbox = []; };
    K.process = () => 0;
    K.ccvTick = () => false;
    K.keepDom = async () => {};
    K.deliveries = () => [];
    K.watchReports = () => {};
    const feedTo = { players: 'P', clans: 'C', members: 'M', clanreq: 'Q', claninv: 'I', castle: 'castles', ccv: 'ccvs', offers: 'offers', bans: 'bans' };
    const lists = { marches: 'marches', mail: 'mail', chat: 'chat', reports: 'reports', forum: 'forum' };
    K.init = async function () {
      K.st = 'wait'; emit('state');
      // the game server's clock is the one that counts: it comes with every welcome (also after a reconnect)
      Object.defineProperty(K, 'off', { get: () => NET.off || 0, set: () => {}, configurable: true });
      const w = await NET.ready();
      K.uid = w.uid; K.synced = true;
      G.setWorld(w.wc);   // this world's speeds and rules (Kervan Dünyası 2 has its own)
      K.w2 = w.w2 || null;
      NET.onW2End = res => { K.w2 = Object.assign(K.w2 || {}, { res }); emit('state'); };
      K.user = { id: async () => w.uid, isOwner: async () => !!w.owner, can: async () => true };
      NET.onFeed = (f, docs) => {
        if (feedTo[f]) { K[feedTo[f]] = docs; K.loaded[f === 'clanreq' ? 'reqs' : f === 'claninv' ? 'invs' : f] = true; if (f === 'clans' || f === 'members' || f === 'castle') applyPerks(); emit(f === 'clanreq' ? 'reqs' : f === 'claninv' ? 'invs' : f); }
        else if (lists[f]) { K[lists[f]] = Object.keys(docs).map(id => Object.assign({ id }, docs[id])).sort((a, b) => num(a.t, 0) - num(b.t, 0)); K.loaded[f] = true; emit(f); }
        else if (f === 'blocks') { const d = docs.me; K.blocks = d && Array.isArray(d.u) ? d.u.map(String) : []; K.loaded.blocks = true; emit('blocks'); }
        else if (f === 'me') { K.me = docs.me || {}; emit('state'); emit('me'); }
      };
      NET.onConn = on => { const st = on ? 'on' : 'wait'; if (K.st !== st) { K.st = st; emit('state'); } };
      for (const f in w.feeds) NET.onFeed(f, w.feeds[f]);
      K.loaded.hits = true;
      K.st = NET.connected() ? 'on' : 'wait';
      emit('state');
      return true;
    };
    K.me = {};
    K.sameIp = uid => !!(K.me && Array.isArray(K.me.ipm) && K.me.ipm.includes(uid));
    const baseHit = K.canHit;
    K.canHit = uid => baseHit(uid) || (K.sameIp(uid) ? 'sameip' : null);
  }

  root.KON = K;
})(typeof window !== 'undefined' ? window : globalThis);

// Web Push for the game server, with WebCrypto only (runs on Cloudflare and in Node for the tests):
//   VAPID sign-in to the push service (RFC 8292) and aes128gcm payload encryption (RFC 8291).
//   The server makes its own VAPID key pair once and keeps it in its database, so no secret has to be set by hand.
(function (root) {
  const C = globalThis.crypto.subtle, te = new TextEncoder();
  const b64u = {
    enc(u8) { let s = ''; for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
    dec(str) { const s = String(str || '').replace(/-/g, '+').replace(/_/g, '/'); const b = atob(s + '==='.slice((s.length + 3) % 4)); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  };
  const cat = (...xs) => { const n = xs.reduce((a, x) => a + x.length, 0), o = new Uint8Array(n); let i = 0; for (const x of xs) { o.set(x, i); i += x.length; } return o; };
  async function hkdf(salt, ikm, info, len) {
    const k = await C.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
    return new Uint8Array(await C.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
  }
  // RFC 8291: one record, plaintext followed by the 0x02 delimiter. opt.as (ECDH key pair) and opt.salt are for the test vector.
  async function encrypt(plain, uaPub, auth, opt) {
    opt = opt || {};
    const as = opt.as || await C.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    const asPub = new Uint8Array(await C.exportKey('raw', as.publicKey));
    const ua = await C.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const ecdh = new Uint8Array(await C.deriveBits({ name: 'ECDH', public: ua }, as.privateKey, 256));
    const ikm = await hkdf(auth, ecdh, cat(te.encode('WebPush: info\0'), uaPub, asPub), 32);
    const salt = opt.salt || globalThis.crypto.getRandomValues(new Uint8Array(16));
    const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16);
    const nonce = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
    const key = await C.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
    const ct = new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(plain, new Uint8Array([2]))));
    const head = new Uint8Array(86);
    head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65; head.set(asPub, 21);
    return cat(head, ct);
  }
  // the server's own key pair: load(), save(text) keep it in the database
  async function keys(load, save) {
    const j = load();
    if (j) { const o = JSON.parse(j); return { pub: o.pub, key: await C.importKey('jwk', o.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']) }; }
    const kp = await C.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const jwk = await C.exportKey('jwk', kp.privateKey);
    const pub = b64u.enc(new Uint8Array(await C.exportKey('raw', kp.publicKey)));
    save(JSON.stringify({ jwk, pub }));
    return { pub, key: await C.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']) };
  }
  async function auth(endpoint, k, contact) {
    const enc = o => b64u.enc(te.encode(JSON.stringify(o)));
    const un = enc({ typ: 'JWT', alg: 'ES256' }) + '.' + enc({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: contact });
    const sig = new Uint8Array(await C.sign({ name: 'ECDSA', hash: 'SHA-256' }, k.key, te.encode(un)));
    return 'vapid t=' + un + '.' + b64u.enc(sig) + ', k=' + k.pub;
  }
  // only the real push services: a phone cannot make the server post to any other address
  const HOSTS = [/(^|\.)push\.apple\.com$/, /^fcm\.googleapis\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/, /^android\.googleapis\.com$/];
  function okSub(sub) {
    try {
      if (!sub || typeof sub.endpoint !== 'string' || sub.endpoint.length > 900 || !sub.keys) return false;
      const u = new URL(sub.endpoint);
      if (u.protocol !== 'https:' || !HOSTS.some(r => r.test(u.hostname))) return false;
      return b64u.dec(sub.keys.p256dh).length === 65 && b64u.dec(sub.keys.auth).length === 16;
    } catch (e) { return false; }
  }
  // → { st, why }: the push service's status (201 sent, 404/410 the phone is gone: forget it) and, when it refused,
  // its reason (Apple answers e.g. {"reason":"BadJwtToken"})
  async function send(sub, payload, k, opt) {
    opt = opt || {};
    const body = await encrypt(te.encode(JSON.stringify(payload)), b64u.dec(sub.keys.p256dh), b64u.dec(sub.keys.auth));
    const h = { 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: String(opt.ttl || 86400), Urgency: opt.urgency || 'normal', Authorization: await auth(sub.endpoint, k, opt.contact || 'mailto:destek@kervansavaslari.com') };   // a mailto: contact, which every push service (Apple too) accepts
    if (opt.topic) h.Topic = opt.topic;
    const r = await fetch(sub.endpoint, { method: 'POST', headers: h, body });
    let why = '';
    if (r.status >= 300) { try { why = (await r.text()).slice(0, 120); } catch (e) { /* no body */ } }
    return { st: r.status, why };
  }
  root.KPUSH = { b64u, encrypt, keys, auth, okSub, send, cat };
})(typeof window !== 'undefined' ? window : globalThis);

/* Kervan Savaşları — game server.
   One Cloudflare Durable Object holds the whole world. Phones only say what the player wants to do;
   the server runs the same game engine, settles battles between players in time order, and sends each
   player their own state plus the shared lists (players, clans, market, mail, chat).
   This file is joined after i18n.js, data.js, engine.js, social.js and online.js by web/build.py. */

const D = globalThis.KD, G = globalThis.KG, K = globalThis.KON, KS = globalThis.KSOC, KL = globalThis.KL, KPUSH = globalThis.KPUSH;
const NCATS = ['atk', 'bld', 'cv', 'msg'];   // notification kinds: incoming attacks, buildings and training, caravans, messages and clan
const VERSION = globalThis.KV_BUILD || 'dev';
const OWNERS_DEF = ['0PqAFEJWXthQ0Li7p6dvs34LOuF3'];
const PROJECT_DEF = 'kervan-savaslari';
const ORIGINS_DEF = ['https://rdvnds.github.io', 'https://kervansavaslari.com', 'https://www.kervansavaslari.com'];
const IP_DAYS = 30;            // two accounts that used the same internet address in the last 30 days may not deal with each other
const FORT_ID = 'hdforts';     // the hidden holder of the shared bandit forts (a bandit holder: its id starts with hd)
const MAINT_S = 3600;          // housekeeping at least every hour (clan caravans, world victory clock)
// ---------- the worlds. The Durable Object named in WORLD_NAME (wrangler var) is Kervan Dünyası 1; 'world3' is
// Kervan Dünyası 2: a short war world with its own settings (G.setWorld), a lobby for pre-registration before it opens,
// at most 50 players, empty places filled with bandit villages, and a winner after 3 days.
const W2NAME = 'world3', W2KEY = 'k2';
const W2_OPEN = Date.UTC(2027, 0, 3, 11, 30) / 1000, W2_DAYS = 3;   // 03.01.2027 14:30 Turkey time, for 3 days
const wcfgFor = (name, env) => {
  if (name !== W2NAME) return null;
  const open = num(+(env && env.W2_OPEN), 0) || W2_OPEN, days = num(+(env && env.W2_DAYS), 0) || W2_DAYS;
  return { no: 2, atk: 1 / 6, train: 1, trainGov: 600, gemSell: false, prod: 5, night: false, trade: false, lastVil: true, respawn: true, maxb: true, prot0: 3600, protRe: 1800, open, end: open + days * 86400, max: 50 };
};

const nowS = () => Date.now() / 1000;
const num = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
const str = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, '').slice(0, n);
const clone = o => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const jsonRes = (o, st) => new Response(JSON.stringify(o), { status: st || 200, headers: { 'content-type': 'application/json' } });
const ID_RE = /^[A-Za-z0-9_~:.-]{1,120}$/;

// ---------- checks on what a phone sends
const cleanU = u => { const o = {}; if (!isObj(u)) return o; for (const k of D.UORDER) { const n = Math.floor(num(u[k], 0)); if (n > 0) o[k] = Math.min(1e6, n); } return o; };
const cleanG = g => { const o = {}; if (!isObj(g)) return o; for (const k of D.GORDER) { const n = Math.floor(num(g[k], 0)); if (n > 0) o[k] = Math.min(1e7, n); } return o; };
const int = (x, max) => { const n = Math.floor(num(+x, 0)); return Math.max(0, Math.min(max || 1e7, n)); };
const bad = () => { throw { bad: true }; };

// engine commands: the types of their arguments after the state (now = the server's clock, never the phone's)
const GCMD = {
  upgrade: ['bid', 'bkey', 'now'],
  cancelBuild: ['bid', 'now'],
  speedBuild: ['bid', 'word', 'now'],
  recruit: ['bid', 'ukey', 'int', 'now'],
  slaughter: ['bid', 'ukey', 'int', 'now'],
  cancelRecruit: ['bid', 'word', 'now'],
  buyPrem: ['int', 'now'],
  exTrade: ['bid', 'int', 'word', 'int', 'now'],
  sendTrade: ['bid', 'city', 'units', 'goods', 'int', 'buy', 'now'],
  recallTrade: ['mid', 'now'],
  cancelMove: ['mid', 'now'],
  sendSpy: ['bid', 'tgt', 'int', 'now'],
  scavUnlock: ['bid', 'int', 'now'],
  scavStart: ['bid', 'int', 'units', 'now'],
  sendAttack: ['bid', 'tgt', 'units', 'word', 'now', 'word?', 'int?'],
  sendWaves: ['bid', 'tgt', 'waves', 'word', 'now', 'word?', 'int?'],
  sendSup: ['bid', 'tgt', 'units', 'now'],
  sendSupBack: ['bid', 'int', 'now'],
  recallSup: ['word', 'now'],
  sendShip: ['bid', 'bid', 'res', 'now'],
  claimQuest: ['bid'],
  claimSide: ['any', 'bid'],
  scPut: ['bid', 'word', 'now'], scTake: ['bid', 'now'], scMerge: ['word', 'now'], buyChest: ['word', 'bid', 'now'], buyTele: ['now'],
  convert: ['bid', 'int', 'int', 'int', 'now']
};
// online actions (clans, mail, market...): the same code the phone used to run, now run here for the player
const KCMD = {
  join: ['$S', 'name'], teleport: ['$S', 'word', 'word?'], sendDM: ['$S', 'uid', 'text', 'obj?'], sendCircular: ['$S', 'text'], delMsg: ['id'], delChat: ['uid'], setBlocked: ['uid', 'bool'],
  report: ['$S', 'uid', 'text', 'text', 'text'], mute: ['uid', 'int'], unmute: ['uid'], delReport: ['id'],
  createClan: ['text', 'text'], joinClan: ['id'], cancelReq: [], accept: ['uid'], reject: ['uid'], invite: ['uid'], cancelInvite: ['uid'],
  acceptInvite: ['id'], declineInvite: ['id'], kick: ['uid'], leave: [], setClan: ['obj'], setDip: ['id', 'word?'], declareWar: ['$S', 'id'],
  say: ['text', 'obj?'], castleFound: [], castleUp: [], perkUp: ['word'],
  convoyStart: ['$S', 'int', 'city'], ccvStart: ['$S', 'int'], ccvJoin: ['$S', 'units', 'goods'],
  postOffer: ['$S', '$b', 'word', 'int', 'word', 'int'], cancelOffer: ['$S', 'id'], acceptOffer: ['$S', 'id', '$b'],
  setRights: ['uid', 'word', 'text?'],
  forumSec: ['id?', 'text', 'bool'], forumSecDel: ['id'], forumNew: ['$S', 'word', 'text', 'text'], forumPost: ['$S', 'id', 'text', 'obj?'],
  forumEdit: ['id', 'text'], forumDel: ['id'], forumMod: ['id', 'obj'], forumRead: ['id']
};
const KOWNER = { mute: 1, unmute: 1, delReport: 1 };
const GIFT_NOTE = 'KORUMA ÖNCESİ HIZLI KADEME BASMANIZ İÇİN HESAPLARINIZA 200 MÜCEVHER EKLENMİŞTİR. BU ELMASLAR İLE PREMİUM HESABA GEÇİP İNŞAAT SIRASINA TAKILMADAN KADEME BASABİLİRSİNİZ. 1 HAFTALIK PREMİUM HESABINIZ HAYIRLI OLSUN';
// at most n calls in s seconds
const THROTTLE = { say: [8, 10], report: [10, 3600], createClan: [5, 3600], postOffer: [20, 600], invite: [30, 600], forumNew: [8, 600], forumPost: [20, 120], forumSec: [20, 600], setRights: [60, 600] };

function argOf(type, x, S, T) {
  const opt = type.endsWith('?'); if (opt) { type = type.slice(0, -1); if (x == null) return undefined; }
  switch (type) {
    case 'now': return T;
    case '$S': return S;
    case 'bid': { const b = S.bases.find(q => q.id === x); if (!b || b.owner !== 'me') bad(); return b.id; }
    case '$b': { const id = x && x.$b; const b = S.bases.find(q => q.id === id); if (!b || b.owner !== 'me') bad(); return b; }
    case 'bkey': if (typeof x !== 'string' || !D.B[x]) bad(); return x;
    case 'ukey': if (typeof x !== 'string' || !D.U[x]) bad(); return x;
    case 'city': if (typeof x !== 'string' || !D.CITIES[x]) bad(); return x;
    case 'int': return int(x);
    case 'mid': if (!(typeof x === 'number' && isFinite(x))) bad(); return x;
    case 'word': if (typeof x !== 'string' || x.length > 80) bad(); return x;
    case 'any': if (!(typeof x === 'number' && isFinite(x)) && !(typeof x === 'string' && x.length <= 80)) bad(); return x;
    case 'units': return cleanU(x);
    case 'goods': return cleanG(x);
    case 'res': { if (!Array.isArray(x)) bad(); return [0, 1, 2].map(i => int(x[i])); }
    case 'waves': { if (!Array.isArray(x) || x.length > 12) bad(); return x.map(cleanU); }
    case 'tgt': {
      if (!isObj(x) || !['base', 'cv', 'city'].includes(x.t)) bad();
      if (!(typeof x.id === 'string' || typeof x.id === 'number') || String(x.id).length > 160) bad();
      return { t: x.t, id: x.id };
    }
    case 'buy': {
      if (x == null) return null;
      if (typeof x === 'string') { if (!(G.isRes(x) || D.GOODS[x])) bad(); return x; }
      if (!isObj(x)) bad();
      const o = {}; for (const k in x) if (G.isRes(k) || D.GOODS[k]) { const q = int(x[k]); if (q > 0) o[k] = q; } return o;
    }
    case 'name': return str(x, 40);
    case 'text': return str(x, 2000);
    case 'uid': if (typeof x !== 'string' || !ID_RE.test(x)) bad(); return x;
    case 'id': if (typeof x !== 'string' || !ID_RE.test(x)) bad(); return x;
    case 'bool': return !!x;
    case 'obj': { if (!isObj(x)) bad(); const js = JSON.stringify(x); if (js.length > 6000) bad(); return JSON.parse(js); }
  }
  bad();
}

// ---------- Firebase sign-in check (the same ID token the phone gets from Firebase Auth)
const JWK_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let jwk = { keys: [], exp: 0 };
const b64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return s; };
const b64bytes = s => Uint8Array.from(atob(b64(s)), c => c.charCodeAt(0));
async function jwkKeys(force) {
  if (!force && jwk.exp > Date.now() && jwk.keys.length) return jwk.keys;
  const r = await fetch(JWK_URL);
  const j = await r.json();
  const m = /max-age=(\d+)/.exec(r.headers.get('cache-control') || '');
  jwk = { keys: Array.isArray(j.keys) ? j.keys : [], exp: Date.now() + (m ? +m[1] : 3600) * 1000 };
  return jwk.keys;
}
async function verifyToken(tok, project) {
  try {
    const parts = String(tok || '').split('.');
    if (parts.length !== 3) return null;
    const head = JSON.parse(new TextDecoder().decode(b64bytes(parts[0]))), body = JSON.parse(new TextDecoder().decode(b64bytes(parts[1])));
    if (head.alg !== 'RS256') return null;
    let keys;
    try { keys = await jwkKeys(); } catch (e) { return { retry: true }; }
    let key = keys.find(k => k.kid === head.kid);
    if (!key) { try { key = (await jwkKeys(true)).find(k => k.kid === head.kid); } catch (e) { return { retry: true }; } }
    if (!key) return null;
    const ck = await crypto.subtle.importKey('jwk', key, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', ck, b64bytes(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!ok) return null;
    const T = nowS();
    if (body.aud !== project || body.iss !== 'https://securetoken.google.com/' + project) return null;
    if (!(body.exp > T) || !(body.iat <= T + 300) || !(num(body.auth_time, 0) <= T + 300)) return null;
    if (typeof body.sub !== 'string' || !ID_RE.test(body.sub)) return null;
    const prov = body.firebase && body.firebase.sign_in_provider;
    if (prov === 'anonymous') return null;   // no guest accounts: one person, one account
    return body.sub;
  } catch (e) { return null; }
}

// ---------- the shared lists, kept in memory and in SQLite
class Store {
  constructor(sql, onWrite) {
    this.sql = sql; this.onWrite = onWrite; this.cols = {};
    sql.exec('CREATE TABLE IF NOT EXISTS docs (c TEXT NOT NULL, id TEXT NOT NULL, v TEXT NOT NULL, PRIMARY KEY (c, id))');
    for (const r of sql.exec('SELECT c, id, v FROM docs').toArray()) { try { this.col(r.c)[r.id] = JSON.parse(r.v); } catch (e) { /* skip a broken row */ } }
  }
  col(c) { return this.cols[c] || (this.cols[c] = {}); }
  split(path) { const i = path.lastIndexOf('/'); return [path.slice(0, i), path.slice(i + 1)]; }
  get(path) { const [c, id] = this.split(path); const v = this.cols[c] && this.cols[c][id]; return v === undefined ? null : v; }
  set(path, v) {
    const [c, id] = this.split(path); if (!c || !id) return;
    const old = this.get(path);
    this.col(c)[id] = v;
    this.sql.exec('INSERT OR REPLACE INTO docs (c, id, v) VALUES (?, ?, ?)', c, id, JSON.stringify(v));
    this.onWrite(c, id, v, old);
  }
  del(path) {
    const [c, id] = this.split(path);
    const old = this.get(path); if (old == null) return;
    delete this.cols[c][id];
    this.sql.exec('DELETE FROM docs WHERE c = ? AND id = ?', c, id);
    this.onWrite(c, id, null, old);
  }
}
// the same small database calls online.js uses (doc / collection / get / set / update / delete), answered at once
function makeDb(store, guard) {
  const setPath = (o, key, v) => { const ks = key.split('.'); let cur = o; for (let i = 0; i < ks.length - 1; i++) { if (!isObj(cur[ks[i]])) cur[ks[i]] = {}; cur = cur[ks[i]]; } cur[ks[ks.length - 1]] = v; };
  const snapOf = (id, v) => ({ id, exists: v != null, data: () => (v == null ? undefined : clone(v)), metadata: { fromCache: false } });
  const docRef = path => {
    const id = path.slice(path.lastIndexOf('/') + 1);
    return {
      id, path,
      get: async () => snapOf(id, store.get(path)),
      set: async v => { if (guard) guard(path, v); store.set(path, clone(v)); },
      update: async patch => { const cur = store.get(path); if (cur == null) throw { code: 'not_found' }; const o = clone(cur); for (const k in patch) setPath(o, k, clone(patch[k])); store.set(path, o); },
      delete: async () => { store.del(path); },
      onSnapshot: () => () => {},
      collection: sub => colRef(path + '/' + sub)
    };
  };
  const colRef = (path, q) => {
    q = q || {};
    const list = () => {
      let rows = Object.entries(store.col(path)).map(([id, v]) => ({ id, v }));
      if (q.w) { const [f, op, val] = q.w; rows = rows.filter(r => (op === '==' ? r.v[f] === val : true)); }
      if (q.o) { const [f, d] = q.o; rows.sort((a, b) => (num(a.v[f], 0) - num(b.v[f], 0)) * (d === 'desc' ? -1 : 1)); }
      if (q.l) rows = rows.slice(0, q.l);
      return rows;
    };
    return {
      path,
      doc: id => docRef(path + '/' + (id || rid())),
      add: async v => { const r = docRef(path + '/' + rid()); await r.set(v); return r; },
      where: (f, op, v) => colRef(path, Object.assign({}, q, { w: [f, op, v] })),
      orderBy: (f, d) => colRef(path, Object.assign({}, q, { o: [f, d] })),
      limit: n => colRef(path, Object.assign({}, q, { l: n })),
      get: async () => { const rows = list(); return { docs: rows.map(r => snapOf(r.id, r.v)), size: rows.length, empty: !rows.length }; },
      onSnapshot: () => () => {}
    };
  };
  return { doc: docRef, collection: colRef };
}

const GLOBAL_FEEDS = ['clans', 'members', 'clanreq', 'claninv', 'castle', 'ccv', 'offers', 'bans'];

// ---------- the world
class World {
  constructor(state, env) {
    this.ctx = state; this.env = env || {};
    this.owners = String(this.env.OWNERS || OWNERS_DEF.join(',')).split(',').map(s => s.trim()).filter(Boolean);
    this.project = this.env.PROJECT_ID || PROJECT_DEF;
    this.ready = null;
    if (state.setWebSocketAutoResponse && globalThis.WebSocketRequestResponsePair) {
      try { state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); } catch (e) { /* older runtime */ }
    }
    if (state.blockConcurrencyWhile) state.blockConcurrencyWhile(async () => this.load());
    else this.load();
  }

  load() {
    if (this.loaded) return;
    const sql = this.ctx.storage.sql;
    this.sql = sql;
    sql.exec('CREATE TABLE IF NOT EXISTS ps (uid TEXT PRIMARY KEY, s TEXT NOT NULL)');
    sql.exec('CREATE TABLE IF NOT EXISTS hq (id TEXT PRIMARY KEY, to_uid TEXT NOT NULL, at REAL NOT NULL, v TEXT NOT NULL)');
    sql.exec('CREATE TABLE IF NOT EXISTS ips (uid TEXT NOT NULL, ip TEXT NOT NULL, t REAL NOT NULL, PRIMARY KEY (uid, ip))');
    sql.exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
    sql.exec('CREATE TABLE IF NOT EXISTS push (ep TEXT PRIMARY KEY, uid TEXT NOT NULL, sub TEXT NOT NULL, lang TEXT, page TEXT, t REAL)');
    this.dirty = new Set(); this.pubs = {}; this.pubOut = {}; this.seen = {};
    this.store = new Store(sql, (c, id, v, old) => this.onDoc(c, id, v, old));
    this.ps = {};
    for (const r of sql.exec('SELECT uid, s FROM ps').toArray()) { try { this.ps[r.uid] = JSON.parse(r.s); } catch (e) { /* skip */ } }
    this.hq = [];
    for (const r of sql.exec('SELECT id, to_uid, at, v FROM hq').toArray()) { try { this.hq.push(JSON.parse(r.v)); } catch (e) { /* skip */ } }
    this.ips = {};
    for (const r of sql.exec('SELECT uid, ip, t FROM ips').toArray()) (this.ips[r.uid] = this.ips[r.uid] || {})[r.ip] = r.t;
    const kv = {}; for (const r of sql.exec('SELECT k, v FROM kv').toArray()) kv[r.k] = r.v;
    this.subs = {}; this.pq = []; this.vapidK = null; this.chatPushAt = {}; this.pushLog = []; this.pushRes = {};
    for (const r of sql.exec('SELECT ep, uid, sub, lang, page FROM push').toArray()) { try { (this.subs[r.uid] = this.subs[r.uid] || []).push({ ep: r.ep, sub: JSON.parse(r.sub), lang: r.lang === 'en' ? 'en' : 'tr', page: r.page || '' }); } catch (e) { /* skip */ } }
    this.lastMaint = num(+kv.maint, 0);
    this.ipOk = new Set(); try { for (const k of JSON.parse(kv.ipok || '[]')) if (typeof k === 'string') this.ipOk.add(k); } catch (e) { /* none */ }   // pairs the admin let play together
    // which world this is (the worker names it on the first request) and its settings
    this.wname = kv.wname || null; this.wc = wcfgFor(this.wname, this.env);
    try { this.lob = JSON.parse(kv.lobby || 'null'); } catch (e) { this.lob = null; }
    try { this.w2 = JSON.parse(kv.w2 || 'null'); } catch (e) { this.w2 = null; }
    // online.js runs here for every player in turn
    this.kdb = makeDb(this.store, (path, v) => this.guard(path, v));
    this.kPublish = async S => { this.refreshPub(K.uid, S); };
    this.kFlush = async S => { this.flushOutbox(K.uid, S); };
    this.hCanHit = uid => K.canHit(uid) || (this.sameIp(K.uid, uid) ? 'sameip' : null);
    this.hCanSup = uid => K.rel(uid) === 'clan' && !this.sameIp(K.uid, uid);
    this.hSameIp = uid => this.sameIp(K.uid, uid);
    this.bind();
    if (!kv.protfix1) { this.fixProt(nowS()); sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'protfix1', '1'); }
    for (const uid in this.ps) this.refreshPub(uid, this.ps[uid], true);
    this.ensureForts(nowS());
    for (const uid in this.ps) if (this.noForts(this.ps[uid])) this.dirty.add(uid);
    for (const uid of this.spreadVillages(nowS())) this.refreshPub(uid, this.ps[uid], true);   // villages inside each other move apart
    for (const uid of [...this.dirty]) this.saveState(uid);   // the move to shared forts is kept at once
    if (!kv.gift200a && this.giftOnce(nowS()) >= 0) sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'gift200a', '1');
    this.loaded = true;
  }
  // online.js and the engine are shared by every world object in this isolate: each time this world acts (a message,
  // an alarm, a request, and again after waiting on the network) it points them at its own data and settings
  bind() {
    G.setWorld(this.wc);
    K.st = 'on'; K.off = 0; K.synced = true; K.db = this.kdb; K.user = null;
    K.P = this.pubs;
    K.C = this.store.col('clans'); K.M = this.store.col('members'); K.Q = this.store.col('clanreq'); K.I = this.store.col('claninv');
    K.castles = this.store.col('castle'); K.ccvs = this.store.col('ccv'); K.offers = this.store.col('offers'); K.bans = this.store.col('bans');
    K.publish = this.kPublish; K.flush = this.kFlush;
    K.saveCloud = async () => {}; K.loadCloud = async () => null;
    G.hooks.canHit = this.hCanHit; G.hooks.canSup = this.hCanSup; G.hooks.sameIp = this.hSameIp;
    G.hooks.myClan = () => K.myClan();
  }
  kvSet(k, v) { this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, typeof v === 'string' ? v : JSON.stringify(v)); }
  // one-time repair: before the fix, an attack or spy on a village left by a player (a bandit village now) ended the
  // new-player shield. Everyone whose shield ended only that way gets it back until its normal end (3 days from the start).
  // Whoever attacked or spied on a real player's village keeps it ended: seen in their own reports and marches, and in
  // the defenders' reports, by name.
  fixProt(T) {
    const PROT = num(K.PROT, 3 * 86400);
    const isPl = u => !!u && !/^hd/.test(u) && !(this.ps[u] && this.ps[u].bandit);
    const uidOf = id => { const m = /^r~([^~]+)~/.exec(String(id || '')); return m ? m[1] : null; };
    const plTgt = t => !!t && t.t === 'base' && isPl(uidOf(t.id));
    const byName = {};
    for (const u in this.ps) { const S = this.ps[u]; if (S && !S.bandit && S.pname) byName[String(S.pname).toLowerCase()] = u; }
    const hit = new Set();
    for (const u in this.ps) {
      const S = this.ps[u]; if (!S || S.bandit) continue;
      for (const r of Array.isArray(S.reports) ? S.reports : []) {
        if (!r) continue;
        if ((r.type === 'atk' || r.type === 'spy') && plTgt(r.tgt)) hit.add(u);
        if ((r.type === 'pdef' || r.type === 'pspy') && r.from && byName[String(r.from).toLowerCase()]) hit.add(byName[String(r.from).toLowerCase()]);
      }
      for (const m of Array.isArray(S.moves) ? S.moves : []) if (m && (m.kind === 'atk' || m.kind === 'spy') && plTgt(m.tgt)) hit.add(u);
    }
    const back = [];
    for (const u in this.ps) {
      const S = this.ps[u];
      if (!S || S.bandit || !S.pname || num(S.prot, 0) > 0 || hit.has(u)) continue;
      const end = num(S.start, 0) + PROT;
      if (end > T + 60) { S.prot = end; this.saveState(u); back.push(u); }
    }
    return back;
  }

  // one-time gift (27.12.2026): 200 gems to every player with the admin's note, sent the way the admin panel's
  // gift to everyone goes (a Padişahtan hediye report each); the note pops up once when the player opens the game.
  // Players who join later get nothing. Returns -1 while the admin has no game yet (tried again at the next start).
  giftOnce(T) {
    const own = this.owners.find(u => this.ps[u]); if (!own) return -1;
    const S = this.ps[own]; let n = 0;
    for (const u in this.ps) {
      const P = this.ps[u];
      if (this.isOwner(u) || /^hd/.test(u) || !P || P.bandit || !P.pname) continue;
      (S.outbox = S.outbox || []).push({ type: 'hit', to: u, at: T, k: 'grant', g: 'gems', n: 200, note: GIFT_NOTE, from: S.cur }); n++;
    }
    this.flushOutbox(own, S);
    return n;
  }

  // the checks the old database rules did and the online code relied on
  guard(path, v) {
    const m = /^mail\/([^/]+)\/m\/[^/]+$/.exec(path);
    if (m) {
      const owner = m[1];
      if (!v || v.from !== K.uid) throw { code: 'denied' };
      if (owner !== K.uid) {
        if (v.to !== owner) throw { code: 'denied' };
        const bl = this.store.get('blocks/' + owner);
        if (bl && Array.isArray(bl.u) && bl.u.map(String).includes(K.uid)) throw { code: 'denied' };   // they blocked this player
      }
      if (K.mutedUntil(K.uid)) throw { code: 'denied' };
    }
    const c = /^clanchat\/([^/]+)\/m\/[^/]+$/.exec(path);
    if (c && (this.clanOf(K.uid) !== c[1] || K.mutedUntil(K.uid) || !v || v.uid !== K.uid)) throw { code: 'denied' };
  }

  // ---------- helpers
  isOwner(uid) { return this.owners.includes(uid); }
  socketsOf(uid) { return this.sockets().filter(w => this.att(w).uid === uid); }
  sockets() { return this.ctx.getWebSockets(); }
  att(w) { try { return w.deserializeAttachment() || {}; } catch (e) { return {}; } }
  send(w, m) { try { w.send(JSON.stringify(m)); } catch (e) { /* closed */ } }
  sendUid(uid, m) { const js = JSON.stringify(m); for (const w of this.socketsOf(uid)) { try { w.send(js); } catch (e) { /* closed */ } } }
  sendAll(m) { const js = JSON.stringify(m); for (const w of this.sockets()) if (this.att(w).uid) { try { w.send(js); } catch (e) { /* closed */ } } }
  clanOf(uid) { const m = this.store.col('members')[uid]; return m && m.cid && this.store.col('clans')[m.cid] ? m.cid : null; }

  // run a piece of online.js code as this player
  asUser(uid, fn) {
    K.uid = uid;
    const mb = this.store.col('mail/' + uid + '/m');
    K.mail = Object.keys(mb).map(id => Object.assign({ id }, mb[id])).sort((a, b) => num(a.t, 0) - num(b.t, 0));
    const bl = this.store.get('blocks/' + uid); K.blocks = bl && Array.isArray(bl.u) ? bl.u.map(String) : [];
    const cid = this.clanOf(uid), ch = cid ? this.store.col('clanchat/' + cid + '/m') : {};
    K.chat = Object.keys(ch).map(id => Object.assign({ id }, ch[id])).sort((a, b) => num(a.t, 0) - num(b.t, 0)).slice(-60);
    const mc = this.store.col('marches'); K.marches = Object.keys(mc).filter(id => mc[id] && mc[id].to === uid).map(id => Object.assign({ id }, mc[id]));
    G.hooks.hold = null;
    K.applyPerks();   // clan castle bonuses are the acting player's own
    return fn();
  }

  // ---------- same internet address
  pairKey(a, b) { return a < b ? a + '|' + b : b + '|' + a; }
  sameIp(a, b) { return this.ipShare(a, b) && !this.ipOk.has(this.pairKey(a, b)); }
  ipShare(a, b) {
    if (!a || !b || a === b) return false;
    const A = this.ips[a], B = this.ips[b]; if (!A || !B) return false;
    const T = nowS() - IP_DAYS * 86400;
    for (const ip in A) if (ip && A[ip] > T && B[ip] > T) return true;
    return false;
  }
  ipMates(uid) { return Object.keys(this.ips).filter(u => u !== uid && this.sameIp(uid, u)); }
  noteIp(uid, ip) {
    if (!ip) return;
    const o = this.ips[uid] || (this.ips[uid] = {}), T = nowS(), was = this.ipMates(uid).join(',');
    if (o[ip] && T - o[ip] < 3600) return;
    o[ip] = T;
    this.sql.exec('INSERT OR REPLACE INTO ips (uid, ip, t) VALUES (?, ?, ?)', uid, ip, T);
    const mates = this.ipMates(uid), share = Object.keys(this.ips).filter(u => u !== uid && this.ipShare(uid, u)).join(',');
    if (mates.join(',') !== was) this.pushMe([uid, ...mates]);
    else if (share !== this.lastShare?.[uid]) this.pushMe([]);
    (this.lastShare = this.lastShare || {})[uid] = share;
  }
  // players' own record of who they share a connection with; the admin also gets the list of every pair
  pushMe(uids) { for (const u of new Set([...uids, ...this.owners])) if (this.ps[u]) this.sendUid(u, { t: 'f', f: 'me', id: 'me', v: this.meDoc(u) }); }
  meDoc(uid) { const d = { ipm: this.ipMates(uid), owner: this.isOwner(uid) }; if (d.owner) d.ipPairs = this.ipPairs(); return d; }
  ipPairs() {
    const T = nowS() - IP_DAYS * 86400, by = {};
    for (const u in this.ips) { for (const ip in this.ips[u]) if (ip && this.ips[u][ip] > T) (by[ip] = by[ip] || []).push(u); }
    const seen = new Set();
    for (const ip in by) { const us = by[ip]; if (us.length > 30) continue; for (let i = 0; i < us.length; i++) for (let j = i + 1; j < us.length; j++) seen.add(this.pairKey(us[i], us[j])); }
    return [...seen].slice(0, 200).map(k => { const [a, b] = k.split('|'); return [a, b, this.ipOk.has(k) ? 1 : 0]; });
  }
  adminIpOk(uid, a, b, on) {
    if (!this.isOwner(uid)) return { ok: false, err: 'bad' };
    if (typeof a !== 'string' || typeof b !== 'string' || a === b || !this.ps[a] || !this.ps[b]) return { ok: false, err: 'bad' };
    const k = this.pairKey(a, b);
    if (on) this.ipOk.add(k); else this.ipOk.delete(k);
    this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'ipok', JSON.stringify([...this.ipOk]));
    this.pushMe([a, b]);
    return { ok: true };
  }

  // ---------- public records
  pubFor(uid, S) {
    K.uid = uid;
    const p = K.buildPub(S);
    p.seen = num(S.seenT, 0);
    return p;
  }
  // what other phones may see: no troops, resources or caravan contents (those come from spying)
  outPub(p) {
    const o = clone(p);
    delete o.ah;
    o.bases = (o.bases || []).map(b => Object.assign(b, { u: {}, a: {}, r: [0, 0, 0] }));
    o.cvs = (o.cvs || []).map(c => { const u = c.u || {}; const z = Object.keys(u).reduce((a, k) => a + (D.U[k] ? D.U[k].pts * u[k] : 0), 0); return Object.assign(c, { u: {}, c: {}, z: Math.max(1, z) }); });
    return o;
  }
  refreshPub(uid, S, quiet) {
    S = S || this.ps[uid];
    if (!S || !S.pname) { if (this.pubs[uid]) { delete this.pubs[uid]; delete this.pubOut[uid]; if (!quiet) this.sendAll({ t: 'f', f: 'players', id: uid, v: null }); } return; }
    if (!S.bandit) K.achRewards(S);   // achievement tiers reached bring sancaks
    const p = this.pubFor(uid, S);
    this.pubs[uid] = p;
    const o = this.outPub(p), js = JSON.stringify(o);
    if (this.pubOut[uid] && JSON.stringify(this.pubOut[uid]) === js) return;
    this.pubOut[uid] = o;
    if (!quiet) this.sendAll({ t: 'f', f: 'players', id: uid, v: o });
  }

  // ---------- what a player's phone gets of their own state: their villages and moves, not the copies of others
  outState(S) {
    if (!S) return null;
    const keep = K.keepOf(S), o = clone(S);
    o.bases = o.bases.filter(b => b.owner !== 'pl');
    o.cvs = (o.cvs || []).filter(c => !c.remote);
    o.outbox = []; delete o.pend;
    if (keep) o.plKeep = keep; else delete o.plKeep;
    return o;
  }
  saveState(uid) {
    const S = this.ps[uid]; if (!S) return;
    S.upd = Date.now();
    const o = this.outState(S);
    this.sql.exec('INSERT OR REPLACE INTO ps (uid, s) VALUES (?, ?)', uid, JSON.stringify(o));
  }
  // ---------- villages that stand inside each other's zone (G.ZONE; from before the zone existed) move apart, and
  // villages on a mountain move off it (K.badGround): fort spots never move, players stay before the villages left to
  // the bandits, the bigger village stays and the smaller one goes to the nearest free spot (on good ground, outside
  // every zone). A village with troops, caravans or support on the way to or from it waits for the next round (every
  // hour), so nothing on the road loses its way. Returns the players who moved.
  spreadVillages(T) {
    const all = [], busy = new Set(), placed = [], moved = [], t0 = Date.now();
    for (const u in this.ps) {
      const S = this.ps[u]; if (!S) continue;
      for (const m of S.moves || []) {
        if (m.home != null) busy.add(u + '|' + m.home);
        const t = m.tgt && m.tgt.t === 'base' && m.tgt.id != null ? String(m.tgt.id) : null;
        if (t) { const r = /^r~([^~]+)~(.+)$/.exec(t); busy.add(r ? r[1] + '|' + r[2] : u + '|' + t); }
      }
      if (!S.pname) continue;
      for (const b of G.myBases(S)) {
        if (!Array.isArray(b.xy) || !isFinite(b.xy[0]) || !isFinite(b.xy[1])) continue;
        const fixed = u === FORT_ID || D.AIB.some(a => G.dist(a, b.xy) < 1.5);   // a fort, or a fort a player took
        if (fixed) placed.push(b.xy); else all.push({ u, S, b, bd: !!S.bandit, pts: G.basePts(b) });
      }
    }
    all.sort((x, y) => (x.bd - y.bd) || (y.pts - x.pts) || String(x.u + x.b.id).localeCompare(String(y.u + y.b.id)));
    for (let i = 0; i < all.length; i++) {
      const x = all[i], p = x.b.xy;
      if ((!placed.some(q => G.crowd(p, q)) && !K.badGround(p)) || busy.has(x.u + '|' + x.b.id)) { placed.push(p); continue; }
      if (Date.now() - t0 > 4000) { placed.push(p); continue; }   // a very full world: the rest waits for the next round
      const others = placed.concat(all.slice(i + 1).map(y => y.b.xy));
      let np = null;
      for (let r = 1; r <= 90 && !np; r += r < 20 ? 0.5 : 1) {
        let best = null;
        const n = Math.max(12, Math.round(r * 7));
        for (let k = 0; k < n; k++) {
          const a = k / n * Math.PI * 2, q = [Math.round(p[0] + Math.cos(a) * r), Math.round(p[1] + Math.sin(a) * r)];
          if (others.some(o => G.crowd(q, o)) || !K.spotOk(q)) continue;
          const d = G.dist(p, q); if (!best || d < best.d) best = { q, d };
        }
        if (best) np = best.q;
      }
      if (!np) { placed.push(p); continue; }
      const from = p.slice(); x.b.xy = np.slice(); placed.push(x.b.xy);
      if (!x.bd) this.asUser(x.u, () => { G.report(x.S, { type: 'spread', home: x.b.id, from, to: np.slice() }); x.S.reports[0].t = Math.max(num(x.S.t, 0), T); });
      this.dirty.add(x.u); if (!moved.includes(x.u)) moved.push(x.u);
    }
    return moved;
  }
  // bring the copies of other players' villages and caravans into this player's state (online.js K.sync)
  syncFor(uid) {
    const S = this.ps[uid]; if (!S) return;
    if (this.noForts(S)) this.dirty.add(uid);
    this.asUser(uid, () => K.sync(S));
  }
  // ---------- the computer's bandit forts: one shared copy for everybody, kept by a hidden holder (like the villages left
  // behind by players who started again), so a raid, a spy, spy support or a conquest there is the same for every player.
  ensureForts(T) {
    if (this.ps[FORT_ID]) return;
    const taken = []; for (const u in this.ps) { const S = this.ps[u]; if (S) for (const b of G.myBases(S)) taken.push(b.xy); }
    const B = G.newGame(T, {});
    Object.assign(B, { bandit: 1, aiw: 1, pname: 'Haydutlar', prot: 0, gems: 0, inv: { tele: 0, sc: {} }, cvs: [], moves: [], reports: [], quest: 99, nextSpawn: T + 1e9, nextRaid: T + 1e9 });
    // a fort somebody has already taken is a player's village now: it is not set up again
    B.bases = D.AIB.map((a, i) => { const f = G.aiBase(i, a[0], a[1], a[2]); f.owner = 'me'; f.fort = a[2]; return f; }).filter(f => !taken.some(xy => G.dist(xy, f.xy) < 1.5));
    if (!B.bases.length) return;
    B.cur = B.bases[0].id;
    this.ps[FORT_ID] = B; this.dirty.add(FORT_ID); this.refreshPub(FORT_ID, B, true);
  }
  // a player's own copies of the forts go; the shared ones take their place (what they had learned by spying stays,
  // and troops on the way to a fort go on to the shared one)
  noForts(S) {
    if (!S || S.bandit || !this.ps[FORT_ID] || !S.bases.some(b => b.owner === 'ai')) return false;
    const has = new Set(G.myBases(this.ps[FORT_ID]).map(b => b.id)), rid = id => 'r~' + FORT_ID + '~' + id;
    S.plKeep = S.plKeep || {}; S.plKeep.b = S.plKeep.b || {};
    for (const b of S.bases) if (b.owner === 'ai' && b.intel && has.has(b.id)) S.plKeep.b[rid(b.id)] = b.intel;
    S.bases = S.bases.filter(b => b.owner !== 'ai');
    for (const m of S.moves) if (m.tgt && m.tgt.t === 'base' && /^a\d+$/.test(m.tgt.id) && has.has(m.tgt.id)) m.tgt.id = rid(m.tgt.id);
    return true;
  }

  // ---------- settling things in time order
  nextX(uid) {
    const S = this.ps[uid]; if (!S) return null;
    let t = null;
    for (const m of S.moves) if (m.phase === 'out' && G.remoteMove(m, S) && (t === null || m.t1 < t)) t = m.t1;
    return t;
  }
  nextHit() { let h = null; for (const x of this.hq) if (!h || x.at < h.at) h = x; return h; }
  runUntil(T) {
    for (let guard = 0; guard < 3000; guard++) {
      let best = null;
      for (const uid in this.ps) { const t = this.nextX(uid); if (t !== null && t <= T && (!best || t < best.t)) best = { t, uid }; }
      const h = this.nextHit();
      if (h && h.at <= T && (!best || h.at < best.t)) { this.applyHitNow(h); continue; }
      if (!best) break;
      this.pvpStep(best.uid, best.t);
    }
  }
  advanceHeld(uid, t) {
    const S = this.ps[uid]; if (!S || !(t > S.t)) return;
    this.asUser(uid, () => { G.hooks.hold = (m, s) => m.phase === 'out' && G.remoteMove(m, s); G.advance(S, t); G.hooks.hold = null; });
    this.flushOutbox(uid, S); this.dirty.add(uid);
  }
  pvpStep(uid, t) {
    const S = this.ps[uid];
    const tg = new Set();
    for (const m of S.moves) if (m.phase === 'out' && m.t1 <= t + 1e-6) { const q = G.remoteUid(m, S); if (q && q !== uid && this.ps[q]) tg.add(q); }
    for (const q of tg) { this.advanceHeld(q, t); this.refreshPub(q, this.ps[q], true); }
    this.syncFor(uid);
    this.asUser(uid, () => G.advance(S, t));
    this.flushOutbox(uid, S);
    // what this player now holds (a village just conquered) must be what the next ones in this round meet
    this.refreshPub(uid, S, true);
    this.dirty.add(uid); for (const q of tg) this.dirty.add(q);
  }
  queueHit(h) {
    this.hq.push(h);
    this.sql.exec('INSERT OR REPLACE INTO hq (id, to_uid, at, v) VALUES (?, ?, ?, ?)', h.id, h.to, h.at, JSON.stringify(h));
  }
  dropHit(h) {
    const i = this.hq.indexOf(h); if (i >= 0) this.hq.splice(i, 1);
    this.sql.exec('DELETE FROM hq WHERE id = ?', h.id);
  }
  applyHitNow(h) {
    this.dropHit(h);
    const S = this.ps[h.to]; if (!S) return;
    if (h.at > S.t) this.advanceHeld(h.to, h.at);
    this.asUser(h.to, () => G.applyHit(S, h));
    this.flushOutbox(h.to, S);
    this.refreshPub(h.to, S, true);   // a village lost to a conquest leaves the map for the rest of this round too
    this.dirty.add(h.to);
  }
  // what the engine wants to tell other players (online.js K.flush, done here)
  flushOutbox(uid, S) {
    if (!S || !S.outbox || !S.outbox.length) return;
    const box = S.outbox; S.outbox = [];
    for (const x of box) {
      if (x.type === 'hit') {
        if (x.k === 'grant' && !this.isOwner(uid)) continue;
        if (!x.to || !this.ps[x.to]) continue;
        const fb = G.base(S, x.from);
        const h = Object.assign({}, x, { id: rid(), fromU: uid, fromN: x.fromN || S.pname || '?', fromB: fb ? str(fb.name, 24) : '' });
        delete h.type; delete h.from; h.at = num(h.at, S.t);
        this.queueHit(h);
      } else if (x.type === 'march') {
        const fb = G.base(S, x.from);
        if ((x.kind === 'atk' || x.kind === 'spy') && x.action !== 'sup' && x.action !== 'ship') this.pushIncoming(x.to, S.pname || '?', fb ? str(fb.name, 24) : '', x);
        this.store.set('marches/' + uid + '~' + x.mid, { to: x.to, fromU: uid, fromN: S.pname || '?', fromB: fb ? str(fb.name, 24) : '', fx: fb ? fb.xy[0] : 0, fy: fb ? fb.xy[1] : 0, kind: x.kind, action: x.action || null, tb: x.tb == null ? null : x.tb, tc: x.tc == null ? null : x.tc, t0: x.t0, t1: x.t1 });
      } else if (x.type === 'unmarch') {
        this.store.del('marches/' + uid + '~' + x.mid);
      } else if (x.type === 'ccvhit') {
        const d = this.store.col('ccv')[x.id];
        if (!d) continue;
        this.asUser(uid, () => {
          const xs = K.ccvState(d, nowS()), units = Object.assign({}, xs.units), cargo = Object.assign({}, xs.cargo);
          for (const u in x.defLoss || {}) units[u] = Math.max(0, (units[u] || 0) - Math.floor(num(x.defLoss[u], 0)));
          for (const g in x.lootG || {}) cargo[g] = Math.max(0, (cargo[g] || 0) - Math.floor(num(x.lootG[g], 0)));
          const myC = K.myClan(), C = this.store.col('clans');
          const hit = { uid, n: str(S.pname || '?', 20), cid: myC || null, tag: myC && C[myC] ? str(C[myC].tag, 6) : '', win: !!x.win, lootG: cleanG(x.lootG), pot: !!x.pot, t: nowS() };
          const hits = (Array.isArray(d.hits) ? d.hits : []).slice(-80).concat([hit]);
          this.store.set('ccv/' + x.id, Object.assign(clone(d), { units: cleanU(units), cargo: cleanG(cargo), hits, st: 'road', spd: xs.spd, t1: xs.t1 }));
        });
      }
    }
  }

  // ---------- housekeeping: clan caravans leave, arrive and pay out; the world victory clock
  async maint(T, force) {
    const ccv = this.store.col('ccv'), who = new Set();
    for (const id in ccv) {
      const d = ccv[id], x = K.ccvState(d, T);
      const members = Object.keys(this.store.col('members')).filter(u => this.store.col('members')[u].cid === d.cid && this.ps[u]);
      if (x.st !== d.st || (x.st === 'arrived' && !d.dlv)) { const u = members.includes(d.lead) ? d.lead : members[0]; if (u) who.add(u); }
      if (d.st === 'done' || d.st === 'cancel') {
        for (const u in d.contrib || {}) if (this.ps[u] && !(this.ps[u].ccvGot || {})[id]) who.add(u);
        for (const h of Array.isArray(d.hits) ? d.hits : []) if (h && this.ps[h.uid] && !(this.ps[h.uid].ccvPot || {})[id]) who.add(h.uid);
        if (T - num(d.fin, T) > 3 * 86400 && members[0]) who.add(members[0]);
      }
    }
    for (let round = 0; round < 3 && who.size; round++) {
      const list = [...who]; who.clear();
      for (const u of list) {
        const S = this.ps[u]; if (!S) continue;
        this.syncFor(u);
        this.asUser(u, () => { G.advance(S, T); if (K.ccvTick(S)) this.dirty.add(u); });
        this.dirty.add(u);
        await null; await null; await null;
        for (const id in ccv) { const d = ccv[id]; if (d.st === 'done' || d.st === 'cancel') for (const c in d.contrib || {}) if (this.ps[c] && !(this.ps[c].ccvGot || {})[id]) who.add(c); }
      }
    }
    if (force || T - this.lastMaint > MAINT_S - 5) {
      this.lastMaint = T;
      this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'maint', String(T));
      for (const u of this.spreadVillages(T)) this.refreshPub(u, this.ps[u]);   // the ones that had something on the road last time
      const C = this.store.col('clans');
      for (const cid in C) { const lead = C[cid].lead; if (this.ps[lead]) { this.asUser(lead, () => K.keepDom()); await null; await null; } }
    }
  }
  nextWake(T) {
    let t = T + MAINT_S;
    if (this.wc) for (const x of [this.wc.open, this.wc.end]) if (x > T && x < t) t = x;
    for (const uid in this.ps) { const x = this.nextX(uid); if (x !== null && x < t) t = x; }
    const h = this.nextHit(); if (h && h.at < t) t = h.at;
    for (const uid in this.subs) { const x = this.nextL(uid); if (x !== null && x < t) t = x; }
    for (const d of Object.values(this.store.col('ccv'))) {
      if (d.st === 'gather' && num(d.tg, 0) < t) t = num(d.tg, 0);
      if (d.st === 'road') { const x = K.ccvState(d, T); if (x.t1 < t) t = x.t1; }
    }
    return Math.max(T + 0.05, t);
  }
  async schedule(T) {
    const at = Math.round(this.nextWake(T) * 1000);
    if (this.alarmAt && Math.abs(this.alarmAt - at) < 20) return;
    this.alarmAt = at;
    try { await this.ctx.storage.setAlarm(at); } catch (e) { /* keep going */ }
  }
  // save and tell every phone that something of theirs changed
  finish(skip) {
    for (const uid of [...this.dirty]) {
      let S = this.ps[uid]; if (!S) continue;
      if (S.bandit && !G.myBases(S).length) { this.dropBandit(uid); continue; }   // its last village was taken
      if (this.wc && this.wc.respawn && S.pname && !S.bandit && !G.myBases(S).length && nowS() < this.wc.end) S = this.respawn(uid, S, nowS());   // Kervan Dünyası 2: start again elsewhere
      if (this.wc && !S.bandit && Math.floor(S.gems || 0) !== Math.floor(num(S.gsync, 0)) && !(this.gBusy && this.gBusy[uid])) this.gemsSync(uid);   // gems are shared with Kervan Dünyası 1
      if (this.subs[uid] && this.subs[uid].length) this.pnRun(uid, S);
      this.saveState(uid);
      this.refreshPub(uid, S);
      if (uid !== skip) this.sendUid(uid, { t: 's', S: this.outState(S) });
    }
    this.dirty.clear();
  }

  // ---------- shared list changes go to the phones that may see them
  onDoc(c, id, v, old) {
    if (GLOBAL_FEEDS.includes(c)) {
      this.sendAll({ t: 'f', f: c, id, v });
      if (c === 'members') { const u = id; for (const w of this.socketsOf(u)) { this.send(w, { t: 'F', f: 'chat', all: this.chatFeed(u) }); this.send(w, { t: 'F', f: 'forum', all: this.forumFeed(u) }); } }
      if (c === 'clans' && v && old && JSON.stringify(v.rg || {}) !== JSON.stringify(old.rg || {})) this.forumAll(id);   // rights changed: hidden sections may show or go
      return;
    }
    if (c === 'marches') { const to = (v || old || {}).to; if (to) this.sendUid(to, { t: 'f', f: 'marches', id, v }); return; }
    if (c === 'blocks') { this.sendUid(id, { t: 'f', f: 'blocks', id: 'me', v }); return; }
    if (c === 'reports') { for (const o of this.owners) this.sendUid(o, { t: 'f', f: 'reports', id, v }); return; }
    let m = /^mail\/([^/]+)\/m$/.exec(c);
    if (m) { this.sendUid(m[1], { t: 'f', f: 'mail', id, v }); if (v && !old && v.from && v.from !== m[1]) this.pushMail(m[1], v); return; }
    m = /^cforum\/([^/]+)\/x$/.exec(c);
    if (m) { const cid = m[1], M = this.store.col('members'); for (const u in M) if (M[u].cid === cid) this.sendUid(u, { t: 'f', f: 'forum', id, v: this.forumVis(cid, u, v || old) ? v : null }); return; }
    m = /^clanchat\/([^/]+)\/m$/.exec(c);
    if (m) { const cid = m[1], M = this.store.col('members'); for (const u in M) if (M[u].cid === cid) { this.sendUid(u, { t: 'f', f: 'chat', id, v }); if (v && !old && v.uid !== u) this.pushChat(u, v); } }
  }
  forumVis(cid, uid, v) {
    if (!v) return true;
    const col = this.store.col('cforum/' + cid + '/x'), sec = v.k === 's' ? v : (v.s && v.s !== 'gen' ? col[v.s] : null);
    if (!sec || !sec.h) return true;
    return K.forumSee(sec, uid);   // no asUser here: this can run in the middle of another player's action
  }
  forumFeed(uid) {
    const cid = this.clanOf(uid); if (!cid) return {};
    const col = this.store.col('cforum/' + cid + '/x'), o = {};
    for (const id in col) if (this.forumVis(cid, uid, col[id])) o[id] = col[id];
    return o;
  }
  forumAll(cid) { const M = this.store.col('members'); for (const u in M) if (M[u].cid === cid) for (const w of this.socketsOf(u)) this.send(w, { t: 'F', f: 'forum', all: this.forumFeed(u) }); }
  chatFeed(uid) {
    const cid = this.clanOf(uid); if (!cid) return {};
    const ch = this.store.col('clanchat/' + cid + '/m');
    const ids = Object.keys(ch).sort((a, b) => num(ch[a].t, 0) - num(ch[b].t, 0)).slice(-60), o = {};
    for (const id of ids) o[id] = ch[id];
    return o;
  }
  feedsFor(uid) {
    const f = { players: this.pubOut };
    for (const c of GLOBAL_FEEDS) f[c] = this.store.col(c);
    const mr = this.store.col('marches'); f.marches = {}; for (const id in mr) if (mr[id].to === uid) f.marches[id] = mr[id];
    f.mail = this.store.col('mail/' + uid + '/m');
    f.blocks = { me: this.store.get('blocks/' + uid) };
    f.chat = this.chatFeed(uid);
    f.forum = this.forumFeed(uid);
    if (this.isOwner(uid)) { const r = this.store.col('reports'), ids = Object.keys(r).sort((a, b) => num(r[b].t, 0) - num(r[a].t, 0)).slice(0, 100); f.reports = {}; for (const id of ids) f.reports[id] = r[id]; }
    f.me = { me: this.meDoc(uid) };
    return f;
  }

  // ---------- Kervan Dünyası 2
  w2count() { let n = 0; for (const u in this.ps) { const S = this.ps[u]; if (S && S.pname && !S.bandit) n++; } return n; }
  // every building at its top level and the stores full (a war world starts ready)
  maxify(b) {
    if (!b || !b.b) return;
    for (const k in D.B) if (D.B[k] && D.B[k].max) b.b[k] = D.B[k].max;
    b.bq = [];
    const cap = G.cap(b); b.res = [cap, cap, cap];
  }
  // a player of Kervan Dünyası 2 who lost every village starts again at an empty spot, with a short protection;
  // the name, ocak, gems, stats and reports stay
  respawn(uid, S, T) {
    for (const m of S.moves) if (m.pvp) this.store.del('marches/' + uid + '~' + m.id);
    for (const id of Object.keys(this.store.col('marches'))) if (this.store.col('marches')[id].to === uid) this.store.del('marches/' + id);
    let N = null;
    this.asUser(uid, () => { N = K.restartState(S, '', T); });
    for (const k of ['stats', 'achGot', 'reports', 'gemsPaid', 'days', 'w2re']) if (S[k] !== undefined) N[k] = clone(S[k]);
    N.gems = Math.floor(S.gems || 0); N.gsync = Math.floor(num(S.gsync, 0));
    N.prot = T + (this.wc.protRe || 1800);
    N.w2re = (N.w2re || 0) + 1;
    for (const b of G.myBases(N)) this.maxify(b);
    this.ps[uid] = N; this.noForts(N);
    this.dirty.add(uid);
    return N;
  }
  // ---------- gems are shared between the worlds: Kervan Dünyası 1 keeps every player's balance (a player with no
  // state there has it in the kv row 'gw'); Kervan Dünyası 2 keeps a copy (S.gems, and S.gsync = the balance there
  // at the last exchange) and sends each change there
  gwAll() {
    if (!this.gw) { const r = this.sql.exec("SELECT v FROM kv WHERE k = 'gw'").toArray()[0]; try { this.gw = JSON.parse(r ? r.v : '{}') || {}; } catch (e) { this.gw = {}; } }
    return this.gw;
  }
  gemsOp(uid, d) {
    d = Math.round(num(d, 0));
    const S = this.ps[uid];
    if (S && !S.bandit) {
      if (d) { S.gems = Math.max(0, Math.floor(S.gems || 0) + d); this.dirty.add(uid); this.finish(); }
      return Math.floor(S.gems || 0);
    }
    const w = this.gwAll(), g = Math.max(0, Math.floor(num(w[uid], G.START_GEMS)) + d);
    if (d || w[uid] === undefined) { w[uid] = g; this.kvSet('gw', w); }
    return g;
  }
  async gemsMain(uid, d) {
    const name = this.env.WORLD_NAME || 'world1';
    if (!this.env.WORLD) return null;
    try {
      const res = await this.env.WORLD.get(this.env.WORLD.idFromName(name)).fetch('https://world/gems', { method: 'POST', headers: { 'x-world': name, 'content-type': 'application/json' }, body: JSON.stringify({ uid, d }) });
      const j = await res.json();
      return j && typeof j.g === 'number' ? j.g : null;
    } catch (e) { return null; } finally { this.bind(); }
  }
  async gemsSync(uid, quiet) {
    if (!this.wc || !this.ps[uid]) return;
    this.gBusy = this.gBusy || {}; this.gAgain = this.gAgain || {};
    if (this.gBusy[uid]) { this.gAgain[uid] = 1; return; }
    this.gBusy[uid] = 1;
    try {
      const S = this.ps[uid], sent = Math.floor(S.gems || 0), d = sent - Math.floor(num(S.gsync, 0));
      const g = await this.gemsMain(uid, d);
      const S2 = this.ps[uid];
      if (g !== null && S2) {
        const now = Math.floor(S2.gems || 0), v = Math.max(0, g + now - sent);
        const ch = v !== now || S2.gsync !== g;
        S2.gsync = g; S2.gems = v;
        if (ch) { this.dirty.add(uid); if (!quiet) this.finish(); }
      }
    } finally {
      delete this.gBusy[uid];
      if (this.gAgain[uid]) { delete this.gAgain[uid]; this.gemsSync(uid); }
    }
  }
  // ---------- the lobby of Kervan Dünyası 2 (before it opens): pre-registration, ocaks formed in advance, and the
  // ocak and player ads with their replies. Kept as one JSON row in kv.
  lobAll() {
    const L = this.lob && typeof this.lob === 'object' ? this.lob : {};
    L.regs = isObj(L.regs) ? L.regs : {}; L.clans = isObj(L.clans) ? L.clans : {}; L.ads = isObj(L.ads) ? L.ads : {};
    this.lob = L; return L;
  }
  lobSave() { this.kvSet('lobby', this.lob); }
  lobClanOf(uid) { const r = this.lobAll().regs[uid]; return r && r.cid && this.lob.clans[r.cid] ? r.cid : null; }
  lobMembers(cid) { const L = this.lobAll(); return Object.keys(L.regs).filter(u => L.regs[u].cid === cid).sort((a, b) => num(L.regs[a].jt, 0) - num(L.regs[b].jt, 0)); }
  lobLeave(uid) {
    const L = this.lobAll(), r = L.regs[uid], cid = r && r.cid, c = cid && L.clans[cid];
    if (!r || !c) { if (r) delete r.cid; return; }
    delete r.cid; delete r.jt;
    if (c.lead === uid) {
      const rest = this.lobMembers(cid);
      if (rest.length) c.lead = rest[0];
      else { delete L.clans[cid]; for (const id in L.ads) if (L.ads[id].cid === cid) delete L.ads[id]; for (const u in L.regs) { const x = L.regs[u]; if (x.req) delete x.req[cid]; if (x.inv) delete x.inv[cid]; } }
    }
  }
  lobPub(me) {
    const L = this.lobAll(), pl = [], cl = [], ads = [];
    for (const u in L.regs) { const r = L.regs[u]; pl.push({ u, n: r.n, av: r.av || '', c: r.cid || null, t: num(r.t, 0) }); }
    for (const cid in L.clans) { const c = L.clans[cid]; cl.push({ id: cid, n: c.n, tag: c.tag, lead: c.lead, t: num(c.t, 0), m: this.lobMembers(cid) }); }
    for (const id in L.ads) { const a = L.ads[id]; ads.push({ id, k: a.k, u: a.u, c: a.cid || null, tx: a.tx, t: num(a.t, 0), re: (a.re || []).map(x => ({ u: x.u, tx: x.tx, t: num(x.t, 0), ap: x.ap ? 1 : undefined })) }); }
    pl.sort((a, b) => a.t - b.t); cl.sort((a, b) => a.t - b.t); ads.sort((a, b) => b.t - a.t);
    const o = { pl, cl, ads };
    if (me && L.regs[me]) { const r = L.regs[me]; o.me = { u: me, n: r.n, av: r.av || '', c: r.cid || null, req: Object.keys(r.req || {}), inv: Object.keys(r.inv || {}) }; }
    if (me) { const c = this.lobClanOf(me); if (c && L.clans[c].lead === me) o.reqs = Object.keys(L.regs).filter(u => L.regs[u].req && L.regs[u].req[c]).map(u => ({ u, t: num(L.regs[u].req[c], 0) })); }
    return o;
  }
  lobOp(uid, m, T) {
    const L = this.lobAll(), me = L.regs[uid], op = str(m.op, 12), clean = x => (KS ? KS.clean(x) : x);
    const txt = (x, n) => clean(str(x, n).replace(/\s+$/, ''));
    if (T >= this.wc.open && op !== 'unad' && op !== 'unre') return { ok: false, err: 'w2open' };
    const lead = () => { const c = this.lobClanOf(uid); return c && L.clans[c].lead === uid ? c : null; };
    if (op === 'reg') {
      const n = str(m.n, 20).trim(), av = str(m.av || '', 20);
      if (!K.nameOk(n)) return { ok: false, err: 'pname' };
      if (KS && KS.bad(n)) return { ok: false, err: 'pbad' };
      if (Object.keys(L.regs).some(u => u !== uid && L.regs[u].n.toLowerCase() === n.toLowerCase())) return { ok: false, err: 'ptaken' };
      if (!me && Object.keys(L.regs).length >= this.wc.max) return { ok: false, err: 'w2full' };
      if (me) { me.n = n; me.av = av; } else L.regs[uid] = { n, av, t: T };
      return { ok: true };
    }
    if (!me) return { ok: false, err: 'w2noreg' };
    if (op === 'unreg') {
      this.lobLeave(uid);
      for (const id in L.ads) { const a = L.ads[id]; if (a.u === uid && a.k === 'p') delete L.ads[id]; }
      delete L.regs[uid];
      return { ok: true };
    }
    if (op === 'mkclan') {
      const n = str(m.n, 30).trim(), tag = str(m.tag, 8).trim().toUpperCase();
      if (this.lobClanOf(uid)) return { ok: false, err: 'inclan' };
      if (n.length < 3 || n.length > 24 || (KS && KS.bad(n))) return { ok: false, err: 'cname' };
      if (!K.tagOk(tag) || (KS && KS.bad(tag))) return { ok: false, err: 'ctag' };
      if (Object.values(L.clans).some(c => c.tag.toUpperCase() === tag || c.n.toLowerCase() === n.toLowerCase())) return { ok: false, err: 'ctaken' };
      let cid; do cid = 'lc' + Math.random().toString(36).slice(2, 8); while (L.clans[cid]);
      L.clans[cid] = { n, tag, lead: uid, t: T };
      me.cid = cid; me.jt = T; me.req = {}; me.inv = {};
      return { ok: true, cid };
    }
    if (op === 'apply' || op === 'unapply') {
      const cid = str(m.cid, 20); if (!L.clans[cid]) return { ok: false, err: 'gone' };
      if (op === 'apply' && this.lobClanOf(uid)) return { ok: false, err: 'inclan' };
      me.req = isObj(me.req) ? me.req : {};
      if (op === 'apply') { if (Object.keys(me.req).length >= 5 && !me.req[cid]) return { ok: false, err: 'w2reqMax' }; me.req[cid] = T; } else delete me.req[cid];
      return { ok: true };
    }
    if (op === 'accept' || op === 'reject' || op === 'kick' || op === 'invite' || op === 'uninv' || op === 'mklead') {
      const cid = lead(); if (!cid) return { ok: false, err: 'notlead' };
      const v = str(m.u, 60), r = L.regs[v]; if (!r || v === uid) return { ok: false, err: 'gone' };
      if (op === 'accept') {
        if (!r.req || !r.req[cid]) return { ok: false, err: 'gone' };
        if (this.lobClanOf(v)) { delete r.req[cid]; return { ok: false, err: 'inclan' }; }
        r.cid = cid; r.jt = T; r.req = {}; r.inv = {};
      } else if (op === 'reject') { if (r.req) delete r.req[cid]; }
      else if (op === 'kick') { if (r.cid !== cid) return { ok: false, err: 'gone' }; delete r.cid; delete r.jt; }
      else if (op === 'mklead') { if (r.cid !== cid) return { ok: false, err: 'gone' }; L.clans[cid].lead = v; }
      else if (op === 'invite') { if (this.lobClanOf(v)) return { ok: false, err: 'inclan' }; r.inv = isObj(r.inv) ? r.inv : {}; r.inv[cid] = T; }
      else if (r.inv) delete r.inv[cid];
      return { ok: true };
    }
    if (op === 'join' || op === 'decline') {
      const cid = str(m.cid, 20);
      if (!L.clans[cid] || !me.inv || !me.inv[cid]) return { ok: false, err: 'gone' };
      if (op === 'decline') { delete me.inv[cid]; return { ok: true }; }
      if (this.lobClanOf(uid)) return { ok: false, err: 'inclan' };
      me.cid = cid; me.jt = T; me.req = {}; me.inv = {};
      return { ok: true };
    }
    if (op === 'leave') { this.lobLeave(uid); return { ok: true }; }
    if (op === 'ad') {
      const k = m.k === 'c' ? 'c' : 'p', tx = txt(m.tx, 600);
      if (tx.trim().length < 3) return { ok: false, err: 'w2adShort' };
      const cid = k === 'c' ? lead() : null;
      if (k === 'c' && !cid) return { ok: false, err: 'notlead' };
      let id = Object.keys(L.ads).find(x => L.ads[x].k === k && (k === 'c' ? L.ads[x].cid === cid : L.ads[x].u === uid));
      if (!id) { if (Object.keys(L.ads).length >= 200) return { ok: false, err: 'w2adMax' }; do id = 'la' + Math.random().toString(36).slice(2, 8); while (L.ads[id]); L.ads[id] = { k, u: uid, cid: cid || undefined, t: T, re: [] }; }
      Object.assign(L.ads[id], { tx, u: uid, t: T });
      return { ok: true, id };
    }
    const a = L.ads[str(m.id, 20)];
    if (op === 'unad') {
      if (!a) return { ok: false, err: 'gone' };
      const mine = a.u === uid || (a.k === 'c' && lead() === a.cid);
      if (!mine && !this.isOwner(uid)) return { ok: false, err: 'gone' };
      delete L.ads[str(m.id, 20)];
      return { ok: true };
    }
    if (op === 'reply') {
      if (!a) return { ok: false, err: 'gone' };
      const tx = txt(m.tx, 300); if (tx.trim().length < 1) return { ok: false, err: 'w2adShort' };
      a.re = Array.isArray(a.re) ? a.re : [];
      if (a.re.length >= 100) a.re.shift();
      const ap = !!m.ap && a.k === 'c' && a.cid && L.clans[a.cid] && !this.lobClanOf(uid);
      if (ap) { me.req = isObj(me.req) ? me.req : {}; me.req[a.cid] = T; }
      a.re.push({ u: uid, tx, t: T, ap: ap ? 1 : undefined });
      return { ok: true };
    }
    if (op === 'unre') {
      if (!a || !Array.isArray(a.re)) return { ok: false, err: 'gone' };
      const i = Math.floor(num(m.i, -1)), x = a.re[i];
      if (!x || (x.u !== uid && !this.isOwner(uid))) return { ok: false, err: 'gone' };
      a.re.splice(i, 1);
      return { ok: true };
    }
    return { ok: false, err: 'bad' };
  }
  async authOf(req) {
    const h = req.headers.get('authorization') || '', tok = h.replace(/^Bearer\s+/i, '');
    if (!tok) return null;
    if (this.env.TEST === '1' && /^test:[A-Za-z0-9_-]{1,40}$/.test(tok)) return tok.slice(5);
    const u = await verifyToken(tok, this.project);
    this.bind();
    return typeof u === 'string' ? u : null;
  }
  async lobby(req) {
    if (!this.wc || req.method !== 'POST') return jsonRes({ ok: false, err: 'bad' }, 400);
    const uid = await this.authOf(req);
    if (!uid) return jsonRes({ ok: false, err: 'auth' }, 401);
    let m; try { m = JSON.parse(await req.text()); } catch (e) { m = null; }
    this.bind();
    if (!isObj(m)) return jsonRes({ ok: false, err: 'bad' }, 400);
    const k = 'l' + uid, now = Date.now(); this.lobRate = this.lobRate || {};
    if (m.op !== 'get') { if (now - num(this.lobRate[k], 0) < 300) return jsonRes({ ok: false, err: 'slow' }, 429); this.lobRate[k] = now; }
    let res = { ok: true };
    if (m.op !== 'get') { res = this.lobOp(uid, m, nowS()); if (res.ok) this.lobSave(); }
    res.lob = this.lobPub(uid);
    if (!this.alarmAt) { await this.schedule(nowS()); this.bind(); }   // the clock that opens the world
    return jsonRes(res);
  }
  // ---------- what the world picker shows: status, numbers, the leaders and (in Kervan Dünyası 2) the lobby
  rankNow() {
    const pl = [], byClan = {}, M = this.store.col('members'), C = this.store.col('clans');
    for (const u in this.pubs) {
      const p = this.pubs[u]; if (!p || p.bd || /^hd/.test(u) || u === FORT_ID) continue;   // every real player, as in the game's own ranking
      const S = this.ps[u]; if (!S || S.bandit || !S.pname) continue;
      const rs = p.rs || {}, v = (p.bases || []).length, cid = M[u] && M[u].cid && C[M[u].cid] ? M[u].cid : null;
      const x = { u, n: p.n, av: p.av || '', pts: num(p.pts, 0), v, oa: num(rs.oa, 0), od: num(rs.od, 0), os: num(rs.os, 0), c: cid };
      pl.push(x);
      if (cid) { const c = byClan[cid] = byClan[cid] || { id: cid, n: str(C[cid].n, 30), tag: str(C[cid].tag, 8), pts: 0, v: 0, m: 0 }; c.pts += x.pts; c.v += v; c.m++; }
    }
    const w2 = !!this.wc, key = (a, b) => (w2 ? b.v - a.v || b.pts - a.pts : b.pts - a.pts);
    const top = (arr, f) => arr.slice().sort((a, b) => b[f] - a[f] || b.pts - a.pts).slice(0, 3).filter(x => x[f] > 0).map(x => ({ u: x.u, n: x.n, av: x.av, val: x[f] }));
    return {
      n: pl.length,
      pl: pl.slice().sort(key).slice(0, 3).map(x => ({ u: x.u, n: x.n, av: x.av, pts: x.pts, v: x.v, c: x.c ? byClan[x.c].tag : '' })),
      cl: Object.values(byClan).sort(key).slice(0, 3),
      clans: Object.keys(byClan).length,
      oa: top(pl, 'oa'), od: top(pl, 'od'), os: top(pl, 'os')
    };
  }
  async info(url) {
    if (this.wc && !this.alarmAt) { await this.schedule(nowS()); this.bind(); }   // the clock that opens and ends the world
    const T = nowS();
    const o = { ok: true, now: T, no: this.wc ? this.wc.no : 1 };
    if (this.wc) {
      Object.assign(o, { open: this.wc.open, end: this.wc.end, max: this.wc.max, st: T < this.wc.open ? 'pre' : T < this.wc.end && !(this.w2 && this.w2.ended) ? 'open' : 'ended' });
      if (this.w2 && this.w2.res) o.res = this.w2.res;
    } else o.st = 'open';
    o.top = o.st === 'pre' ? null : this.rankNow();
    if (o.st === 'pre') { const L = this.lobAll(); o.regs = Object.keys(L.regs).length; o.clans = Object.keys(L.clans).length; }
    return jsonRes(o);
  }
  async infoMe(req) {
    const uid = await this.authOf(req);
    const S = uid ? this.ps[uid] : null;
    const o = { ok: true, has: !!(S && S.pname && !S.bandit), n: S && S.pname ? S.pname : null };
    if (S && S.pname) {
      o.v = G.myBases(S).length; o.av = str(S.av || '', 20); o.pts = this.pubs[uid] ? num(this.pubs[uid].pts, 0) : 0;
      const cid = this.clanOf(uid), c = cid ? this.store.col('clans')[cid] : null; if (c) o.tag = str(c.tag, 8);
      o.home = (G.myBases(S)[0] || {}).name || '';
    }
    if (this.wc && uid) { const r = this.lobAll().regs[uid]; o.reg = !!r; }
    return jsonRes(o);
  }
  // ---------- Kervan Dünyası 2 opens and ends on its own clock
  async w2tick(T) {
    const w = this.w2 = this.w2 || {};
    if (T >= this.wc.open && !w.opened) await this.w2open(T);
    if (T >= this.wc.end && !w.ended) this.w2end(T);
  }
  async w2open(T) {
    const L = this.lobAll(), w = this.w2;
    w.opened = T; this.kvSet('w2', w);
    const regs = Object.keys(L.regs).sort((a, b) => num(L.regs[a].t, 0) - num(L.regs[b].t, 0)).slice(0, this.wc.max);
    // ocaks first (the leader's village is placed, then the members near it), then players with no ocak
    const order = [], seen = new Set();
    for (const cid of Object.keys(L.clans).sort((a, b) => num(L.clans[a].t, 0) - num(L.clans[b].t, 0))) {
      const mem = this.lobMembers(cid).filter(u => regs.includes(u)); if (!mem.length) continue;
      const lead = mem.includes(L.clans[cid].lead) ? L.clans[cid].lead : mem[0];
      for (const u of [lead, ...mem.filter(x => x !== lead)]) { order.push([u, cid, u === lead]); seen.add(u); }
    }
    for (const u of regs) if (!seen.has(u)) order.push([u, null, false]);
    const home = {}, made = {};
    for (const [u, cid, isLead] of order) {
      const r = L.regs[u];
      if (this.ps[u] && this.ps[u].pname) continue;   // already in (should not happen before the opening)
      const S = G.newGame(T, {}); S.gems = 0; S.gsync = 0; S.av = r.av || ''; this.ps[u] = S;
      let res = null;
      let name = r.n; if (Object.keys(this.pubs).some(x => x !== u && this.pubs[x] && String(this.pubs[x].n || '').toLowerCase() === name.toLowerCase())) name = (name.slice(0, 13) + Math.floor(Math.random() * 90 + 10));
      res = await this.asUser(u, () => K.join(S, name));
      this.bind();
      if (!res || !res.ok) { delete this.ps[u]; continue; }
      const b = G.myBases(S)[0];
      if (cid && !isLead && home[cid]) { let p = null; this.asUser(u, () => { p = K.spotNear(S, home[cid], G.ZONE[0], G.ZONE[1]); }); if (p) b.xy = p.slice(); }
      if (cid && isLead) home[cid] = b.xy.slice();
      for (const x of G.myBases(S)) this.maxify(x);
      S.prot = T + (this.wc.prot0 || 3600);
      this.refreshPub(u, S, true); this.dirty.add(u);
      if (cid) {
        const c = L.clans[cid];
        if (!made[cid]) { made[cid] = 1; this.store.set('clans/' + cid, { n: c.n, tag: c.tag, d: '', lead: u, open: true, t: T }); }
        this.store.set('members/' + u, { cid, t: T });
      }
    }
    // the rest of the 50 places are bandit villages
    this.w2fill(T);
    this.finish();
    for (const u in this.ps) this.refreshPub(u, this.ps[u]);
    this.kvSet('w2', w);
  }
  w2fill(T) {
    const forts = this.ps[FORT_ID] ? G.myBases(this.ps[FORT_ID]).length : 0;
    let n = Math.max(0, this.wc.max - this.w2count() - forts);
    if (!n) return;
    const B = G.newGame(T, {});
    Object.assign(B, { bandit: 1, pname: 'Haydutlar', prot: 0, gems: 0, inv: { tele: 0, sc: {} }, cvs: [], moves: [], reports: [], quest: 99, nextSpawn: T + 1e9, nextRaid: T + 1e9 });
    const id = 'hdw2fill';
    const proto = G.myBases(B)[0]; B.bases = [];
    this.ps[id] = B; B.pname = 'Haydutlar';
    for (let i = 0; i < n; i++) {
      let p = null; this.asUser(id, () => { p = K.findSpot(B, proto.xy); });
      if (!p) break;
      const c = clone(proto); c.id = 'w2b' + i; c.xy = p.slice(); c.units = {}; c.sup = []; c.bq = []; c.rq = G.EMPTYRQ(); c.name = ''; c.loy = 100;
      B.bases.push(c); B.cur = B.bases[0].id;
      this.refreshPub(id, B, true);
    }
    if (!B.bases.length) { delete this.ps[id]; return; }
    this.dirty.add(id);
  }
  w2end(T) {
    const w = this.w2; w.ended = T;
    const r = this.rankNow();
    const all = [];
    for (const u in this.ps) { const S = this.ps[u]; if (S && S.pname && !S.bandit) all.push({ u, n: S.pname, v: G.myBases(S).length, pts: (this.pubs[u] && this.pubs[u].pts) || 0 }); }
    all.sort((a, b) => b.v - a.v || b.pts - a.pts);
    w.res = { win: all[0] || null, top: r };
    this.kvSet('w2', w);
    this.sendAll({ t: 'w2end', res: w.res });
  }

  // ---------- requests
  async fetch(req) {
    const url = new URL(req.url), wn = req.headers.get('x-world');
    if (wn && wn !== this.wname) { this.wname = str(wn, 40); this.kvSet('wname', this.wname); this.wc = wcfgFor(this.wname, this.env); }
    this.bind();
    if (url.pathname === '/pause') return this.pause();
    if (url.pathname === '/info') return this.info(url);
    if (url.pathname === '/me') return this.infoMe(req);
    if (url.pathname === '/lobby') return this.lobby(req);
    if (url.pathname === '/vapid') {   // Kervan Dünyası 2 asking for the notification keys (the worker never forwards this path)
      if (this.wc) return new Response('', { status: 400 });
      await this.vapid(); this.bind();
      const r = this.sql.exec("SELECT v FROM kv WHERE k = 'vapid'").toArray()[0];
      return new Response(r ? r.v : '', { status: r ? 200 : 404 });
    }
    if (url.pathname === '/gems') {   // Kervan Dünyası 2 asking the main world (the worker never forwards this path)
      if (this.wc) return jsonRes({ ok: false }, 400);
      let m; try { m = JSON.parse(await req.text()); } catch (e) { m = null; }
      this.bind();
      if (!isObj(m) || typeof m.uid !== 'string' || !m.uid) return jsonRes({ ok: false }, 400);
      return jsonRes({ ok: true, g: this.gemsOp(str(m.uid, 128), m.d) });
    }
    if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('expected websocket', { status: 426 });
    const pair = new WebSocketPair(), client = pair[0], server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ ip: str(req.headers.get('x-ip') || '', 64), uid: null });
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, data) {
    if (typeof data !== 'string' || this.paused) return;
    this.bind();
    (this.wsSeen = this.wsSeen || new WeakMap()).set(ws, Date.now());   // the line is alive (see online())
    if (data === 'ping') { this.send(ws, 'pong'); return; }
    if (data.length > 64000) return;
    let m; try { m = JSON.parse(data); } catch (e) { return; }
    if (!isObj(m)) return;
    const a = this.att(ws);
    if (m.t === 'hello') { if (!this.pausing) this.pausing = this.pauseOld(); return this.hello(ws, a, m); }
    if (!a.uid) return;
    if (!this.rate(ws)) { if (m.t === 'c') this.send(ws, { t: 'r', id: m.id, res: { ok: false, err: 'slow' } }); return; }
    if (m.t === 'vis') { a.hid = !!m.h; ws.serializeAttachment(a); return; }
    if (m.t === 'c') return this.cmd(ws, a.uid, m);
  }
  // a world that a new one replaced (the owner chose to delete it): stop its clock, send its phones away and delete
  // everything it kept, so no old player data stays stored. Only the new world calls this (the worker never forwards this path).
  async pause() {
    this.paused = true;
    try { await this.ctx.storage.deleteAlarm(); } catch (e) { /* none set */ }
    this.alarmAt = 0;
    for (const ws of this.ctx.getWebSockets ? this.ctx.getWebSockets() : []) { try { ws.close(4003, 'moved'); } catch (e) { /* gone */ } }
    await this.ctx.storage.deleteAll();
    this.ps = {}; this.pubs = {}; this.subs = {}; this.hq = []; this.ips = {}; this.dirty = new Set();
    return new Response('paused', { status: 200 });
  }
  // the new world asks each old one (wrangler var OLD_WORLDS) to stop and delete its data, and remembers which ones did
  async pauseOld() {
    if (this.wc) return;   // only Kervan Dünyası 1 replaces the worlds before it
    const names = String(this.env.OLD_WORLDS || '').split(',').map(x => x.trim()).filter(x => x && x !== (this.env.WORLD_NAME || 'world1'));
    if (!names.length || !this.env.WORLD) return;
    const r = this.sql.exec("SELECT v FROM kv WHERE k = 'paused'").toArray()[0];
    let done = []; try { done = JSON.parse(r ? r.v : '[]'); } catch (e) { /* none */ }
    for (const n of names) {
      if (done.includes(n)) continue;
      try {
        const res = await this.env.WORLD.get(this.env.WORLD.idFromName(n)).fetch('https://world/pause', { method: 'POST' });
        if (res.status === 200) { done.push(n); this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'paused', JSON.stringify(done)); }
      } catch (e) { this.pausing = null; /* tried again next time */ }
    }
  }
  async webSocketClose(ws) { if (this.rates) this.rates.delete(ws); try { ws.close(); } catch (e) { /* gone */ } }
  async webSocketError() {}
  rate(ws) {
    this.rates = this.rates || new Map();
    const T = Date.now(), r = this.rates.get(ws) || { n: 0, t: T };
    if (T - r.t > 4000) { r.n = 0; r.t = T; }
    r.n++; this.rates.set(ws, r);
    return r.n <= 120;
  }
  async alarm() {
    this.alarmAt = 0;
    if (this.paused) return;
    this.bind();
    if (!this.pausing) this.pausing = this.pauseOld();
    const T = nowS();
    if (this.wc) await this.w2tick(T);
    this.bind();
    this.runUntil(T);
    await this.maint(T);
    this.bind();
    this.runUntil(nowS());
    // players who want notifications: settle their own buildings, training and caravans on time, so the news goes out then
    for (const uid in this.subs) { const t = this.nextL(uid); if (t !== null && t <= T + 0.5) this.advanceHeld(uid, T); }
    this.finish();
    await this.schedule(nowS());
    await this.flushPush();
  }

  async hello(ws, a, m) {
    let uid = null;
    const tok = String(m.tok || '');
    if (this.env.TEST === '1' && /^test:[A-Za-z0-9_-]{1,40}$/.test(tok)) uid = tok.slice(5);
    else uid = await verifyToken(tok, this.project);
    this.bind();
    if (uid && uid.retry) { this.send(ws, { t: 'auth', ok: false, retry: true }); try { ws.close(4002, 'retry'); } catch (e) { /* gone */ } return; }
    if (!uid) { this.send(ws, { t: 'auth', ok: false }); try { ws.close(4001, 'auth'); } catch (e) { /* gone */ } return; }
    if (this.env.TEST === '1' && typeof m.ip === 'string') a.ip = str(m.ip, 64);
    a.uid = uid; ws.serializeAttachment(a);
    this.noteIp(uid, a.ip);
    const T = nowS();
    if (this.wc && T >= this.wc.open && !(this.w2 && this.w2.opened)) { await this.w2tick(T); this.bind(); }   // the opening may come just before its alarm
    if (this.wc && !this.ps[uid]) {   // Kervan Dünyası 2: not before it opens, and not once it is full or over
      const why = T < this.wc.open ? 'w2pre' : T >= this.wc.end ? 'w2ended' : this.w2count() >= this.wc.max ? 'w2full' : null;
      if (why) { this.send(ws, { t: 'closed', why, open: this.wc.open, end: this.wc.end }); try { ws.close(4004, why); } catch (e) { /* gone */ } return; }
    }
    this.runUntil(T);
    let S = this.ps[uid], fresh = false;
    if (!S) {
      S = G.newGame(T, {}); S.gems = G.START_GEMS; this.ps[uid] = S; fresh = true;
      if (this.wc) { S.gems = 0; S.gsync = 0; }   // Kervan Dünyası 2: the balance comes from Kervan Dünyası 1 (gemsSync below)
      else { const w = this.gwAll(); if (w[uid] !== undefined) { S.gems = Math.max(0, Math.floor(num(w[uid], G.START_GEMS))); delete w[uid]; this.kvSet('gw', w); } }   // gems used in Kervan Dünyası 2 before
    }
    if (this.wc) { await this.gemsSync(uid, true); this.bind(); S = this.ps[uid]; }
    const dk = K.dayKey(T); if (S.dayK !== dk) { S.dayK = dk; S.days = (S.days || 0) + 1; }
    if (this.isOwner(uid)) S.admin = true;
    S.seenT = T;
    this.syncFor(uid);
    this.asUser(uid, () => G.advance(S, T));
    this.ensureSide(S);
    this.flushOutbox(uid, S);
    this.dirty.add(uid);
    this.finish(uid);
    const vk = await this.vapid();
    this.bind();
    this.send(ws, { t: 'welcome', uid, now: T, owner: this.isOwner(uid), fresh, v: VERSION, S: this.outState(S), feeds: this.feedsFor(uid), vapid: vk ? vk.pub : null, push: this.pushInfo(uid), wc: this.wc, w2: this.w2 });
    await this.schedule(nowS());
    await this.flushPush();
  }

  async cmd(ws, uid, m) {
    const fn = String(m.fn || ''), args = Array.isArray(m.a) ? m.a : [];
    let res;
    const T = nowS();
    try {
      this.runUntil(T);
      const S = this.ps[uid]; if (!S) throw { bad: true };
      if (this.wc && T >= this.wc.end && !/^(P\.set|N\.set|F\.do|S\.delete|A\.\w+|K\.(say|sendDM|report|block|unblock|markRead))$/.test(fn)) throw { err: 'w2ended' };   // the war is over: the world only shows how it ended
      if (this.wc && fn === 'K.join' && !S.pname && this.w2count() >= this.wc.max) throw { err: 'w2full' };
      if (T - num(S.seenT, 0) > 60) S.seenT = T;
      this.syncFor(uid);
      this.asUser(uid, () => G.advance(S, T));
      if (fn.startsWith('G.') && GCMD[fn.slice(2)]) {
        const name = fn.slice(2), spec = GCMD[name];
        const xs = spec.map((ty, i) => argOf(ty, args[i], S, T));
        res = this.asUser(uid, () => G[name](S, ...xs));
      } else if (fn.startsWith('K.') && KCMD[fn.slice(2)]) {
        const name = fn.slice(2), spec = KCMD[name];
        if (KOWNER[name] && !this.isOwner(uid)) throw { bad: true };
        const xs = spec.map((ty, i) => argOf(ty, args[i], S, T));
        if (name === 'acceptOffer') { const o = this.store.col('offers')[xs[1]]; if (o && this.sameIp(uid, o.uid)) throw { err: 'sameip' }; }
        if (name === 'sendDM' && !this.ps[xs[1]]) throw { err: 'noPlayer' };
        spec.forEach((ty, i) => { if (ty === 'uid' && this.ps[xs[i]] && this.ps[xs[i]].bandit) throw { err: 'noPlayer' }; });   // the bandits are nobody to write to or invite
        if (THROTTLE[name]) { this.fnAt = this.fnAt || {}; const k = uid + ':' + name, last = this.fnAt[k] || []; const Tn = Date.now(); const keep = last.filter(x => Tn - x < THROTTLE[name][1] * 1000); if (keep.length >= THROTTLE[name][0]) throw { err: 'slow' }; keep.push(Tn); this.fnAt[k] = keep; }
        const first = name === 'join' && !S.pname;
        res = await this.asUser(uid, () => K[name](...xs));
        await null; await null;
        if (first && res && res.ok && this.wc && this.wc.maxb) { for (const b of G.myBases(S)) this.maxify(b); }   // Kervan Dünyası 2: every building at its top level
      } else if (fn === 'P.set') res = this.prefs(uid, S, args[0]);
      else if (fn === 'N.set') res = this.notifSet(uid, S, args[0]);
      else if (fn === 'F.do') res = this.friendDo(uid, S, args[0], args[1]);
      else if (fn === 'S.reset') res = await this.reset(uid, S, T, args[0]);
      else if (fn === 'S.delete') res = await this.deleteAccount(uid);
      else if (fn === 'A.self') res = this.adminSelf(uid, S, args[0], T, args[1]);
      else if (fn === 'A.grant') res = this.adminGrant(uid, S, args[0], args[1], args[2], args[3]);
      else if (fn === 'A.ipok') res = this.adminIpOk(uid, args[0], args[1], !!args[2]);
      else if (fn === 'A.del') res = await this.adminDelete(uid, args[0]);
      else throw { bad: true };
      this.bind();
      if (this.ps[uid]) { this.ensureSide(this.ps[uid]); this.flushOutbox(uid, this.ps[uid]); }
    } catch (e) {
      res = { ok: false, err: e && e.err ? e.err : e && e.bad ? 'bad' : 'server' };
      if (!(e && (e.err || e.bad)) && globalThis.console) console.log('cmd error', fn, e && e.stack ? e.stack : e);
    }
    this.dirty.add(uid);
    this.runUntil(nowS());
    this.finish(uid);
    let out; try { out = JSON.parse(JSON.stringify(res == null ? { ok: true } : res)); } catch (e) { out = { ok: true }; }
    this.send(ws, { t: 'r', id: m.id, res: out, S: this.outState(this.ps[uid]) });
    await this.schedule(nowS());
    await this.flushPush();
  }

  // ---------- phone notifications (web push): the phone's subscription, the player's choices, and the news itself
  async vapid() {
    if (this.vapidK || !globalThis.KPUSH) return this.vapidK;
    if (this.wc && this.env.WORLD) {   // Kervan Dünyası 2 signs notifications with the main world's keys, so one phone subscription serves both
      try {
        const name = this.env.WORLD_NAME || 'world1', r = await this.env.WORLD.get(this.env.WORLD.idFromName(name)).fetch('https://world/vapid', { method: 'POST', headers: { 'x-world': name } });
        const v = await r.text(); if (r.status === 200 && v) this.kvSet('vapid', v);
      } catch (e) { /* its own keys until the next try */ } finally { this.bind(); }
    }
    try {
      this.vapidK = await KPUSH.keys(() => { const r = this.sql.exec('SELECT v FROM kv WHERE k = ?', 'vapid').toArray()[0]; return r ? r.v : null; },
        v => this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'vapid', v));
    } catch (e) { this.vapidK = null; }
    return this.vapidK;
  }
  pushInfo(uid) { const S = this.ps[uid], L = this.subs[uid] || []; return { n: L.length, eps: L.map(x => x.ep.slice(-24)), res: L.map(x => this.pushRes[x.ep] || null), np: (S && S.np) || {} }; }
  dropSub(uid, ep) {
    if (this.subs[uid]) this.subs[uid] = this.subs[uid].filter(x => x.ep !== ep);
    if (this.subs[uid] && !this.subs[uid].length) delete this.subs[uid];
    this.sql.exec('DELETE FROM push WHERE ep = ?', ep);
  }
  // ---------- friends: a request the other player accepts; friends see whether the other is in the game right now
  frOf(S) { const f = S.fr = isObj(S.fr) ? S.fr : {}; for (const k of ['f', 'i', 'o']) f[k] = Array.isArray(f[k]) ? f[k].filter(x => typeof x === 'string').slice(0, 300) : []; return f; }
  friendDo(uid, S, op, x) {
    const me = this.frOf(S), drop = (a, v) => { const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); };
    if (op === 'list') {
      const row = u => { const P = this.ps[u]; return P && P.pname ? { u, n: P.pname, on: this.online(u) ? 1 : 0, seen: num(P.seenT, 0) } : null; };
      return { ok: true, f: me.f.map(row).filter(Boolean), i: me.i.map(row).filter(Boolean).map(r => ({ u: r.u, n: r.n })), o: me.o.map(row).filter(Boolean).map(r => ({ u: r.u, n: r.n })) };
    }
    let v = typeof x === 'string' ? x.trim().slice(0, 64) : '';
    if (op === 'req' && v && !this.ps[v]) { const lo = v.toLowerCase(); v = Object.keys(this.ps).find(u => !this.ps[u].bandit && String(this.ps[u].pname || '').toLowerCase() === lo) || ''; }
    const T = v && this.ps[v];
    if (!T || T.bandit || !T.pname || v === uid) return { ok: false, err: 'frNone' };
    const them = this.frOf(T), name = S.pname || '?';
    const blocked = (a, b) => { const bl = this.store.get('blocks/' + a); return !!(bl && Array.isArray(bl.u) && bl.u.map(String).includes(b)); };
    if (op === 'req') {
      if (me.f.includes(v)) return { ok: false, err: 'frAlready' };
      if (blocked(v, uid) || blocked(uid, v)) return { ok: false, err: 'frBlocked' };
      if (me.i.includes(v)) return this.friendDo(uid, S, 'ok', v);          // they asked first: this makes you friends
      if (me.o.includes(v)) return { ok: false, err: 'frSent' };
      if (me.f.length + me.o.length >= 100 || them.f.length + them.i.length >= 100) return { ok: false, err: 'frFull' };
      me.o.push(v); them.i.push(uid);
      this.pushTo(v, 'msg', { tr: { t: '🤝 Arkadaşlık isteği', b: name + ' seni arkadaş olarak eklemek istiyor.' }, en: { t: '🤝 Friend request', b: name + ' wants to be your friend.' } }, { tag: 'fr-' + uid });
    } else if (op === 'ok') {
      if (!me.i.includes(v)) return { ok: false, err: 'frNone' };
      drop(me.i, v); drop(them.o, uid); drop(me.o, v); drop(them.i, uid);
      if (!me.f.includes(v)) me.f.push(v);
      if (!them.f.includes(uid)) them.f.push(uid);
      this.pushTo(v, 'msg', { tr: { t: '🤝 Artık arkadaşsınız', b: name + ' arkadaşlık isteğini kabul etti.' }, en: { t: '🤝 You are friends now', b: name + ' accepted your friend request.' } }, { tag: 'fr-' + uid });
    } else if (op === 'no') {             // turn down a request, take back your own, or end a friendship
      drop(me.i, v); drop(me.o, v); drop(me.f, v); drop(them.i, uid); drop(them.o, uid); drop(them.f, uid);
    } else return { ok: false, err: 'bad' };
    this.dirty.add(v);
    return { ok: true, op };
  }
  // a deleted account leaves every friend list
  frForget(uid) { for (const u in this.ps) { const S = this.ps[u]; if (!S || !isObj(S.fr)) continue; const f = this.frOf(S), n = f.f.length + f.i.length + f.o.length; for (const k of ['f', 'i', 'o']) f[k] = f[k].filter(x => x !== uid); if (f.f.length + f.i.length + f.o.length !== n) this.dirty.add(u); } }
  notifSet(uid, S, p) {
    if (!isObj(p) || JSON.stringify(p).length > 4000) return { ok: false };
    if (isObj(p.np)) { S.np = Object.assign({}, S.np || {}); for (const k of NCATS) if (p.np[k] != null) S.np[k] = p.np[k] ? 1 : 0; }
    const lang = p.lang === 'en' ? 'en' : 'tr', page = /^[A-Za-z0-9_-]{0,40}(\.html)?$/.test(String(p.page || '')) ? String(p.page || '') : '';
    if (p.sub !== undefined) {
      if (!globalThis.KPUSH || !KPUSH.okSub(p.sub)) return { ok: false, err: 'pushBad' };
      const sub = { endpoint: String(p.sub.endpoint), keys: { p256dh: str(p.sub.keys.p256dh, 200), auth: str(p.sub.keys.auth, 100) } };
      for (const u in this.subs) if (this.subs[u].some(x => x.ep === sub.endpoint)) this.dropSub(u, sub.endpoint);   // a phone belongs to the account that last turned it on
      const mine = this.subs[uid] = this.subs[uid] || [];
      mine.push({ ep: sub.endpoint, sub, lang, page });
      this.sql.exec('INSERT OR REPLACE INTO push (ep, uid, sub, lang, page, t) VALUES (?, ?, ?, ?, ?, ?)', sub.endpoint, uid, JSON.stringify(sub), lang, page, nowS());
      while (mine.length > 5) this.dropSub(uid, mine[0].ep);
      S.pn = this.pnMark(S);
    }
    if (typeof p.off === 'string') { const x = (this.subs[uid] || []).find(y => y.ep === p.off); if (x) this.dropSub(uid, x.ep); }
    if (typeof p.ep === 'string' && p.lang) { const x = (this.subs[uid] || []).find(y => y.ep === p.ep); if (x && x.lang !== lang) { x.lang = lang; this.sql.exec('UPDATE push SET lang = ? WHERE ep = ?', lang, x.ep); } }
    if (p.test) {
      if (!(this.subs[uid] || []).length) return { ok: false, err: 'pushNone' };
      this.pushTo(uid, null, { tr: { t: '🐪 Kervan Savaşları', b: 'Bildirimler çalışıyor! Saldırı, inşaat, kervan ve mesaj haberlerin buraya gelecek.' }, en: { t: '🐪 Caravan Wars', b: 'Notifications work! News of attacks, buildings, caravans and messages will come here.' } }, { force: true, tag: 'test' });
    }
    return Object.assign({ ok: true }, this.pushInfo(uid));
  }
  // is the player looking at the game right now? Then the news is on the screen and no notification is needed.
  // A phone that went to the home screen may not get to say so, and its line can stay open for a while: a game on
  // the screen says it is there once a minute, so a line silent for more than 150 seconds counts as away.
  online(uid) {
    const T = Date.now();
    return this.socketsOf(uid).some(w => {
      if (this.att(w).hid) return false;
      let last = (this.wsSeen && this.wsSeen.get(w)) || 0;
      try { const d = this.ctx.getWebSocketAutoResponseTimestamp && this.ctx.getWebSocketAutoResponseTimestamp(w); if (d) last = Math.max(last, +d); } catch (e) { /* older runtime */ }
      return T - last < 150000;
    });
  }
  pushTo(uid, cat, msg, o) {
    o = o || {};
    if (!(this.subs[uid] || []).length) return;
    const S = this.ps[uid];
    if (cat && S && S.np && S.np[cat] === 0) return;
    if (!o.force && this.online(uid)) return;
    if (this.pq.length > 400) return;
    this.pq.push({ uid, msg, tag: o.tag || cat || 'kv', urg: o.urg || (cat === 'atk' ? 'high' : 'normal'), ttl: o.ttl || (cat === 'atk' ? 6 * 3600 : 86400) });
  }
  async flushPush() {
    if (!this.pq.length) return;
    const q = this.pq; this.pq = [];
    const k = this.env.TEST === '1' ? null : await this.vapid();
    for (const p of q) {
      for (const s of (this.subs[p.uid] || []).slice()) {
        const m = p.msg[s.lang] || p.msg.tr, body = { title: m.t, body: m.b, tag: p.tag, url: s.page || './' };
        if (this.env.TEST === '1') { this.pushLog.push({ uid: p.uid, ep: s.ep, cat: p.tag, title: m.t, body: m.b }); continue; }
        if (!k) continue;
        try {
          const r = await KPUSH.send(s.sub, body, k, { urgency: p.urg, ttl: p.ttl });
          this.pushRes[s.ep] = { st: r.st, why: String(r.why || '').slice(0, 120), t: nowS() };   // shown on the phone's Notifications screen
          if (r.st === 404 || r.st === 410) this.dropSub(p.uid, s.ep);
        } catch (e) { this.pushRes[s.ep] = { st: 0, why: String((e && e.message) || e).slice(0, 120), t: nowS() }; /* the push service is away; try with the next news */ }
      }
    }
  }
  // the next time something of this player's own happens (a building, a training batch, a caravan or army leg, a bandit raid)
  nextL(uid) {
    const S = this.ps[uid]; if (!S || !(this.subs[uid] || []).length) return null;
    let t = null; const add = x => { if (typeof x === 'number' && x > S.t + 0.5 && (t === null || x < t)) t = x; };
    for (const b of S.bases) if (b.owner === 'me') {
      for (const q of b.bq || []) add(q.end);
      for (const k in b.rq || {}) for (const q of b.rq[k] || []) add(q.start + q.per * q.n);
    }
    for (const m of S.moves) {
      if (m.phase === 'out' && G.remoteMove(m, S)) continue;
      add(m.phase === 'out' ? m.t1 : m.t2);
      for (const a of m.amb || []) if (!a.done) add(a.t);
    }
    if (S.nextRaid) add(S.nextRaid);
    return t;
  }
  // what the player already knows about: newest report, queued buildings and training, caravans on the road, bandit raids coming
  pnMark(S) {
    const mk = { rid: S.reports.reduce((a, r) => Math.max(a, r.id || 0), 0), bq: [], rq: [], tm: {}, rd: [] };
    for (const b of S.bases) if (b.owner === 'me') {
      for (const q of b.bq || []) mk.bq.push([b.id, q.k, q.l, q.end]);
      for (const k in b.rq || {}) for (const q of b.rq[k] || []) mk.rq.push([b.id, q.u, q.start, q.n, q.start + q.per * q.n, q.kill ? 1 : 0]);
    }
    for (const m of S.moves) {
      if (m.kind === 'trade') mk.tm[m.id] = [m.phase, m.tgt && m.tgt.id, m.t2 || 0];
      if (m.kind === 'raid') mk.rd.push(m.id);
    }
    return mk;
  }
  pnRun(uid, S) {
    const old = S.pn; S.pn = this.pnMark(S);
    if (!old) return;
    const L = (l, k) => (KL[l] && KL[l][k]) || KL.tr[k] || k;
    const bn = (id, l) => { const b = S.bases.find(x => x.id === id); return b ? b.name || L(l, 'myBase') : '?'; };
    const cn = (c, l) => (D.CITIES[c] ? D.CITIES[c].n[l] || D.CITIES[c].n.en : '?');
    const hm = t => { const d = new Date((t + 3 * 3600) * 1000); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
    const fmtN = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const out = [];
    const two = (cat, tr, en, tag) => out.push({ cat, msg: { tr, en }, tag });
    // buildings and training that finished (not cancelled: their end time has passed)
    const nowK = new Set(S.pn.bq.map(x => x.join('|'))), done = {};
    for (const x of old.bq) if (!nowK.has(x.join('|')) && x[3] <= S.t + 1) (done[x[0]] = done[x[0]] || []).push(x);
    for (const id in done) {
      const it = l => done[id].map(x => l === 'tr' ? L('tr', 'b.' + x[1]) + ' ' + x[2] + '. seviye' : L('en', 'b.' + x[1]) + ' level ' + x[2]).join(', ');
      two('bld', { t: '🏗️ İnşaat bitti', b: bn(id, 'tr') + ': ' + it('tr') }, { t: '🏗️ Construction finished', b: bn(id, 'en') + ': ' + it('en') }, 'bld-' + id);
    }
    const nowR = new Set(S.pn.rq.map(x => x.join('|')));
    for (const x of old.rq) if (!nowR.has(x.join('|')) && x[4] <= S.t + 1) {
      if (x[5]) { const m = fmtN(x[3] * ((G.KILL[x[1]] || { meat: 0 }).meat)); two('bld', { t: '🍖 Kesim bitti', b: bn(x[0], 'tr') + ': ' + fmtN(x[3]) + ' ' + L('tr', 'u.' + x[1]) + ' kesildi, ' + m + ' et ambarda' }, { t: '🍖 Slaughter finished', b: bn(x[0], 'en') + ': ' + fmtN(x[3]) + ' ' + L('en', 'u.' + x[1]) + ' slaughtered, ' + m + ' meat in the store' }, 'kill-' + x[0]); continue; }
      two('bld', { t: '⚔️ Eğitim bitti', b: bn(x[0], 'tr') + ': ' + fmtN(x[3]) + ' ' + L('tr', 'u.' + x[1]) + ' hazır' }, { t: '⚔️ Training finished', b: bn(x[0], 'en') + ': ' + fmtN(x[3]) + ' ' + L('en', 'u.' + x[1]) + ' ready' }, 'trn-' + x[0]);
    }
    // caravans that came home
    for (const id in old.tm) {
      const o = old.tm[id];
      if (!(id in S.pn.tm) && o[0] === 'back' && o[2] && o[2] <= S.t + 1) two('cv', { t: '🐪 Kervan döndü', b: 'Kervanın ' + cn(o[1], 'tr') + ' şehrinden eve döndü.' }, { t: '🐪 Caravan home', b: 'Your caravan is back from ' + cn(o[1], 'en') + '.' }, 'cvh-' + id);
    }
    // bandit raids on the way
    for (const m of S.moves) if (m.kind === 'raid' && !old.rd.includes(m.id) && m.tgt) {
      const b = bn(m.tgt.id, 'tr'), be = bn(m.tgt.id, 'en');
      two('atk', { t: '🏴 Haydut saldırısı', b: 'Haydutlar ' + b + ' köyüne geliyor · varış ' + hm(m.t1) }, { t: '🏴 Bandit raid', b: 'Bandits are heading for ' + be + ' · arriving ' + hm(m.t1) }, 'raid-' + m.id);
    }
    // reports
    for (const r of S.reports.filter(x => (x.id || 0) > old.rid).sort((a, b) => a.id - b.id)) {
      const f = String(r.from || '?');
      if (r.type === 'pdef' && !r.gone) {
        const b = r.bname || bn(r.home, 'tr'), be = r.bname || bn(r.home, 'en');
        if (r.lost) two('atk', { t: '🚩 Köyün fethedildi', b: f + ', ' + b + ' köyünü ele geçirdi.' }, { t: '🚩 Village conquered', b: f + ' took ' + be + '.' }, 'pdef-' + r.id);
        else if (r.win) two('atk', { t: '🛡️ Saldırı püskürtüldü', b: f + ' ' + b + ' köyüne saldırdı; savunman kazandı.' }, { t: '🛡️ Attack beaten off', b: f + ' attacked ' + be + '; your defence won.' }, 'pdef-' + r.id);
        else two('atk', { t: '⚔️ Köyüne saldırıldı', b: f + ' ' + b + ' köyüne saldırdı ve kazandı.' }, { t: '⚔️ Village attacked', b: f + ' attacked ' + be + ' and won.' }, 'pdef-' + r.id);
      } else if (r.type === 'def') {
        const b = bn(r.home, 'tr'), be = bn(r.home, 'en');
        if (r.win) two('atk', { t: '🛡️ Haydutlar püskürtüldü', b: b + ' köyün haydut saldırısını savundu.' }, { t: '🛡️ Bandits beaten off', b: be + ' held off the bandit raid.' }, 'def-' + r.id);
        else two('atk', { t: '🏴 Haydutlar köyünü yağmaladı', b: b + ' köyüne gelen haydutlar kazandı.' }, { t: '🏴 Bandits plundered your village', b: 'The bandits who raided ' + be + ' won.' }, 'def-' + r.id);
      } else if (r.type === 'pspy') {
        two('atk', { t: '🔍 Çaşıt görüldü', b: f + ' köyünü gözetledi.' }, { t: '🔍 Spies seen', b: f + ' spied on your village.' }, 'pspy-' + r.id);
      } else if (r.type === 'spied') {
        const b = r.bname || bn(r.home, 'tr'), be = r.bname || bn(r.home, 'en'), n = Math.floor(num(r.n, 0)), l = Math.floor(num(r.lost, 0));
        if (r.sup) two('atk', { t: '🔍 Çaşıtların yakaladı', b: f + ', destek çaşıtlarının durduğu ' + (r.bname || 'haydut') + ' köyüne ' + n + ' çaşıt gönderdi; ' + l + ' tanesi yakalandı.' }, { t: '🔍 Your spies caught', b: f + ' sent ' + n + ' spies to ' + (r.bname || 'the bandit village') + ' where your spies stand; ' + l + ' were caught.' }, 'spied-' + r.id);
        else if (l >= n) two('atk', { t: '🔍 Çaşıtlar yakalandı', b: f + ' ' + b + ' köyüne ' + n + ' çaşıt gönderdi; hepsini yakaladın.' }, { t: '🔍 Spies caught', b: f + ' sent ' + n + ' spies to ' + be + '; you caught them all.' }, 'spied-' + r.id);
        else two('atk', { t: '🔍 Köyün gözetlendi', b: f + ' ' + b + ' köyüne ' + n + ' çaşıt gönderdi; ' + l + ' tanesini yakaladın.' }, { t: '🔍 Village spied on', b: f + ' sent ' + n + ' spies to ' + be + '; you caught ' + l + '.' }, 'spied-' + r.id);
      } else if (r.type === 'trade') {
        two('cv', { t: '🐪 Kervan şehre vardı', b: 'Kervanın ' + cn(r.city, 'tr') + ' şehrine vardı' + (r.rev ? ', ' + fmtN(r.rev) + ' altınlık satış yaptı.' : '.') }, { t: '🐪 Caravan arrived', b: 'Your caravan reached ' + cn(r.city, 'en') + (r.rev ? ' and sold for ' + fmtN(r.rev) + ' gold.' : '.') }, 'trade-' + r.id);
      } else if (r.type === 'ambush') {
        if (r.win) two('cv', { t: '🛡️ Haydut pususu püskürtüldü', b: 'Kervanın ' + cn(r.city, 'tr') + ' yolunda haydutları püskürttü.' }, { t: '🛡️ Ambush beaten off', b: 'Your caravan on the road to ' + cn(r.city, 'en') + ' fought the bandits off.' }, 'amb-' + r.id);
        else two('cv', { t: '🏴 Kervanın soyuldu', b: 'Haydutlar ' + cn(r.city, 'tr') + ' yolundaki kervanını soydu.' }, { t: '🏴 Caravan robbed', b: 'Bandits robbed your caravan on the road to ' + cn(r.city, 'en') + '.' }, 'amb-' + r.id);
      } else if (r.type === 'pcv' && !r.gone) {
        if (r.captured) two('cv', { t: '🚩 Kervanın ele geçirildi', b: f + ' ' + cn(r.city, 'tr') + ' yolundaki kervanını ele geçirdi.' }, { t: '🚩 Caravan captured', b: f + ' captured your caravan on the road to ' + cn(r.city, 'en') + '.' }, 'pcv-' + r.id);
        else if (r.win) two('cv', { t: '🛡️ Kervanın saldırıyı püskürttü', b: f + ' kervanına saldırdı; muhafızların kazandı.' }, { t: '🛡️ Caravan held', b: f + ' attacked your caravan; your guards won.' }, 'pcv-' + r.id);
        else two('cv', { t: '⚔️ Kervanın soyuldu', b: f + ' ' + cn(r.city, 'tr') + ' yolundaki kervanını soydu.' }, { t: '⚔️ Caravan robbed', b: f + ' robbed your caravan on the road to ' + cn(r.city, 'en') + '.' }, 'pcv-' + r.id);
      } else if (r.type === 'pslow') {
        two('cv', { t: '🔍 Kervanın gözetlendi', b: f + ' kervanını gözetledi; kervanın yavaşladı.' }, { t: '🔍 Caravan spied on', b: f + ' spied on your caravan; it slowed down.' }, 'pslow-' + r.id);
      } else if (r.type === 'war') {
        const c = String(r.cn || '?') + (r.tag ? ' [' + r.tag + ']' : '');
        two('msg', { t: '⚔️ Savaş ilanı', b: c + ' ocağınıza savaş ilan etti.' }, { t: '⚔️ War declared', b: c + ' declared war on your clan.' }, 'war-' + r.id);
      }
    }
    // at most 4 notifications at once; the rest go into one line
    const keep = out.slice(0, out.length > 4 ? 3 : 4);
    for (const x of keep) this.pushTo(uid, x.cat, x.msg, { tag: x.tag });
    if (out.length > 4) {
      const rest = out.slice(3), cat = rest.every(x => S.np && S.np[x.cat] === 0) ? rest[0].cat : null;
      const okRest = rest.filter(x => !(S.np && S.np[x.cat] === 0));
      if (okRest.length) this.pushTo(uid, cat, { tr: { t: '🐪 Kervan Savaşları', b: okRest.length + ' yeni haber var: ' + okRest.map(x => x.msg.tr.t.replace(/^\S+\s/, '')).slice(0, 4).join(', ') }, en: { t: '🐪 Caravan Wars', b: okRest.length + ' new events: ' + okRest.map(x => x.msg.en.t.replace(/^\S+\s/, '')).slice(0, 4).join(', ') } }, { tag: 'more' });
    }
  }
  pushIncoming(to, fromN, fromB, x) {
    const S = this.ps[to]; if (!S || !(this.subs[to] || []).length) return;
    const b = x.tb != null ? S.bases.find(y => y.id === x.tb) : null;
    const d = new Date((num(x.t1, 0) + 3 * 3600) * 1000), at = String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0');
    const who = str(fromN, 20) + (fromB ? ' (' + str(fromB, 24) + ')' : '');
    const nt = b ? b.name || KL.tr.myBase : '', ne = b ? b.name || KL.en.myBase : '';
    // spies get the same notice as any attack: what is coming is found out when it arrives
    const tr = b ? who + ', ' + nt + ' köyüne saldırıyor · varış ' + at : who + ' kervanına saldırıyor · varış ' + at;
    const en = b ? who + ' is attacking ' + ne + ' · arriving ' + at : who + ' is attacking your caravan · arriving ' + at;
    this.pushTo(to, 'atk', { tr: { t: '⚔️ Saldırı geliyor!', b: tr }, en: { t: '⚔️ Incoming attack!', b: en } }, { tag: 'inc-' + str(String(x.mid), 20) });
  }
  pushMail(to, v) {
    const t = '✉️ ' + str(v.fn || '?', 20);
    this.pushTo(to, 'msg', { tr: { t, b: str(v.txt, 140) }, en: { t, b: str(v.txt, 140) } }, { tag: 'mail' });
  }
  pushChat(to, v) {
    const T = nowS();
    if (T - (this.chatPushAt[to] || 0) < 600) return;   // clan chat: at most one notification every 10 minutes
    if (!(this.subs[to] || []).length || this.online(to)) return;
    const S = this.ps[to]; if (S && S.np && S.np.msg === 0) return;
    this.chatPushAt[to] = T;
    const n = this.ps[v.uid] ? str(this.ps[v.uid].pname || '?', 20) : '?';
    this.pushTo(to, 'msg', { tr: { t: '💬 Ocak sohbeti · ' + n, b: str(v.m, 140) }, en: { t: '💬 Clan chat · ' + n, b: str(v.m, 140) } }, { tag: 'chat' });
  }

  // small settings the phone keeps in the state (current village, read marks, map marks, avatar...)
  prefs(uid, S, p) {
    if (!isObj(p) || JSON.stringify(p).length > 30000) return { ok: false };
    if (p.cur != null) { const b = S.bases.find(x => x.id === p.cur); if (b && b.owner === 'me') S.cur = b.id; }
    for (const k of ['chatSeen', 'clSeen', 'newsSeen']) if (p[k] != null) S[k] = num(+p[k], S[k] || 0);
    for (const k of ['guideOff', 'rulesOk']) if (p[k] != null) S[k] = !!p[k];
    for (const k of ['mread', 'mark', 'mapF', 'itag']) if (p[k] !== undefined) { if (p[k] === null) delete S[k]; else if (isObj(p[k]) && Object.keys(p[k]).length <= 400) S[k] = clone(p[k]); }
    if (Array.isArray(p.menuOrder) && p.menuOrder.length <= 60) S.menuOrder = p.menuOrder.map(x => str(x, 20));
    if (p.menuOrder === null) delete S.menuOrder;
    if (p.la === null) delete S.la;
    else if (isObj(p.la)) { const la = {}; for (const k of ['a', 'b']) { const o = {}, src = isObj(p.la[k]) ? p.la[k] : {}; for (const u of [...D.MIL, 'ram']) { const n = int(src[u], 99999); if (n > 0) o[u] = n; } la[k] = o; } S.la = la; }   // loot assistant templates
    if (p.av != null) S.av = str(p.av, 20);
    if (p.bio != null) S.bio = KS ? KS.clean(str(p.bio, 160)) : str(p.bio, 160);
    if (isObj(p.names)) for (const id in p.names) { const b = S.bases.find(x => x.id === id); const n = str(p.names[id], 24).trim(); if (b && b.owner === 'me' && n) b.name = KS ? KS.clean(n) : n; }
    if (Array.isArray(p.rread)) { const ids = new Set(p.rread.map(Number)); for (const r of S.reports) if (ids.has(r.id)) r.read = true; }
    if (Array.isArray(p.rdel)) { const ids = new Set(p.rdel.map(Number)); S.reports = S.reports.filter(r => !ids.has(r.id)); }
    if (p.news !== undefined && this.isOwner(uid)) {
      if (p.news === null) S.news = null;
      else if (isObj(p.news)) S.news = { id: num(p.news.id, 0), t: num(p.news.t, 0), title: str(p.news.title, 80), text: String(p.news.text || '').replace(/[\u0000-\u0009\u000b-\u001f]/g, '').slice(0, 2400) };
    }
    return { ok: true };
  }
  async reset(uid, S, T, dir) {
    if (this.wc) { this.abandon(uid, S, T); S.bases = S.bases.filter(b => b.owner !== 'me'); this.respawn(uid, S, T); return { ok: true }; }   // Kervan Dünyası 2
    for (const m of S.moves) if (m.pvp) this.store.del('marches/' + uid + '~' + m.id);
    this.abandon(uid, S, T);
    for (const id of Object.keys(this.store.col('marches'))) if (this.store.col('marches')[id].to === uid) this.store.del('marches/' + id);
    if (this.clanOf(uid)) { await this.asUser(uid, () => K.leave()); await null; }
    this.asUser(uid, () => { this.ps[uid] = K.restartState(S, typeof dir === 'string' ? dir : '', T); });
    this.noForts(this.ps[uid]);
    return { ok: true };
  }
  // starting again leaves the old villages on the map as bandit villages: buildings and stored resources stay, troops go
  // (support from others is sent home). A hidden holder "player" keeps them so attacks and conquests work as against
  // any village; it never plays, is not listed anywhere and disappears when its last village is taken.
  abandon(uid, S, T, anon) {
    const mine = G.myBases(S); if (!mine.length) return null;
    this.asUser(uid, () => { for (const b of mine) G.supEvict(S, b); });
    this.flushOutbox(uid, S);
    const B = G.newGame(T, {});
    Object.assign(B, { bandit: 1, pname: 'Haydutlar', prot: 0, gems: 0, inv: { tele: 0, sc: {} }, cvs: [], moves: [], reports: [], quest: 99, nextSpawn: T + 1e9, nextRaid: T + 1e9 });
    B.bases = mine.map(b => { const c = clone(b); c.units = {}; c.sup = []; c.bq = []; c.rq = G.EMPTYRQ(); delete c.sc; c.intel = null; c.loy = 100; if (anon) c.name = ''; return c; });
    B.cur = B.bases[0].id;
    let id; do id = 'hd' + Math.floor(T).toString(36) + Math.random().toString(36).slice(2, 7); while (this.ps[id]);
    this.ps[id] = B; this.dirty.add(id);
    return id;
  }
  dropBandit(uid) {
    for (const h of this.hq.slice()) if (h.to === uid) this.dropHit(h);
    for (const id of Object.keys(this.store.col('marches'))) if (this.store.col('marches')[id].to === uid) this.store.del('marches/' + id);
    delete this.ps[uid]; this.sql.exec('DELETE FROM ps WHERE uid = ?', uid);
    this.dirty.delete(uid);
    this.refreshPub(uid, null);
  }
  async deleteAccount(uid) {
    for (const x of this.subs[uid] || []) this.sql.exec('DELETE FROM push WHERE ep = ?', x.ep);
    delete this.subs[uid];
    const S = this.ps[uid];
    if (S) for (const m of S.moves) if (m.pvp) this.store.del('marches/' + uid + '~' + m.id);
    // like starting again, the villages stay on the map as bandit villages, but without the names the player gave them
    if (S && !S.bandit) { const T = nowS(); this.runUntil(T); this.asUser(uid, () => G.advance(S, T)); this.abandon(uid, S, T, true); }
    if (this.clanOf(uid)) { await this.asUser(uid, () => K.leave()); await null; }
    for (const c of ['members', 'clanreq']) this.store.del(c + '/' + uid);
    for (const id of Object.keys(this.store.col('claninv'))) if (this.store.col('claninv')[id].u === uid) this.store.del('claninv/' + id);
    for (const id of Object.keys(this.store.col('offers'))) if (this.store.col('offers')[id].uid === uid) this.store.del('offers/' + id);
    for (const id of Object.keys(this.store.col('marches'))) { const d = this.store.col('marches')[id]; if (d.to === uid || d.fromU === uid) this.store.del('marches/' + id); }
    for (const id of Object.keys(this.store.col('mail/' + uid + '/m'))) this.store.del('mail/' + uid + '/m/' + id);
    this.store.del('blocks/' + uid);
    this.frForget(uid);
    for (const h of this.hq.slice()) if (h.to === uid) this.dropHit(h);
    delete this.ps[uid]; this.sql.exec('DELETE FROM ps WHERE uid = ?', uid);
    delete this.ips[uid]; this.sql.exec('DELETE FROM ips WHERE uid = ?', uid);
    let drop = false; for (const k of [...this.ipOk]) if (k.split('|').includes(uid)) { this.ipOk.delete(k); drop = true; }
    if (drop) this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'ipok', JSON.stringify([...this.ipOk]));
    this.dirty.delete(uid);
    this.refreshPub(uid, null);
    return { ok: true };
  }
  // side quests live in the player's state on the server (a phone only shows them); a player who has none yet
  // (new, just started again, or from before this fix) gets the first three counted from the start of the game
  ensureSide(S) {
    if (!S || S.bandit || S.side) return;
    G.sideQuests(S);
    for (const q of S.side) q.base = 0;
  }
  // the admin deletes a player who asked for it by e-mail (the same as the player's own "Delete my account")
  async adminDelete(uid, who) {
    if (!this.isOwner(uid) || typeof who !== 'string' || who === uid || !this.ps[who] || this.ps[who].bandit) return { ok: false, err: 'bad' };
    const r = await this.deleteAccount(who);
    this.sendUid(who, { t: 'deleted' });   // an open game signs out instead of starting a new account
    for (const w of this.socketsOf(who)) { try { w.close(4004, 'deleted'); } catch (e) { /* gone */ } }
    return r;
  }
  adminSelf(uid, S, a, T, p) {
    if (!this.isOwner(uid)) return { ok: false, err: 'bad' };
    const b = G.base(S, S.cur) && G.base(S, S.cur).owner === 'me' ? G.base(S, S.cur) : G.myBases(S)[0];
    if (!b) return { ok: false };
    S.admin = true;
    if (a === 'amax') { for (const k of D.BORDER) b.b[k] = D.B[k].max; b.bq = []; }
    else if (a === 'ares') { const cap = G.cap(b); b.res = [cap, cap, cap]; for (const g of D.GORDER) b.goods[g] = Math.floor(cap / D.GORDER.length); }
    else if (a === 'agems') S.gems = (S.gems || 0) + 1000;
    else if (a === 'aarmy') { const add = { spear: 100, sword: 100, axe: 100, archer: 50, raider: 50, harcher: 20, spy: 20, leader: 2, gov: 1, mule: 50, camel: 30 }; for (const u in add) b.units[u] = (b.units[u] || 0) + add[u]; }
    else if (a === 'aqueue') { let e = T; for (const q of b.bq) { q.end = e; e += 0.01; } for (const k in b.rq) for (const it of b.rq[k]) it.start = T - it.per * it.n - 1; this.asUser(uid, () => G.advance(S, T)); }
    else if (a === 'aprot') S.prot = 0;
    else if (a === 'arecall') return this.asUser(uid, () => G.adminRecall(S, int(p, 1e9), T));
    else if (a === 'aunits') return this.adminUnits(b, p);
    else if (a === 'agoods') return this.adminGoods(b, p);
    else if (a === 'ablds') return this.adminBlds(b, p);
    else return { ok: false };
    return { ok: true };
  }
  // the owner's own village: add or remove units, each by the amount given ({ op: 'add' | 'del', u: { spear: 100 } })
  // the owner's own village: add or take away trade goods ({ op: 'add', g: { silk: 500 } }); what the store cannot hold
  // goes on to the Treasury as usual, and what does not fit there either stays in the village
  adminGoods(b, p) {
    if (!isObj(p) || !isObj(p.g) || (p.op !== 'add' && p.op !== 'del')) return { ok: false, err: 'bad' };
    b.goods = b.goods || {};
    let n = 0;
    for (const g in p.g) {
      if (!D.GOODS[g]) continue;
      const k = int(p.g[g], 1000000); if (k <= 0) continue;
      const have = Math.floor(b.goods[g] || 0), left = p.op === 'add' ? have + k : Math.max(0, have - k);
      if (left > 0) b.goods[g] = left; else delete b.goods[g];
      n++;
    }
    return n ? { ok: true, n } : { ok: false, err: 'adNone' };
  }
  adminUnits(b, p) {
    if (!isObj(p) || !isObj(p.u) || (p.op !== 'add' && p.op !== 'del')) return { ok: false, err: 'bad' };
    let n = 0;
    for (const u in p.u) {
      if (!D.U[u]) continue;
      const k = int(p.u[u], 1000000); if (k <= 0) continue;
      const have = Math.floor(b.units[u] || 0);
      b.units[u] = p.op === 'add' ? have + k : Math.max(0, have - k);
      n++;
    }
    return n ? { ok: true, n } : { ok: false, err: 'adNone' };
  }
  // the owner's own village: put buildings at the levels given ({ farm: 12, wall: 5 }); a building set this way loses
  // its queued upgrades. The Main Hall stays at level 1 or more.
  adminBlds(b, p) {
    if (!isObj(p)) return { ok: false, err: 'bad' };
    let n = 0;
    for (const k in p) {
      if (!D.B[k]) continue;
      const lv = Math.max(k === 'main' ? 1 : 0, Math.min(D.B[k].max, int(p[k], 100)));
      if ((b.b[k] || 0) === lv) continue;
      b.b[k] = lv; b.bq = b.bq.filter(q => q.k !== k); n++;
    }
    return n ? { ok: true, n } : { ok: false, err: 'adNone' };
  }
  adminGrant(uid, S, g, n, who, v) {
    if (!this.isOwner(uid)) return { ok: false, err: 'bad' };
    if (!['max', 'res', 'gems', 'queue', 'prot'].includes(g) && !(G.GRANT_U && G.GRANT_U[g])) return { ok: false };
    const us = who === '*' ? Object.keys(this.pubs).filter(u => u !== uid && !(this.ps[u] && this.ps[u].bandit)) : (typeof who === 'string' && this.ps[who] ? [who] : []);
    // which villages: '*' all of them, 'cur' the one the player has open, or a list of village ids (one player)
    const vs = v === '*' || v === 'cur' ? v : Array.isArray(v) && who !== '*' ? v.slice(0, 300).map(x => str(x, 40)).filter(Boolean) : null;
    for (const u of us) (S.outbox = S.outbox || []).push({ type: 'hit', to: u, at: S.t, k: 'grant', g, n: int(n, 100000), v: vs, from: S.cur });
    return { ok: true, n: us.length };
  }
}

const allowedOrigin = (o, env) => {
  const list = String((env && env.ORIGINS) || ORIGINS_DEF.join(',')).split(',').map(s => s.trim()).filter(Boolean);
  return list.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
};
// ?w=k2 is Kervan Dünyası 2; anything else the main world
const worldName = (url, env) => (url.searchParams.get('w') === W2KEY ? W2NAME : env.WORLD_NAME || 'world1');
const worker = {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/ws') {
      if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('expected websocket', { status: 426 });
      if (!allowedOrigin(req.headers.get('Origin') || '', env)) return new Response('forbidden', { status: 403 });
      const h = new Headers(req.headers); h.set('x-ip', req.headers.get('CF-Connecting-IP') || '');
      const wn = worldName(url, env); h.set('x-world', wn);
      const stub = env.WORLD.get(env.WORLD.idFromName(wn));
      return stub.fetch(new Request(req.url, { headers: h }));
    }
    // the world picker: /info (public), /me (with the player's sign-in) and /lobby (Kervan Dünyası 2 before it opens)
    if (url.pathname === '/info' || url.pathname === '/me' || url.pathname === '/lobby') {
      const o = req.headers.get('Origin') || '', cors = { 'access-control-allow-origin': allowedOrigin(o, env) ? o : 'https://kervansavaslari.com', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-max-age': '86400', vary: 'Origin' };
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (url.pathname === '/lobby' && req.method !== 'POST') return new Response('bad', { status: 405, headers: cors });
      const wn = worldName(url, env), h = new Headers({ 'x-world': wn, 'content-type': 'application/json' });
      const a = req.headers.get('authorization'); if (a) h.set('authorization', a);
      const stub = env.WORLD.get(env.WORLD.idFromName(wn));
      const res = await stub.fetch(new Request('https://world' + url.pathname + url.search, { method: req.method === 'POST' ? 'POST' : 'GET', headers: h, body: req.method === 'POST' ? await req.text() : undefined }));
      const out = new Headers(cors); out.set('content-type', 'application/json'); out.set('cache-control', 'no-store');
      return new Response(await res.text(), { status: res.status, headers: out });
    }
    if (url.pathname === '/' || url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, game: 'kervan-savaslari', v: VERSION }), { headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } });
    }
    return new Response('not found', { status: 404 });
  }
};
globalThis.KSRV = { World, worker, verifyToken, makeDb, Store };

export { World };
export default worker;
