// Všechny texty úvodu. Měňte je tady, zbytek stránky se přizpůsobí.
const REC = ['Vítejte.', 'Jsem Konstruktér.', 'Postavím vám svět, který rozpohybuje, co\u00a0je pro vás důležité.'];
// Otázka a odpovědi [text, kam vede]: 'firma' vede na druhou otázku, ostatní na skupinu světů ze seznamu SKUPINY.
// Každá odpověď musí dávat smysl sama, i když návštěvník nevidí nic jiného.
const OTAZKY = {
  prvni: ['S čím chcete pohnout?', [['Se sebou', 'ja'], ['S někým nebo s něčím ve firmě', 'firma'], ['S partnerským životem', 'my']]],
  firma: ['S kým nebo s čím ve firmě?', [
    ['Se vztahem klíčových lidí ve firmě', 'dva'], ['S vedením firmy', 'vedeni'], ['S manažery, kteří u nás vedou týmy', 'sefove'],
    ['S celou firmou', 'cela'], ['S tím, že je firma závislá na řediteli', 'reditel']]]
};
// Skupina = které dveře se ukážou vedle sebe (nejvýš troje). Nadpis je odpověď, kterou návštěvník vybral.
const SKUPINY = { ja: ['lux'], my: ['adl'], dva: ['dom', 'spol'], vedeni: ['hz', 'kam', 'bou'], sefove: ['roz', 'tym'], cela: ['xpa', 'kdo', 'dos'], reditel: ['red', 'man', 'sys'] };
// Zóna o tom, kdo jsme: otevře ji nápis Court of Moravia. Na tomto webu se neprodává, proto je kontakt jen adresa bez výzvy.
const O_NAS = {
  nadpis: ['Stroje udělaly obrovský skok.', 'Teď je na řadě člověk.'],
  text: ['Čím víc stroje dokážou, tím víc záleží na moudrosti člověka, který rozhoduje, k čemu je použije.',
    'Moudrost vám ale stroj nedá. Roste z vlastních rozhodnutí a omylů a u těch největších máte v životě často jen jeden pokus.',
    'Proto stavíme světy, ve kterých člověk zmoudří dřív, než půjde o všechno.'],
  mail: 'konstrukter@courtofmoravia.com'
};
const ZAVRENO = 'Tenhle svět ještě nestojí.', VSTUP = 'Vstoupit', ZPET = 'Zpět', KE_DVERIM = 'Zpět ke dveřím';
// Svět bez barvy (neon) ještě nestojí a jeho dveře zůstanou zavřené.
// obraz: má svět v složce img vlastní obraz; stred: místo, na které se dívá návštěvník (l na šířku, p na výšku)
// cil: místo v obraze, o které se opírá strom bodů, když je jinde než stred
// veta: na co ten svět je. Neopakuje otázku, jen řekne, co se v něm stane.
const ZARE = '#00b9d6';
// Uvnitř světa se rozsvěcuje šest bodů. znak = co stojí pod bodem, dopis = nadpis a text, který se ukáže po ťuknutí. Všechno vychází ze Struktury světů.
const BODY = ['kdy', 'koho', 'delka', 'kde', 'uvnitr', 'odnes'];
const BODY_NAZVY = { kdy: 'Kdy přijít', koho: 'Pro koho', delka: 'Jak dlouho', kde: 'Kde', uvnitr: 'Co se děje uvnitř', odnes: 'Co si odnesete' };
const DALSI = 'Další svět:';
// Svět je vždy začátek a kvartály ve firmě klienta se k němu přidávají. Svět, který má část 'dlouha', dostane přepínač času.
// CAS_VOLBY = [svět sám, svět a kvartály]; znak a body v části 'dlouha' přepíšou jen to, co se s delším časem mění.
const CAS = 'Kolik času chcete investovat?', CAS_VOLBY = ['Dny', 'Kvartály'];
const SVETY = {
  lux: { nazev: 'Lux Manor', veta: 'Čtyři dny ve světě, kde zjistíte, co doopravdy chcete.', neon: '#ffae3d', obraz: 1, dno: '#0a0f0b', stred: { l: [.522, .54], p: [.54, .44] },
    web: ['Víc o Lux Manoru', 'https://pepsodont.github.io/Claude-First-Repo/lux-manor/'], znak: { koho: 'Pro jednoho', delka: '4 dny', kde: 'U nás' }, body: {
      kdy: ['Když žijete podle očekávání ostatních', 'Nebo když jste nikdy neměli čas se zastavit. Nebo když se bojíte chtít.'],
      koho: ['Pro jednoho člověka', 'Pro muže nebo ženu, kteří hledají odpověď na to, co v životě doopravdy chtějí.'],
      delka: ['Od čtvrtka do neděle', 'Za čtyři dny uvidíte a pochopíte, co chcete. Co s tím uděláte, je na vás.'],
      kde: ['Na místě připraveném jen pro vás', 'Odjedete ze svého prostředí do světa, který jsme postavili. Internet v něm není.'],
      uvnitr: ['Žijete v jiné roli', 'Potkáváte postavy, které hrají herci a experti. Čtyři dny od vás nikdo nic neočekává.'],
      odnes: ['Odpověď, co v životě chcete', 'Nebo otázku, která vás k té odpovědi dovede.'] } },
  adl: { nazev: 'AdLibidum', veta: 'Jeden večer doma, při kterém zjistíte, že se pořád chcete.', neon: '#ff2f8e', obraz: 1, dno: '#14051c', stred: { l: [.5, .56], p: [.5, .5] },
    web: ['Víc o AdLibidum', 'https://adlibidum.cz/'], znak: { koho: 'Pro dva', delka: '1 večer', kde: 'U vás doma' }, body: {
      kdy: ['Když jste se dlouho nikam nepozvali', 'Vždycky se najde záminka: život, lenost nebo strach, jestli vás ten druhý ještě chce.'],
      koho: ['Pro pár', 'Pro dva lidi, kteří chtějí zajímavější rande než kino nebo večeři.'],
      delka: ['Jeden večer', 'Večer stačí na první krok. Co si z něj odnesete do dalších týdnů, je na vás dvou.'],
      kde: ['U vás doma', 'Celý svět přijde v krabici. Otevřete ji, až budete sami dva.'],
      uvnitr: ['Ocitnete se ve vlastním filmu', 'V krabici je scénář, role a rekvizity. Scénář vám řekne, co dělat dál.'],
      odnes: ['Energii, která mezi vámi pořád je', 'První krok udělá krabice. Že vás ten druhý chce, zjistíte na vlastní kůži.'] } },
  dom: { nazev: 'Dominium', veta: 'Tři dny ve světě, kde si se svým klíčovým člověkem řeknete, jestli jdete dál spolu.', neon: '#ff7a2f', obraz: 1, dno: '#140c05', stred: { l: [.5, .55], p: [.5, .5] },
    web: ['Víc o Dominiu', 'https://claude.ai/artifact/BXpWSBuqxDBrgN9choPGx7'], znak: { koho: 'Pro dva', delka: '3 dny', kde: 'U nás' }, body: {
      kdy: ['Když to mezi vámi a vaším člověkem vázne', 'Vidíte slabší výsledky, než jste čekali, a chybí vám jistota.'],
      koho: ['Pro šéfa a jednoho člověka z jeho týmu', 'Pro majitele, CEO nebo třeba šéfa obchodu a člověka, ve kterém vidí potenciál.'],
      delka: ['Tři dny', 'Za tři dny si všechno řeknete a rozhodnete se. Jak se vám potom spolupracuje, ukážou až další měsíce.'],
      kde: ['Mimo vaši firmu', 'Odjedete spolu do světa, který jsme postavili.'],
      uvnitr: ['Každý z vás dostane novou roli', 'Tři dny žijete v jiném světě a role z firmy v něm neplatí.'],
      odnes: ['Jasno, jestli jdete dál spolu', 'Buď získáte pravou ruku, která myslí jako podnikatel, nebo oba víte, že spolu dál nepůjdete.'] } },
  spol: { nazev: 'Společníci', veta: 'Svět, kde si společníci řeknou, co od firmy a od sebe navzájem čekají.', neon: '#55c8ff', obraz: 1, dno: '#03131f', stred: { l: [.5, .70], p: [.5, .47] }, cil: { l: [.5, .805], p: [.5, .57] },
    znak: { koho: '2 až 5 lidí', delka: '3 dny', kde: 'U nás' }, body: {
      kdy: ['Když každý ze společníků čeká od firmy něco jiného', 'Jeden chce růst, druhý klid a třetí firmu prodat. Nahlas to ale ještě nezaznělo.'],
      koho: ['Pro dva až pět společníků', 'Pro lidi, kterým firma společně patří a kteří o ní společně rozhodují.'],
      delka: ['Tři dny', 'Za tři dny si řeknete, co kdo chce, a dohodnete se, jak dál.'],
      kde: ['Mimo vaši firmu', 'Tři dny jste spolu na místě, kam za vámi provoz firmy nepřijde.'],
      uvnitr: ['Za sebe mluvit nesmíte', 'Co chcete vy, musí obhájit jiný společník. Nejdřív to od vás ale musí pochopit.'],
      odnes: ['Dohodu, pod kterou jste všichni podepsaní', 'Víte, co kdo od firmy chce a jestli jdete dál všichni spolu.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu', kde: 'U nás i u vás' }, body: {
      delka: ['Nejméně jeden kvartál', 'První tři dny se dohodnete. Potom vám pomáháme dohodu dodržet v běžném provozu.'],
      kde: ['Mimo firmu a potom u vás', 'Dohoda vznikne mimo firmu. Potom pracujeme přímo ve vaší firmě.'],
      uvnitr: ['Každý kvartál se k dohodě vrátíte', 'Projdete, co z ní ve firmě platí a co je potřeba přepsat.'],
      odnes: ['Dohodu, podle které firma funguje', 'Když se příště neshodnete, víte, jak se rozhodnout.'] } } },
  hz: { nazev: '440 Hz', veta: 'Svět, kde se rozladěné vedení firmy naladí na jeden společný cíl.', neon: '#3d7bff', obraz: 1, dno: '#0c1c5a', stred: { l: [.5, .62], p: [.5, .55] },
    web: ['Víc o 440 Hz', 'https://claude.ai/artifact/5A9A5jPnPJvRHMJhDtDu9r'], znak: { koho: '2 až 8 lidí', delka: 'Několik dní', kde: 'U nás' }, body: {
      kdy: ['Když vedení táhne firmu každý jinam', 'Lidé ve vedení o tom spolu upřímně nemluví, takže se nic nevyřeší.'],
      koho: ['Pro celé vedení firmy', 'Pro majitele nebo CEO, který má ve firmě poslední slovo, a pro jeho vedení. Celkem dva až osm lidí.'],
      delka: ['Několik dní', 'Skutečné sladění potřebuje čas a prostor. Kolik dní přesně, ještě určujeme.'],
      kde: ['Mimo vaši firmu', 'Celé vedení odjede do světa, který jsme postavili.'],
      uvnitr: ['Vedení funguje v jiných rolích', 'Oddělení a pozice z vaší firmy tu neexistují.'],
      odnes: ['Jeden společný cíl', 'Lidé, kteří dnes táhnou firmu každý jinam, si to řeknou, sladí se a začnou na něm spolu pracovat.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu', kde: 'U nás i u vás' }, body: {
      delka: ['Nejméně jeden kvartál', 'První dny strávíte ve světě u nás. Potom s vedením pracujeme přímo ve vaší firmě.'],
      kde: ['U nás a potom u vás', 'Pobyt je ve světě, který jsme postavili. Potom pracujeme přímo ve vaší firmě.'],
      uvnitr: ['Každý kvartál jeden krok k cíli', 'Vedení ho udělá ve skutečné firmě. Na konci kvartálu se ukáže, jestli pořád táhne jedním směrem.'],
      odnes: ['Vedení, které táhne jedním směrem', 'Společný cíl se dostane do rozhodnutí, která vedení dělá každý den.'] } } },
  kam: { nazev: 'Kam jdeme', veta: 'Svět, kde vaši lidé zažijí firmu za tři roky a pochopí, kam ji vedete.', neon: '#ff7d78', obraz: 1, dno: '#1d0f1c', stred: { l: [.5, .60], p: [.5, .43] }, cil: { l: [.5, .80], p: [.5, .56] },
    znak: { koho: 'Pro vedení', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když směr firmy znají jen majitelé', 'Ostatní si ho domýšlejí a každý jinak.'],
      koho: ['Pro majitele a vedení firmy', 'Pro každého, kdo ve firmě rozhoduje a potřebuje vědět, kam firma jde.'],
      delka: ['Jeden den', 'Za den vaši lidé pochopí, kam firma jde. Naučit se podle toho rozhodovat trvá déle.'],
      kde: ['U vás ve firmě', 'Postavíme u vás vaši firmu, jaká bude za tři roky.'],
      uvnitr: ['Vaši lidé nastoupí do firmy o tři roky později', 'V každé místnosti uvidí, co způsobilo jedno dnešní rozhodnutí.'],
      odnes: ['Směr, který každý umí vysvětlit', 'Vaši lidé ho popíšou vlastními slovy a vy uslyšíte, jestli je to ten váš.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den vaši lidé pochopí, kam firma jde. Potom se s naší pomocí učí podle toho rozhodovat.'],
      kde: ['U vás ve firmě', 'První den u vás postavíme vaši firmu, jaká bude za tři roky. Potom pracujeme v té dnešní.'],
      uvnitr: ['Každý kvartál jedno velké rozhodnutí', 'Vaši lidé ho udělají podle směru firmy. Majitelé jim potom řeknou, jak by rozhodli oni.'],
      odnes: ['Rozhodnutí, která drží jeden směr', 'Vaši lidé podle něj rozhodují, i když u toho majitelé nejsou.'] } } },
  bou: { nazev: 'Než přijde bouře', veta: 'Svět, kde vaši lidé zažijí krizi nanečisto a zjistí, co si na tu skutečnou připravit.', neon: '#9a8cff', obraz: 1, dno: '#0a0b1e', stred: { l: [.5, .72], p: [.5, .52] }, cil: { l: [.5, .80], p: [.5, .57] },
    znak: { koho: 'Pro vedení', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když víte, že krize může přijít, a připravení nejste', 'V běžném provozu je vždycky něco naléhavějšího.'],
      koho: ['Pro vedení a klíčové lidi', 'Pro ty, za kterými ostatní v krizi přijdou a zeptají se, co mají dělat.'],
      delka: ['Jeden den', 'Za den zjistíte, co by vám v krizi chybělo. Připravit to ve firmě trvá déle.'],
      kde: ['U vás ve firmě', 'Jednu místnost proměníme v přístav, ke kterému se blíží bouře.'],
      uvnitr: ['Bouře přijde dvakrát', 'Ráno vás zastihne nepřipravené. Na tu odpolední už máte čas se připravit.'],
      odnes: ['Plán na prvních 24 hodin krize', 'Je v něm, kdo rozhoduje, kdo mluví s lidmi a co se udělá jako první.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den zjistíte, co by vám v krizi chybělo. Potom to s vámi připravujeme přímo ve firmě.'],
      kde: ['U vás ve firmě', 'První den v přístavu, který u vás postavíme. Potom ve vašem běžném provozu.'],
      uvnitr: ['Každý kvartál jedna nečekaná zkouška', 'Den vám předem neřekneme. Zkouška ukáže, co už funguje a co je potřeba doladit.'],
      odnes: ['Firmu, která ví, co dělat jako první', 'Když krize přijde, vaši lidé nečekají na pokyn a začnou podle plánu.'] } } },
  roz: { nazev: 'První těžký rozhovor', veta: 'Svět, kde si šéf vyzkouší těžký rozhovor dřív, než ho povede doopravdy.', neon: '#ff2f45', obraz: 1, dno: '#14050a', stred: { l: [.5, .55], p: [.5, .42] }, cil: { l: [.5, .72], p: [.5, .53] },
    znak: { koho: 'Pro šéfy', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když víte, co chcete říct, a měsíce to odkládáte', 'Ten druhý zatím tuší, že se něco děje, a neví co.'],
      koho: ['Pro šéfy, kteří vedou lidi', 'Pro ty, kteří takový rozhovor povedou poprvé, i pro ty, kteří ho pořád odkládají.'],
      delka: ['Jeden den', 'Za den si rozhovor vyzkoušíte. Doopravdy ho pak povedete sami.'],
      kde: ['U vás ve firmě', 'Stačí nám jedna místnost a dvě židle.'],
      uvnitr: ['Jeden rozhovor povedete třikrát', 'Nejdřív si sednete na druhou stranu stolu. Pak se čas vrátí a můžete začít jinak.'],
      odnes: ['Datum, kdy ten rozhovor povedete', 'A první větu, kterou ho začnete.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den si těžký rozhovor vyzkoušíte. Potom povedete skutečné rozhovory a my vám s nimi pomůžeme.'],
      kde: ['U vás ve firmě', 'Nejdřív v připravené místnosti, potom u skutečného stolu se svými lidmi.'],
      uvnitr: ['Každý těžký rozhovor si nejdřív vyzkoušíte', 'Vrátíte se do místnosti a projdete si ho nanečisto. Potom ho povedete doopravdy.'],
      odnes: ['Rozhovory, které už neodkládáte', 'Vaši lidé od vás slyší, jak na tom jsou, dřív, než to začnou tušit.'] } } },
  tym: { nazev: 'Můj první tým', veta: 'Svět, kde nový šéf zjistí, co už může dělat jeho tým, a začne to delegovat.', neon: '#c6ff3d', obraz: 1, dno: '#0c1410', stred: { l: [.5, .58], p: [.5, .50] }, cil: { l: [.5, .80], p: [.5, .64] },
    znak: { koho: 'Pro nové šéfy', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když jste včera byli nejlepší v týmu a dnes ho vedete', 'Práce vašeho týmu končí na vašem stole, protože vy ji máte hotovou nejrychleji.'],
      koho: ['Pro nové šéfy', 'Pro ty, kteří vedou lidi poprvé.'],
      delka: ['Jeden den', 'Za den uvidíte, co může dělat váš tým místo vás. Naučit se to delegovat trvá déle.'],
      kde: ['U vás ve firmě', 'Dispečink celého města přivezeme k vám.'],
      uvnitr: ['Město je bez proudu a vy vedete směnu', 'Každou poruchu byste opravili nejrychleji. Dotknout se jí ale smí jen váš tým.'],
      odnes: ['Seznam práce, kterou budete delegovat', 'U každé položky stojí jméno člověka, který ji převezme.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den uvidíte, co může dělat váš tým místo vás. Potom vám s delegováním pomáháme přímo v práci.'],
      kde: ['U vás ve firmě', 'První den přivezeme dispečink celého města k vám. Potom pracujeme s vámi a s vaším týmem.'],
      uvnitr: ['Každý kvartál svěříte týmu víc', 'Na konci kvartálu se ukáže, co tým zvládne, když u toho nejste.'],
      odnes: ['Tým, který pracuje i bez vás', 'Vám zůstane čas na to, abyste ho vedli.'] } } },
  xpa: { nazev: 'XPactum', veta: 'Jeden den ve světě, kde každý uvidí, kdy dává své zájmy před zájmy týmu.', neon: '#13e0d0', obraz: 1, dno: '#03100f', stred: { l: [.5, .57], p: [.5, .44] },
    znak: { koho: '6 až 8 lidí', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když si každý hájí své oddělení', 'A každý je přesvědčený, že tím pro firmu dělá to nejlepší.'],
      koho: ['Pro klíčové lidi z různých oddělení', 'Pro ředitele, projektové manažery nebo team leadery. V jedné skupině je šest až osm lidí.'],
      delka: ['Jeden den', 'Za den to lidé uvidí a pochopí. Skutečné sladění potřebuje víc času.'],
      kde: ['U vás ve firmě', 'Svět přivezeme k vám.'],
      uvnitr: ['Vaši lidé se stanou radou jednoho města', 'Mají společný úkol a na vlastní kůži zažijí, proč se neumí dohodnout.'],
      odnes: ['Pojmenované příčiny a další kroky', 'Navrhnou si je sami vaši lidé, protože poprvé uvidí firmu stejnýma očima.'] } },
  kdo: { nazev: 'Kdo jsme', veta: 'Svět, kde firma nahlas pojmenuje pravidla, podle kterých doopravdy funguje.', neon: '#ffd83d', obraz: 1, dno: '#0a0d24', stred: { l: [.5, .62], p: [.5, .44] }, cil: { l: [.5, .80], p: [.5, .535] },
    znak: { koho: 'Pro celou firmu', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když ve firmě platí pravidla, která nikdo neřekl nahlas', 'Nováček je pozná, až když některé poruší.'],
      koho: ['Pro lidi z celé firmy', 'Pro vedení i pro ty, kteří u vás pracují nejkratší dobu. Každý z nich vidí jiná pravidla.'],
      delka: ['Jeden den', 'Za den svoje pravidla pojmenujete. Změnit ta, která si nechat nechcete, trvá déle.'],
      kde: ['U vás ve firmě', 'Hledat budeme mezi věcmi, které u vás každý den leží na stole.'],
      uvnitr: ['Je o dvě stě let později', 'Vaši lidé jsou archeologové a právě našli vaši firmu. Z věcí, které v ní zůstaly, skládají, jak se tu žilo.'],
      odnes: ['Pravidla, která si necháte', 'Ostatní zůstanou v muzeu.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den svoje pravidla pojmenujete. Potom je s vámi měníme přímo ve firmě.'],
      kde: ['U vás ve firmě', 'Nejdřív v muzeu, které u vás postavíme. Potom ve vaší běžné práci.'],
      uvnitr: ['Pravidla měníte jedno po druhém', 'Začnete jako archeologové, kteří našli vaši firmu. Potom pravidla měníte tam, kde doopravdy platí.'],
      odnes: ['Firmu s pravidly, která si sama vybrala', 'Ta ostatní zůstala v muzeu.'] } } },
  dos: { nazev: 'Firma dospívá', veta: 'Jeden den ve světě, kde si firma, která vyrostla ze startupu, dohodne nová pravidla.', neon: '#b04bff', obraz: 1, dno: '#0f0718', stred: { l: [.6, .58], p: [.56, .40] }, cil: { l: [.572, .74], p: [.541, .475] },
    znak: { koho: '80 až 100 lidí', delka: '1 den', kde: 'Na míru' }, body: {
      kdy: ['Když firma přerostla startup', 'Lidí je víc, ale firma pořád funguje jako velký startup.'],
      koho: ['Pro celou firmu najednou', 'Tenhle svět jsme už postavili pro 80 až 100 lidí.'],
      delka: ['Jeden den', 'Za den si firma dohodne nová pravidla. Začít podle nich fungovat trvá déle.'],
      kde: ['Na míru vaší firmě', 'Místo i podobu světa připravíme podle vás.'],
      uvnitr: ['Přechodový rituál', 'Celá firma spolu projde ze startupu do dospělosti.'],
      odnes: ['Vlastní pravidla spolupráce', 'Vaši lidé si je napíšou sami, takže jsou opravdu jejich.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den si firma dohodne nová pravidla. Potom s vámi pracujeme přímo ve vaší firmě, aby podle nich začala fungovat.'],
      kde: ['Na míru a potom u vás ve firmě', 'Svět připravíme podle vás. Potom pracujeme přímo ve vaší firmě.'],
      uvnitr: ['Každý kvartál jedna změna', 'Začíná to přechodovým rituálem. Na konci každého kvartálu se v běžném provozu ukáže, jestli změna drží.'],
      odnes: ['Firmu, která podle svých pravidel funguje', 'Co se v provozu neosvědčí, vaši lidé cestou přepíšou.'] } } },
  red: { nazev: 'Ředitel', veta: 'Svět, kde ředitel uvidí, proč rozhodnutí končí na jeho stole, a začne je delegovat.', neon: '#f08a63', obraz: 1, dno: '#0d1214', stred: { l: [.5, .35], p: [.5, .30] }, cil: { l: [.5, .84], p: [.5, .525] },
    znak: { koho: 'Pro ředitele', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když vás firma nepustí ani na dovolenou', 'Víte, že byste měli delegovat. Rozhodnutí ale z různých důvodů nejde předat dál a končí na vašem stole.'],
      koho: ['Pro ředitele nebo majitele', 'Pro jednoho člověka, za kterým ve firmě chodí všichni ostatní.'],
      delka: ['Jeden den', 'Za den uvidíte, proč se k vám rozhodnutí vracejí a která z nich jdou delegovat.'],
      kde: ['U vás ve firmě', 'Svět přivezeme k vám.'],
      uvnitr: ['Zasáhnout smíte třikrát', 'Sedíte za sklem a sledujete firmu, kterou hrají herci. Vidíte, kudy se rozhodnutí dostávají až na stůl ředitele.'],
      odnes: ['První oblast, kterou delegujete', 'Víte, komu ji svěřit a co ten člověk potřebuje, aby v ní mohl rozhodovat.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den uvidíte, proč se k vám rozhodnutí vracejí. Potom s vámi odstraňujeme to, co delegování brání.'],
      kde: ['U vás ve firmě', 'První den přivezeme svět k vám. Potom pracujeme přímo ve vaší firmě.'],
      uvnitr: ['Každý kvartál delegujete jednu oblast', 'Na konci kvartálu odejdete a ukáže se, co ještě potřebuje, aby běžela bez vás.'],
      odnes: ['Firmu, která na vás závisí méně', 'Vezmete si dovolenou a firma vám nevolá kvůli každému rozhodnutí.'] } } },
  man: { nazev: 'Management', veta: 'Svět, kde se vedení firmy naučí rozhodovat bez ředitele.', neon: '#3fe07a', obraz: 1, dno: '#0a140f', stred: { l: [.5, .52], p: [.5, .42] }, cil: { l: [.5, .86], p: [.5, .54] },
    znak: { koho: 'Pro vedení', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když vedení čeká, co řekne ředitel', 'Lidé z vedení chodí za ředitelem s každou důležitou věcí a firma mezitím stojí.'],
      koho: ['Pro vedení firmy', 'Pro lidi, kteří mají svou oblast na starosti, ale rozhodnutí nechávají na řediteli.'],
      delka: ['Jeden den', 'Za den vedení uvidí, co na ředitele čeká zbytečně. Naučit se o tom rozhodovat trvá déle.'],
      kde: ['U vás ve firmě', 'Ředitel na ten den odejde.'],
      uvnitr: ['Ředitelovo křeslo je prázdné', 'Na stole leží skutečná rozhodnutí, která na něj čekají. Do večera je vedení udělá, nebo škrtne.'],
      odnes: ['Rozhodnutí, která už na nikoho nečekají', 'A jasno v tom, o čem příště rozhodne vedení.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den vedení uvidí, co na ředitele čeká zbytečně. Potom se s naší pomocí učí o tom rozhodovat.'],
      kde: ['U vás ve firmě', 'Ředitel odejde jen na první den. Potom s vedením pracujeme v jeho běžné práci.'],
      uvnitr: ['Každý kvartál převezme vedení jednu oblast', 'Ředitel ji deleguje i s právem rozhodnout. Na konci kvartálu se ukáže, jestli běží bez něj.'],
      odnes: ['Vedení, které rozhoduje samo', 'Firma pak bude na řediteli záviset méně.'] } } },
  sys: { nazev: 'Systém', veta: 'Svět, kde uvidíte, co všechno ve firmě vede přes ředitele, a začnete to měnit.', neon: '#ee6bff', obraz: 1, dno: '#110d24', stred: { l: [.5, .42], p: [.5, .42] }, cil: { l: [.5, .84], p: [.5, .55] },
    znak: { koho: 'Pro lidi z provozu', delka: '1 den', kde: 'U vás' }, body: {
      kdy: ['Když ve firmě všechno vede přes ředitele', 'Nikdo neví, kdo smí rozhodnout. Každý proto jde radši rovnou za ním.'],
      koho: ['Pro lidi, kterým práce prochází rukama', 'Pro všechny, kdo na zakázce pracují, od objednávky až po fakturu.'],
      delka: ['Jeden den', 'Za den uvidíte, co všechno vede přes ředitele. Změnit to trvá déle.'],
      kde: ['U vás ve firmě', 'Jednu místnost proměníme v síť z vašich skutečných postupů.'],
      uvnitr: ['V poledne zhasne místo, přes které vede všechno', 'Uvidíte, co se ve firmě zastaví, když tam ředitel není.'],
      odnes: ['Postupy, které nestojí na řediteli', 'U každého je jasné, kdo rozhoduje a co k tomu potřebuje vědět.'] },
    dlouha: { znak: { delka: 'Od 1 kvartálu' }, body: {
      delka: ['Nejméně jeden kvartál', 'První den uvidíte, co všechno vede přes ředitele. Potom s vámi postupy měníme přímo ve firmě.'],
      kde: ['U vás ve firmě', 'První den proměníme jednu místnost v síť vašich postupů. Potom pracujeme přímo ve vaší firmě.'],
      uvnitr: ['Postupy měníte jeden po druhém', 'Začnete třeba reklamací nebo schválením faktury. Na konci kvartálu se ukáže, jestli to běží bez ředitele.'],
      odnes: ['Firmu, ve které je jasné, kdo rozhoduje', 'Za ředitelem chodí jen to, co má doopravdy rozhodnout on.'] } } },
};
