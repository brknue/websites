// Where the news comes from and which tab it lands in. No DOM here, so test.mjs can run it in Node.

// [id, tab name, words that also put a general outlet's story in this tab]
// shortcut: word matching misfiles some stories ("Turkey" the bird), swap for a classifier if that gets annoying
export const GROUPS = [
  ['', [
    ['all', 'All news'],
    ['top', 'Most covered'],
    ['breaking', 'Breaking'],
  ]],
  ['World', [
    ['world', 'World', /\b(united nations|UN security council|world leaders|foreign minister|diplomats?|summit)\b/i],
    ['politics', 'Politics', /\b(trump|vance|congress|senat(e|ors?)|white house|elections?|parliament|republicans?|democrats?|prime minister|president|lawmakers?|governor|ballots?|veto(es|ed)?|impeach\w*)\b/i],
    ['us', 'United States', /\b(U\.S\.|US|Trump|Congress|White House|FBI|Pentagon|California|Texas|Florida|New York)\b/],
    ['local', 'US local news'],
    ['uk', 'United Kingdom', /\b(UK|Britain|British|England|Scotland|Wales|London|Downing Street|NHS)\b/],
    ['europe', 'Europe', /\b(EU|Europe|European|Brussels|German|Germany|French|France|Italy|Spain|Poland|Ukraine|Netherlands|Sweden|Norway|Greece|Hungary|Russia|Russian)\b/],
    ['mideast', 'Middle East', /\b(Israeli?|Gaza|West Bank|Iran|Iranian|Iraq|Syria|Lebanon|Hamas|Hezbollah|Houthis?|Yemen|Saudi|Qatar|UAE|Türkiye|Turkey|Turkish|Erdo[gğ]an)\b/],
    ['asia', 'Asia and Pacific', /\b(China|Chinese|Beijing|Japan|Japanese|Tokyo|India|Pakistan|Korean?|Taiwan|Hong Kong|Philippines?|Indonesia|Vietnam|Thailand|Myanmar|Afghanistan|Bangladesh|Australian?|New Zealand)\b/],
    ['africa', 'Africa', /\b(African?|Nigeria|Kenya|Sudan|Ethiopia|Egypt|Congo|Ghana|Somalia|Mali|Niger|Uganda|Morocco|Tunisia|Libya|Algeria|Zimbabwe|Rwanda|Senegal)\b/],
    ['americas', 'Canada and Latin America', /\b(Canada|Canadian|Ontario|Quebec|Mexic(o|an)|Brazil|Argentina|Venezuelan?|Colombia|Cuban?|Haiti|Chile|Peru|Ecuador|Latin America)\b/],
    ['war', 'War and defense', /\b(war|airstrikes?|missiles?|drones?|troops|military|ceasefire|shelling|invasion|nuclear weapons?|navy|air force|pentagon|nato|warplanes?)\b/i],
    ['law', 'Law and crime', /\b(supreme court|judges?|lawsuits?|sues|sued|courts?|prosecutors?|convicted|sentenced|police|murder|arrest(s|ed)?|shooting|fraud)\b/i],
  ]],
  ['Money and tech', [
    ['business', 'Business', /\b(stocks?|shares|inflation|tariffs?|earnings|ipo|econom(y|ic)|mergers?|acquisition|layoffs|interest rates?|central bank|federal reserve|wall street|dow|nasdaq)\b/i],
    ['crypto', 'Crypto', /\b(bitcoin|btc|ethereum|crypto(currency|currencies)?|stablecoins?|blockchain|solana|coinbase|binance)\b/i],
    ['tech', 'Technology', /\b(Apple|Google|Microsoft|Amazon|Meta|Nvidia|OpenAI|iPhone|Android|Samsung|TikTok|[Ss]oftware|[Ss]tartups?|[Ss]emiconductors?|[Ss]martphones?|[Cc]hips?)\b/],
    ['ai', 'AI', /\b(AI|A\.I\.|OpenAI|ChatGPT|GPT|Anthropic|Claude|Gemini|DeepMind|LLMs?|[Cc]hatbots?|[Aa]rtificial intelligence|[Mm]achine learning)\b/],
    ['security', 'Cybersecurity', /\b(hack(s|ed|ers?|ing)?|ransomware|malware|data breach(es)?|cyber\w*|phishing|vulnerabilit(y|ies)|zero-day|spyware)\b/i],
    ['cars', 'Cars', /\b(electric vehicles?|evs?|tesla|automakers?|toyota|volkswagen|bmw|suvs?|pickup trucks?)\b/i],
  ]],
  ['Science and planet', [
    ['science', 'Science', /\b(scientists?|physic(s|ists?)|biolog(y|ists?)|researchers|fossils?|dna|quantum|archaeolog(y|ists?)|astronom(y|ers?)|dinosaurs?)\b/i],
    ['space', 'Space', /\b(nasa|spacex|rockets?|satellites?|astronauts?|asteroids?|starship|telescopes?|galax(y|ies)|lunar|spacecraft)\b/i],
    ['health', 'Health', /\b(health|vaccines?|cancer|virus|outbreaks?|hospitals?|fda|cdc|covid|measles|flu|diseases?)\b/i],
    ['climate', 'Climate', /\b(climate|emissions|carbon|renewables?|wildfires?|heat ?waves?|fossil fuels?|solar power|wind farms?|droughts?)\b/i],
    ['geography', 'Geography', /\b(earthquakes?|volcano(es)?|volcanic|eruptions?|tsunamis?|hurricanes?|typhoons?|cyclones?|flood(s|ing)?|landslides?|glaciers?|mountains?|rivers?|oceans?|arctic|antarctica?)\b/i],
    ['history', 'History', /\b(historians?|history of|ancient|archaeolog(y|ists?)|medieval|world war (i|ii|one|two)|roman empire)\b/i],
    ['education', 'Education', /\b(schools?|universit(y|ies)|students?|teachers?|colleges|campus)\b/i],
  ]],
  ['Play and culture', [
    ['games', 'Games', /\b(video ?games?|nintendo|playstation|ps5|xbox|steam deck|gta|grand theft auto|gamers?|esports|fortnite|minecraft|roblox)\b/i],
    ['sports', 'Sports', /\b(nfl|nba|mlb|nhl|fifa|world cup|premier league|olympics?|football|soccer|tennis|basketball|baseball|cricket|formula 1|f1|grand prix|quarterback)\b/i],
    ['screen', 'Movies and TV', /\b(movies?|films?|box office|netflix|hbo|disney|hollywood|oscars?|actors?|actress|tv series)\b/i],
    ['music', 'Music', /\b(albums?|singers?|songs?|concerts?|grammys?|rappers?|spotify|musicians?)\b/i],
    ['books', 'Books and art', /\b(novels?|novelists?|books?|museums?|paintings?|painters?|exhibitions?|sculptures?|poets?|poetry)\b/i],
    ['style', 'Style and design', /\b(fashion|runway|architects?|architecture|interior design)\b/i],
    ['food', 'Food', /\b(recipes?|restaurants?|chefs?|cooking|wines?|cuisine)\b/i],
    ['travel', 'Travel', /\b(travel(l?ers?|l?ing)?|airlines?|airports?|flights|tourists?|tourism|hotels?|cruises?)\b/i],
  ]],
  // these stories stay out of the English tabs
  ['Other languages', [
    ['de', 'Deutsch'],
    ['tr', 'Türkçe'],
    ['fr', 'Français'],
    ['es', 'Español'],
    ['it', 'Italiano'],
    ['pt', 'Português'],
    ['nl', 'Nederlands'],
    ['pl', 'Polski'],
    ['nordic', 'Nordic'],
    ['cs', 'Čeština'],
    ['el', 'Ελληνικά'],
    ['hu', 'Magyar'],
    ['ro', 'Română'],
    ['ru', 'Русский'],
    ['ua', 'Українська'],
    ['ar', 'العربية'],
    ['fa', 'فارسی'],
    ['he', 'עברית'],
    ['hi', 'हिन्दी'],
    ['ne', 'नेपाली'],
    ['bn', 'বাংলা'],
    ['ur', 'اردو'],
    ['id', 'Indonesia'],
    ['vi', 'Tiếng Việt'],
    ['zh', '中文'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['more', 'More languages'],
  ]],
];
export const TOPICS = GROUPS.flatMap(g => g[1]);
export const LANGS = GROUPS.at(-1)[1].map(t => t[0]);
export const isForeign = source => source.topics.some(t => LANGS.includes(t));

// name | Bluesky account ID (pushed live) or feed address (fetched by relay.mjs) | tabs | "direct" if browsers may read the feed themselves
// Left out on purpose: outlets under the EU broadcasting ban (RT, Sputnik, RIA Novosti...). EU courts apply it to free private websites too.
export const SOURCES = `
Reuters | did:plc:jbvnehrrdqoulco4rf5gxg5r | world
AP | did:plc:a67zdrt4nl2tv2qojpngogbq | world us
The New York Times | did:plc:eclio37ymobqex2ncko63h4r | world us
The Guardian | did:plc:vovinwhtulbsx4mwfw26r5ni | world uk
The Washington Post | did:plc:k5nskatzhyxersjilvtnz4lh | us politics
The Wall Street Journal | did:plc:i3fhjvvkbmirhyu4aeihhrnv | business us
The Economist | did:plc:mhzk3blh4pfxo3fqh2meowbb | world business
Bloomberg | did:plc:uewxgchsjy4kmtu7dcxa77us | business
Financial Times | did:plc:5u54z2qgkq43dh2nzwzdbbhb | business world
NPR | did:plc:ln72v57ivz2g46uqf4xxqiuh | us
ProPublica | did:plc:k4jt6heuiamymgi46yeuxtpt | us
Politico | did:plc:yf6hctt2ug3qyfty4in64yob | politics us
Politico Europe | did:plc:bak7f4b3jsiqlpyo6o4ejaji | politics europe
Axios | did:plc:f6avy7jkujdhusski5n64joj | us politics
Semafor | did:plc:2jwxoziacifmtqa5felhqms6 | world politics
CNN | did:plc:dzezcmpb3fhcpns4n4xm4ur5 | world us
NBC News | did:plc:wmho6q2uiyktkam3jsvrms3s | us
CBS News | did:plc:3bxtpdpr73tf7tldv5q4oyqc | us
USA Today | did:plc:2h5oj7dfciesiknuazc3s3mo | us
Los Angeles Times | did:plc:d2jith367s6ybc3ldsusgdae | us
New York Post | did:plc:ck7aajho5ziqo6lrs64rm4oc | us
Newsweek | did:plc:aonrplpou355iyrtvtimbj2q | us
National Review | did:plc:wjta7o5uszx7zkukisqlknho | politics us
Reason | did:plc:mnm4mcooyknue6u3yswglgzl | politics us
The Bulwark | did:plc:aunpu65mdrhwfie7ynymlzeh | politics us
The Hill | did:plc:longoqrn76dzlzuczatyu6np | politics us
Mother Jones | did:plc:qobvnkudcv3zlaklxxjduqoi | politics us
The Intercept | did:plc:vtwv2edeyhasfqgd53x5yius | politics us
Democracy Now! | did:plc:yosojsta3nm5qiod5zqixzur | politics world
The Daily Beast | did:plc:xzlvsk4ty7ecwigbjpxah6yb | politics us
Slate | did:plc:wwiikm77cjmgpjn7i7iao43p | us
Vox | did:plc:telglo5rrcxytqro5nqha3pt | politics us
The Atlantic | did:plc:nyxviptfyic2lvuorkr5yy3y | us
The New Yorker | did:plc:t2dfq4ktezmwjdnjjaygw4bl | us books
The Times | did:plc:klknudxgybzgrr4nkyjm2owg | uk
The Independent | did:plc:yc54nj2zlnqrdotewpkbrauy | uk world
Channel 4 News | did:plc:572hutetu6rfcrof4jyzm6xi | uk
BBC Newsnight | did:plc:ym6a73dx7kibs6fksyuzewem | uk politics
Euronews | did:plc:6uybbvnd3pfjh5oztjngzdss | europe world
The Kyiv Independent | did:plc:yazbevg3wkzp5llnzb44tqgh | war europe
Ukrainska Pravda | did:plc:miwyf5eoyo33nj2y4gzilfc5 | war europe
Meduza | did:plc:kpkqu7odzhelr2idxytethe7 | europe
The Moscow Times | did:plc:dfbxu43srqkd2xplm2qborth | europe
Bellingcat | did:plc:sb54dpdfefflykmf5bcfvr7t | war world
Institute for the Study of War | did:plc:wtm3vnk3ohjx6fhrmundh4kz | war
The War Zone | did:plc:xjwthfz6kxrtd7r2gvuk5x7o | war
Breaking Defense | did:plc:ji4gwgftlixz67y5rpcjulk7 | war
Al Jazeera | did:plc:2lofqead276vtc5647ye7sl2 | world mideast
The Times of Israel | did:plc:pcqzb7h2f5f3hyxvjuphjvdm | mideast
+972 Magazine | did:plc:lcc4e7mhwmtblkk4m2bv4vuq | mideast
Turkish Minute | did:plc:6epg2k22rhswiqaumgrqaqma | mideast
The Japan Times | did:plc:rddeinqb45gzem3n3zyma7im | asia
Nikkei Asia | did:plc:chrnwu7dgtrbnqjboekecqrg | asia business
The Hindu | did:plc:ppvk7zgqniviafvy46nl6op3 | asia
Scroll.in | did:plc:ibwdymi2pdjcfscefihqcaj6 | asia
Hong Kong Free Press | did:plc:ayvwywv74nznrdd5nxera5wa | asia
The Diplomat | did:plc:xta63iqnrhi7tzp7y7b2mppi | asia politics
ABC News Australia | did:plc:7v6ep3lckb5f2uaw62b4khev | asia
The Globe and Mail | did:plc:y3xrmnwvkvsq4tqcsgwch4na | americas
Toronto Star | did:plc:w5pxbmkjntxfw6mt4emennhv | americas
Global News Canada | did:plc:dl733qoamovlx7pxkcymfbvi | americas
Business Insider | did:plc:azsiq6a5plbpa7ekw7pdrnum | business
Forbes | did:plc:2w45zyhuklwihpdc7oj3mi63 | business
Fortune | did:plc:cl7awuutp2yyt7umofer4djk | business
CNBC | did:plc:m7ks2xhfuku7errrtfjux2lg | business
MarketWatch | did:plc:mkvth2qwl7mohbagow7macxl | business
Decrypt | did:plc:iqoyar2mdkpg6mskhmri3nr6 | crypto
TechCrunch | did:plc:vtpyqvwce4x6gpa5dcizqecy | tech
The Verge | did:plc:7exlcsle4mjfhu3wnhcgizz6 | tech
Wired | did:plc:inz4fkbbp7ms3ixufw6xuvdi | tech
Ars Technica | did:plc:wld6fad6xsm4tz4kfkoikun2 | tech
Engadget | did:plc:hpnjvcdy2eb4f7wmrdfuka3h | tech
404 Media | did:plc:vcepp6trx4vpe5ourxso4tjl | tech
Gizmodo | did:plc:f3ph3ymzcnhpchwqiu4u37g2 | tech
MIT Technology Review | did:plc:n6ntylxdpoo74zfscij4zpwr | tech ai science
The Register | did:plc:bz67dxqh5nmjl5it36xylqyy | tech
9to5Mac | did:plc:bgakgsp7rz6ioyaqbvd7p7ew | tech
Android Authority | did:plc:u5z5pkxbqlvzxwtgggrxv3uw | tech
The Information | did:plc:2zrav4rcsqjxswz6yxo45uiw | tech business
Rest of World | did:plc:hbdc3q6k5lforao5vyuarvsp | tech world
BleepingComputer | did:plc:kbdifeeymt5ppkl4gtq3i7be | security tech
Nature | did:plc:vrsppvjc5fysqnm2zshiirey | science
Science | did:plc:vqgovau5gkirnk3ss5qwjdmz | science
New Scientist | did:plc:546qgaw5whiyfktyiyzv4z3p | science
Scientific American | did:plc:37pcjmimq6jng6hwbkufdmt3 | science
Quanta Magazine | did:plc:vfktz6qe6vy7serr3wqutpzt | science
Live Science | did:plc:wlbw52lc3gb5qzg5dltpd3gj | science
Eos | did:plc:ino5jojviampvldwhtrdjxr7 | geography science
Space.com | did:plc:7rwabpmvyln22hq5vbsuq2ks | space
European Space Agency | did:plc:yqfmy2p54vqgekrcz5zzykhl | space
NASASpaceflight | did:plc:yifpqamzwvp3g4szr44mz37r | space
Spaceflight Now | did:plc:cbjn5rfoo4owohtvovqdqoss | space
STAT | did:plc:dawci6skpmelnlja3lygz3p7 | health
KFF Health News | did:plc:ptqslujurlrnncmzlhq5sscu | health
World Health Organization | did:plc:univ47kzorwxjih3lqzrnwmv | health
The Lancet | did:plc:ypu6bwefbbzhcvojdj7mz657 | health
The BMJ | did:plc:r2tqb4cbjkgt4ntcmby64lav | health
Carbon Brief | did:plc:2d6kuvaoa7qi6bq5cwq4isee | climate
Grist | did:plc:ngqdkvttdmzsbwb2mngquwip | climate
Inside Climate News | did:plc:zme3usssbyhtqtg2rsilkeh4 | climate
Mongabay | did:plc:nrepv6pvm5zcexreteqt4axg | climate geography
US National Weather Service | did:plc:pfot5zyhod4cxwc5gfhzds4i | geography
History Today | did:plc:a4shi6ynzwugeipylngfiwqw | history
Polygon | did:plc:ft4gwdn3b552cg4eidqfz7gm | games
Kotaku | did:plc:rf5rjvyifjlycsgeoilzjxag | games
IGN | did:plc:xwqgusybtrpm67tcwqdfmzvy | games
GameSpot | did:plc:u3h37fd6wwb3fsybvrcu4hqq | games
PC Gamer | did:plc:xfftitftvsd6ucolk4xwcrt4 | games
Eurogamer | did:plc:33wdmcwpkvsckk4sqcnsav42 | games
Rock Paper Shotgun | did:plc:m5wvwfth6pdkxyoee7ug3v2v | games
Video Games Chronicle | did:plc:udi5cqdsuhu55agzykpvmdgv | games
GamesIndustry.biz | did:plc:jxpcdjq45e4e3izvobsuoyl4 | games
Nintendo Life | did:plc:qap6gpor3iaifteqmkmqvklu | games
Push Square | did:plc:hujltddmjfnnuprynlr72ytu | games
Pure Xbox | did:plc:bn7vg3sxfk5mz4qqte226mu7 | games
Aftermath | did:plc:66c5dzsjoocyuwls45m4is7x | games
Insider Gaming | did:plc:ydes4m2jwf7vjoygesyaqxoy | games
Gematsu | did:plc:f6jharuhwg5szxe22rfijybf | games
Giant Bomb | did:plc:n46qe2qoi6qgo6fbknctquzi | games
Time Extension | did:plc:b4sogb3vzndeu2g7rbeocuez | games
ESPN | did:plc:x7d6j54pm22ufehkes6jo4jf | sports
The Athletic | did:plc:b2kutgxqlltwc6lhs724cfwr | sports
Defector | did:plc:n2kurkne2vwpccuqwz37ggdm | sports
Deadline | did:plc:sanfemo6qfnbaxdoi2q2vnvl | screen
The Hollywood Reporter | did:plc:5ldkg26osbcsbbktk4n6kfr3 | screen
IndieWire | did:plc:vvclu5gn722rmop3be267ncq | screen
Entertainment Weekly | did:plc:inf7mzxur3tdo4m425qnumra | screen
The A.V. Club | did:plc:kwxpje5qog6wwndagwbssatp | screen music
Vulture | did:plc:sfvkd7mmhdpilq6zwiomisqe | screen
Rolling Stone | did:plc:vf32tdeunh3ra6nvclxhmeuo | music
Stereogum | did:plc:r5qqbgz6n5huvcsvzzm6fsit | music
Billboard | did:plc:sobuuoeq2fx72o26vpoclgki | music
Hyperallergic | did:plc:4isvv7q3p52sbntcd3npzh7s | books
Literary Hub | did:plc:lkyhqocxaxemokytpa42ghrc | books
Electrek | did:plc:7qwkxkh4lz2unhehubhbhpt5 | cars climate
InsideEVs | did:plc:3ez2pmoyablhgfw6rkfmv65n | cars
The Chronicle of Higher Education | did:plc:jwucxa4tonukvnam72rec6gk | education
Inside Higher Ed | did:plc:q5jyiiwq2phghraetyo2tkvt | education
Education Week | did:plc:d4pjfx6ffloqzjcaivjy2vmg | education
Chalkbeat | did:plc:y522fbumuj7imq3pmyehyqwi | education
Lawfare | did:plc:bj6a7q7sbqu2vil6bviysjgg | law politics
The Marshall Project | did:plc:kpdw2o2y5peja6svswklrmdu | law
SCOTUSblog | did:plc:wjki6t3z6bafzdk6wackqkdt | law us
Der Spiegel | did:plc:6xofcnvvojjnmggqx43zghwh | de
Die Zeit | did:plc:42pjb4dy3p3ubiekmwpkthen | de
taz | did:plc:zorx72vm56gtgv4hzl66q4zm | de
Neue Zürcher Zeitung | did:plc:mx2psjx4bmhoa4fld24c6gla | de
Der Standard | did:plc:h3fqal74ubgzp3lfnsucbhrp | de
heise online | did:plc:zv657bpskxtjkvbdd5wymjam | de
netzpolitik.org | did:plc:bd2ad25frux6jav66chr6aiw | de
Correctiv | did:plc:v5mboqluilyug3mttyhllji6 | de
bianet | did:plc:buwsdogku5xzejw7ywnksh62 | tr
T24 | did:plc:dmxzoee6ereouni6ckcn24g6 | tr
Medyascope | did:plc:g6zxncjh5mjdn6ybkbyey7ob | tr
Diken | did:plc:o2a363e2fst5bhkqxrjj723a | tr
Evrensel | did:plc:rybzrr76ncswlo4dhfhdogvw | tr
BirGün | did:plc:h6uhk56herhjsw4xatoa3a5l | tr
DW Türkçe | did:plc:auynixbqfdyatj2es4lglgzz | tr
Le Monde | did:plc:qqxqxgdu5z3he2piqfbfaku4 | fr
France 24 | did:plc:wkreszch2k4mumsrlkeaflgn | fr
AFP | did:plc:ffccycfh6c6pmxwkhvq5clkv | fr
El País | did:plc:u6mkbcgviwlbhuwqirmhcgu3 | es
Fox News | https://moxie.foxnews.com/google-publisher/latest.xml | us | direct
Fox News | https://moxie.foxnews.com/google-publisher/politics.xml | politics us | direct
Fox News | https://moxie.foxnews.com/google-publisher/world.xml | world | direct
Fox News | https://moxie.foxnews.com/google-publisher/travel.xml | travel | direct
Fox Business | https://moxie.foxbusiness.com/google-publisher/latest.xml | business | direct
Newsmax | https://www.newsmax.com/rss/Newsfront/1/ | us politics | direct
Daily Caller | https://dailycaller.com/feed/ | us politics | direct
Just the News | https://justthenews.com/rss.xml | us politics | direct
ABC News | https://abcnews.com/abcnews/topstories | us world | direct
DW | https://rss.dw.com/rdf/rss-en-world | world | direct
DW | https://rss.dw.com/rdf/rss-en-eu | europe | direct
DW | https://rss.dw.com/rdf/rss-en-africa | africa | direct
DW | https://rss.dw.com/rdf/rss-en-asia | asia | direct
DW | https://rss.dw.com/rdf/rss-en-sports | sports | direct
Global Times (Chinese state media) | https://www.globaltimes.cn/rss/outbrain.xml | asia world | direct
Dawn | https://www.dawn.com/feeds/home | asia | direct
Agência Brasil | https://agenciabrasil.ebc.com.br/en/rss/ultimasnoticias/feed.xml | americas | direct
The Wall Street Journal | https://feeds.content.dowjones.io/public/rss/RSSWorldNews | world | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml | politics us | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Africa.xml | africa | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Americas.xml | americas | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml | asia | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml | europe | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/MiddleEast.xml | mideast | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Science.xml | science | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Space.xml | space | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Health.xml | health | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml | climate | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Education.xml | education | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Movies.xml | screen | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Music.xml | music | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Books.xml | books | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml | food | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml | travel | direct
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Automobiles.xml | cars | direct
Wired | https://www.wired.com/feed/tag/ai/latest/rss | ai tech | direct
Wired | https://www.wired.com/feed/category/security/latest/rss | security tech | direct
Google (company blog) | https://blog.google/rss/ | tech ai | direct
NASA | https://www.nasa.gov/news-release/feed/ | space | direct
USGS earthquakes | https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.atom | geography | direct
Atlas Obscura | https://www.atlasobscura.com/feeds/latest | geography history travel | direct
ESPN | https://www.espn.com/espn/rss/news | sports | direct
ESPN | https://www.espn.com/espn/rss/soccer/news | sports | direct
ESPN | https://www.espn.com/espn/rss/nba/news | sports | direct
ESPN | https://www.espn.com/espn/rss/nfl/news | sports | direct
ESPN | https://www.espn.com/espn/rss/f1/news | sports cars | direct
Pitchfork | https://pitchfork.com/feed/feed-news/rss | music | direct
Vogue | https://www.vogue.com/feed/rss | style | direct
Architectural Digest | https://www.architecturaldigest.com/feed/rss | style | direct
Bon Appétit | https://www.bonappetit.com/feed/rss | food | direct
Epicurious | https://www.epicurious.com/feed/rss | food | direct
Condé Nast Traveler | https://www.cntraveler.com/feed/rss | travel | direct
Tagesschau | https://www.tagesschau.de/index~rss2.xml | de | direct
DW | https://rss.dw.com/xml/rss-de-all | de | direct
Cumhuriyet | https://www.cumhuriyet.com.tr/rss/son_dakika.xml | tr | direct
Sözcü | https://www.sozcu.com.tr/feeds-rss-category-sozcu | tr | direct
Sabah | https://www.sabah.com.tr/rss/anasayfa.xml | tr | direct
The Irish Times | did:plc:465tbrqfeduj3lhludc6nbog | uk europe
The National (UAE) | did:plc:4d3enxq3fk4ukwwupihczbjg | mideast world
Flamman | did:plc:ws5khw442zah6lsk3xckco3j | nordic
Hebdo24 | did:plc:ffklf7oun2ylldoxxswer7ms | americas
The Journal | did:plc:qjaqauwzfmqz3uzauuufhrc4 | uk europe
NewsGuard Reality Check | did:plc:ario2wqucwe6br3nylcn4hcu | politics
Sludge | did:plc:mocru4f3wv372zm6zlhsgygs | politics us
CPAC | did:plc:znj4lppxrevean47mjt57bcn | americas politics
RTÉ News | did:plc:ecd7o2kgjtaq2exh2uwa7hhd | uk europe
Unicorn Riot | did:plc:yun5yzvbtyt6oge4h35rg2jd | us
ICv2 | did:plc:2gxa53n56oxyujchwejcgi6w | games
PNAS | did:plc:cvhduyk4ukre2drmboh2z3mi | science
New England Journal of Medicine | did:plc:mgwrki6irihfcatu2v347soc | health
The New Republic | did:plc:g6zrpwmibpkb6nkfweuns3mr | politics us
Religion News Service | did:plc:mjwatbcziskf47sa54xyo7oj | us
The Lancet Infectious Diseases | did:plc:npcw2hrau6zkfk2yfmqmesbm | health
Them | did:plc:xykp5w5h2mrygh52ewntdh6q | us
The Public Domain Review | did:plc:ywdrhkssnvgtfyujsz45jnlb | history books
The Quietus | did:plc:y2ybhbqm6wmacobtl7g3465k | music
The Advocate | did:plc:j3ompincleuckl2aavhsofmt | us
Liberal Currents | did:plc:ifsuximqaivczh4fie2opnuk | politics us
The Cold Magazine | did:plc:n4gawwwpmgcx6xxcjwtnpxxx | style
Verfassungsblog | did:plc:lwsmic4fvtzizgyujtgczkgv | law europe
Colossal | did:plc:uvhtqlf2lnpxilszteynolpt | books
Clinical Infectious Diseases | did:plc:j37pt33gzm5mnjgwy4k6eneo | health
Irish Independent | did:plc:icd56uykfng4xugfg74zh42k | uk europe
New York Times Opinion | did:plc:yllqcfu4oy424rlfpnzj32ka | us politics
Oksijen | did:plc:nv7apin4uufml5jk7rlco2g2 | tr
Out | did:plc:rwp6t67rcnrdwioi6nvfjmcv | us
Pasquines | did:plc:amp57iowkpfmf33lhi2qoty7 | us
HuffPost | did:plc:j4eroku3volozvv6ljsnnfec | politics us
Unseen Japan | did:plc:jnehbkznzqgkq7syfepggvso | asia
The World | did:plc:iyw6e6ugwyafyvdsrcxbf7nd | world
The Downballot | did:plc:alqdxbp33ceoyly2o46nvcrc | politics us
Task & Purpose | did:plc:n7vewipv66m3h4uzztvstr5z | war us
Bridge Michigan | did:plc:xt7i3comh7mhbz53szvhrlv2 | local
60 Minutes | did:plc:73jwzrvo4ijvwsf4pgn6ptlu | us
Zeteo | did:plc:554uh3zchoid3tyseo2mfml5 | politics us
Popular Science | did:plc:cd6ux7irsx263pzcjddtgkfj | science
Nature Reviews Cancer | did:plc:dn6fixr3gc5fqz6uqotfmesh | health
Retraction Watch | did:plc:fi7n3ciupc4o3iktnd4nenon | science
The Nation | did:plc:qtjpurf5fsptp3dhi52kksl6 | politics us
NOTUS | did:plc:dv5spjpqtyui6kpqktnsfh57 | politics us
Sentient | did:plc:nei2i6pnezzm3wb33rpfokpv | climate
EdSource | did:plc:n7llidtskrknpr6eg5em44gk | education
People | did:plc:2fz6cb5skwlpndswyo3pubgt | screen
The Guardian US | did:plc:nl32untxngcg74dl3w7scd74 | us
9to5Google | did:plc:4z4m44eu62tzlmkqxfkkhagt | tech
AppleInsider | did:plc:nxmjxl2wiyat43p3gikkt37w | tech
Raw Story | did:plc:4fjlxgdpuqxfqnzvvbj56q5f | politics us
The Desk | did:plc:kpwytzm7k5f2ase336d3oyqt | business
Techmeme | did:plc:pv7fudnt4dspurzdnyq73pfe | tech
Automaton West | did:plc:uzrrhkfyjrfdsynj2voztcf2 | games
Steam Deck HQ | did:plc:fhg5qqiytjxgodqqdhgoibor | games
Anime News Network | did:plc:lxy2qcslv2mw5hlpwh7w5c2t | screen
Vanity Fair | did:plc:hkams7ev6zrn3oiwxd7qhodc | us screen
Architects' Journal | did:plc:5gdzyympcgw7uuhdog2eqiwx | style
Inc. | did:plc:dmaz35evsaf3izu7um6srisz | business
Empire | did:plc:pp5hr2e5evpr4lto52hnkt2t | screen
The New York Review of Books | did:plc:omf7ijgofbpg6qdivyv7mio4 | books
Prospect | did:plc:cn6pb5ywkbtqicg4drteegjr | uk politics
London Review of Books | did:plc:63zjpqfhowjsbfl26dipg3e2 | books
Consumer Reports | did:plc:gsytyhzjivwhl7whwbzmtoxt | business
Science News | did:plc:mhjqpvjvyzpj4pso7ux2tekh | science
InStyle | did:plc:wziphbwum5soj3iuxn67u5zk | style
Australian Aviation | did:plc:qwchdoxpnkaskud37a4dyszj | travel asia
Press Gazette | did:plc:m44am22qggkwh6xqvddql3ss | uk business
Saveur | did:plc:gtue7ejromq5kcyuisouyut4 | food
The Baffler | did:plc:zqjl36khne6765ssivwrigco | politics us
The Skeptic | did:plc:t2ibqjzvytiwspyarqhjwshg | science
New York Magazine | did:plc:wwbpna4jtw66gj6c3pksbiad | us
Page Six | did:plc:hfyj7jg3kewvindqovjgtmkr | screen
IEEE Spectrum | did:plc:3ori47h6ct6hi3b6oahn73lj | tech science
The 19th | did:plc:da7brobfvrhj77u5ao2sxmld | politics us
The Business Journals | did:plc:777newmi4lyf3edemasdgcl2 | business
Global Voices | did:plc:5x3a6jke5p3ni7mnpd57ijhw | world
The Dallas Morning News | did:plc:h5s3fxfvfxsle5q6j4p3ozfv | local
AlterNet | did:plc:rexmsjdf35cmdtbdymey7q2q | politics us
AL.com | did:plc:efaygq5wmdltls3erhg57gyp | local
Above the Law | did:plc:umsi5nfbe6iws2uqbtrlh76g | law
The Aviation Herald | did:plc:mwfi7n2bbvi2ivfxaotkw4rb | travel
The Free Press | did:plc:cjhcn6w72ovtxfzpvcuk4gwz | politics us
Boing Boing | did:plc:i243uudlyj6njfil6ddywa7k | tech
Common Dreams | did:plc:tiriierad73thyvjczaphg6v | politics us
CNET | did:plc:opwy3eh6o4dxfs4xelniiahy | tech
Crikey | did:plc:6suks5qgacqnboxtvvtdfxgh | asia politics
Daily Kos | did:plc:gchmzqms7ibr2fkpzggmufoe | politics us
Breitbart | did:plc:ixaay4mtxw5lj4a457vohlrr | politics us
Financial Post | did:plc:6l5tof2dpgyynqukyzmx2vvy | business americas
Deseret News | did:plc:ynwa33gtvzflpay5wzazrv2i | local
Fox Sports | did:plc:tggqsif4geczcpwooyx5duh3 | sports
Futurism | did:plc:7gqm7rb6fxdu7silt4xvykow | tech science
Fast Company | did:plc:rekelktn5jkrlzdnkc5376ot | business
Foreign Policy | did:plc:m5mauk2a3xu2j5nbjbzifm4z | world politics
High Country News | did:plc:t6fn7dhk6c34cpa3vcqubmdf | climate us
ICIJ | did:plc:qnhy4hutfhm2lyx4geipgoer | law world
In These Times | did:plc:cfzbwufjuxhaaicdiokevr5c | politics us
Kyiv Post | did:plc:gzqhucwylp2oah35ra76oyju | war europe
The Lever | did:plc:6yssvglnid5s3n3p5f4u4tfq | politics us
Jacobin | did:plc:32mm7ailep2hqm4fp6gjwlqp | politics us
Mashable | did:plc:uzu6z3zjy2dictoinpy7olci | tech
MacRumors | did:plc:piu6o3yjztvb2lzpxqeerabi | tech
Mediaite | did:plc:4m2mvqumu72dar3pcm2tpebi | politics us
National Journal | did:plc:gbvhrh3goznoqdrkutxxchge | politics us
OCCRP | did:plc:axqfxntrrgfanh4pguuhsknp | law world
Nieman Lab | did:plc:xfq2h4jv25kw3fzzgwjxli46 | business
Prism | did:plc:fyw2ww4fdhthaxdrvir6mo7y | us
Pulitzer Center | did:plc:o4eb2b7sbwtp7fk4hnecsnlb | world
Reveal | did:plc:k4maxxm5bzs2v3dl7owporyy | us
SB Nation | did:plc:cywy7vw3shrn7vp3ybgfrx33 | sports
The Trace | did:plc:rpwduj2dvwfb3qkzev3eraad | law us
Teen Vogue | did:plc:fjcvcs6upfmk4hnne7lgnptf | style
TheGrio | did:plc:t25dlsrxwsyyirersl6r46qq | us
The Real News | did:plc:ywctiyaggtbo7chgt6h57ns4 | politics us
The American Prospect | did:plc:5ckgrxzxfa5wf3lxepnh45s2 | politics us
The Week | did:plc:qidlhwceimpyhu24bntyvtfi | us
Truthout | did:plc:whmdtfaoue7x2xxgl4cch3dm | politics us
Talking Points Memo | did:plc:x7srox3it3f7oynvzjbfeq4e | politics us
U.S. News & World Report | did:plc:qceqbyky6jmnos2sffhtdewr | us
UnHerd | did:plc:dbhob4ehbowinclgen27ype2 | politics uk
VentureBeat | did:plc:s3spr3itveysw2qr7br3g7gt | tech ai
Votebeat | did:plc:zwwgrkndlqqmmb5zz6n4nkwi | politics us
TMZ | did:plc:olmedmssj6wvrpvekb72bstb | screen
Windows Central | did:plc:ptsyvd33abmzafcu67wjmaxd | tech
Rappler | did:plc:zcsop6sjapkb5vlahd24pddv | asia
GB News | did:plc:oznbnvgr7dmvddiyvr7dih52 | uk politics
ScienceDaily | did:plc:ox2kiwcr2xmn32p25g472pp7 | science
PCMag | did:plc:vgolo6ixo4ou4ranvccpybkn | tech
/Film | did:plc:6q3i2mq4ihs32fzy576kzfdx | screen
The Race | did:plc:s4necl2s2csfk7oqqbeu7ltp | sports cars
ARTnews | did:plc:qmauiky5tnbiylsp3fkxtrx6 | books
Jalopnik | did:plc:u3g566kgzqyotzfdtdks7hvc | cars
Boston.com | did:plc:lzcshngqcu5va5mrpodf6rae | local
Siliconera | did:plc:k2znobm2uaoutib2w6ikfith | games
The Art Newspaper | did:plc:kidqad2a7o5exg7oimrx4j47 | books
9to5Linux | did:plc:q2lgdrnxhqbpto4gsnvrjmme | tech
Rapporteur | did:plc:npdxsw4zvih4gcyqppoql7qk | europe politics
MS NOW | did:plc:ofbkqcjzvm6gtwuufsubnkaf | politics us
PLOS Biology | did:plc:5522ztebtekoor5efelihqhb | science
Politiken | did:plc:pvao7wm4e4b3c7rtco4vh766 | nordic
Daily Mirror | did:plc:shxqhlplcrwpegumqqltpvzz | uk
New York Daily News | did:plc:7yvfc6kvlaw5she7qxjawoxo | local
De Volkskrant | did:plc:ass4aukj7qniiiswynzx24xa | nl
WOZ Die Wochenzeitung | did:plc:xquhy4rsycojmgogeza5xbnu | de
Politis | did:plc:oj6rklu3kys7xf37e2kmlnl5 | fr
The Philadelphia Inquirer | did:plc:a3anzwkj4bnz2w6mglhs4xfe | local
Les Échos | did:plc:tuwg4bd73p5m7jrrmjhl2jix | fr
Boston Globe | did:plc:yfmsl73ryoitvecltfl6lkjd | local
Chicago Sun-Times | did:plc:kttkuxc264c4fkrhzxxw6q4p | local
Jyllands-Posten | did:plc:cuqdjbbk4fzeyhdugnlaybho | nordic
Orlando Sentinel | did:plc:g5n6tmh54utzmwjregfbb7ul | local
The Salt Lake Tribune | did:plc:ank6pz6hhgvrtmwg7rmmw4fo | local
Anchorage Daily News | did:plc:xex64fxbwpgu75pcgvjtaygs | local
Arrêt sur images | did:plc:jmusvarqn5czqikhnqdmjyum | fr
Kleine Zeitung | did:plc:bwen64mq2ljvtawmfywyc3x3 | de
Le Soir | did:plc:drxqcoxx5lgv2tue57fgnxcj | fr
The Oregonian | did:plc:hhqzjk3wuvan75wdnacitt2m | local
Público (Spain) | did:plc:obruk6nipsroeivgkqwpowgt | es
Gazeta Wyborcza | did:plc:t7zuqso6lxw5luyr36cbqb25 | pl
The Denver Post | did:plc:d2vg3ev62rmv4zrivswlpeim | local
Belfast Telegraph | did:plc:kivgvcwv4eryqmok6e7aj4o6 | uk
Arizona Daily Star | did:plc:fbpm6yrbmwygblnlkotfbydw | local
El Periódico Mediterráneo | did:plc:pcgeqpfazgq7zcbtg3snrazf | es
The Texas Tribune | did:plc:e5tpuleqbitliydj7npaotqg | local
Sentinel Colorado | did:plc:7opo7wtokbnglq3k4pjfwzpw | local
Atlántico Diario | did:plc:ykmlwsshokovzb4f4q6wjunf | es
Les Jours | did:plc:fleaqu2yloy5vpnb3wamdp6m | fr
South Florida Sun Sentinel | did:plc:rj7zy2kvxhs6yeyjnjp7ha6q | local
Honolulu Civil Beat | did:plc:2xqepxu7fppn2plwwkq4tf4h | local
Colorado Sun | did:plc:iwlynwlkj7eiiy25mpxuqyrj | local
Hebdo24 (Haiti) | did:plc:w2xt52gb27u26rrvangidxaj | fr
El Salto | did:plc:u4f2dhrpagoslzmymah4tgzp | es
Hebdo24 (español) | did:plc:lrhur5pfbxv6ruvelhvtdtzs | es
Chicago Tribune | did:plc:jszy2fvtipwprnjhe7pxytfv | local
Metro Times | did:plc:rgjzmhf77ewrsmxmyxaolsxn | local
Arkansas Times | did:plc:5itwfznzbay2z4hnnc5fltoq | local
Staten Island Advance | did:plc:6wfnj54hmvfdy2kdvpn6t3px | local
Diário Carioca | did:plc:rdywx4pfmz3bdfpmy35puy43 | pt
El Periódico de España | did:plc:7sjltsqfndwf5hzxxw3pg7gn | es
Blick | did:plc:y56e3uwbw6wh6oqyaecsboen | de
The Triibe | did:plc:n63xghnqpcastaqblq74rhts | local
Cult MTL | did:plc:6hnkpvshsxjgot5figjyardd | americas
WBUR | did:plc:4xks4szk6ck5zvyojnofnyat | local
Lusa News Agency | did:plc:dzyt7vqzcsuj2ld5epcqt2gq | pt
Agencia EFE | did:plc:ybty5x2ny6ydl4hh6rxqezdo | es
Minnesota Public Radio | did:plc:fdxer5tprzxl37rsut4forhj | local
Republik | did:plc:th3zzcnpmaqx4ilgenl6rag5 | de
Übermedien | did:plc:zx3fea4j6a4m5ior3332q2l5 | de
De Correspondent | did:plc:u7gjifeh4gxmompxjrugvunu | nl
rabble.ca | did:plc:5uiemesimg6azf6ga362jsx5 | americas
ComputerBase | did:plc:yv7pogy7iyeiksowtjecdiii | de
The Narwhal | did:plc:sxywaaocdrjp7aywbhsqpjn7 | americas
Public Sénat | did:plc:3fku6rbchamq3symzjznprwy | fr
Stuttgarter Zeitung | did:plc:5vw4wmai6jlgjm24eak2bjn7 | de
The Sun | did:plc:fzr736hkn2st5s3znnoagnc3 | uk
Winnipeg Free Press | did:plc:cakwbuh7mddm7nnwp2dvbpmq | americas
Asahi Shimbun | did:plc:jjsp4yintqgp3akcm5adklfc | ja
Dagbladet Information | did:plc:jhglrf4jb5jp4lleylz3bsiy | nordic
Star Tribune | did:plc:tutkpqtfsfdql5rj3j4bygq6 | local
El Mundo | did:plc:ztowliscqq4nqsehamjasrow | es
Nikkei | did:plc:pkypwfeznavoxxfhabonvy6v | ja
Houston Chronicle | did:plc:k5wontugfwb4lv7nwonarkqw | local
Le Parisien | did:plc:anpfslmr5xhyw7oqzai3dprd | fr
De Morgen | did:plc:6oy7hvraackzt2fy7duur62q | nl
Sankei Shimbun | did:plc:hqv2k5usgdwzgvkgbh3nters | ja
NRC | did:plc:bvkk4kkuavnhqrwapc34wtfp | nl
L'Humanité | did:plc:vaats7pht5zoubxm6zaxq2zd | fr
Folha de S. Paulo | did:plc:aduoxavv4nlceto54tgu3fjr | pt
Elbe-Jeetzel-Zeitung | did:plc:dbh3m7rxdywondnwsze3r5vd | de
Público (Portugal) | did:plc:t6xm4zrxilskfwjta2x7lu56 | pt
La Libre Belgique | did:plc:e6dbovlsokffoxeo7pdnzkap | fr
Stuttgarter Nachrichten | did:plc:ixho2ebslmstn4u5fth2vaae | de
La Croix | did:plc:lv3e3gevfzmjvjcauffv4sjp | fr
The Atlanta Journal-Constitution | did:plc:igtkaualghs4sjh4kreza346 | local
Libération | did:plc:uo4didwt5qe4onrscbmqwvwm | fr
The i Paper | did:plc:4sqb5ugga4lhhrkkuw2sa5oi | uk
La Presse | did:plc:scwrdl3lzhvpfnju2lcleqv7 | fr
Jot Down | did:plc:d5mv3pozw523rzxq52lj36qs | es
De Groene Amsterdammer | did:plc:xpftwxnjd6qa4c72i2grsch5 | nl
Mediapart | did:plc:2egpzsea27fru2vkrjgdw2ob | fr
an.schläge | did:plc:fxtejy5jwwqwgitxlxxjhtpc | de
TV2 Nord | did:plc:jipdamxwkcy55cr4qvvor2am | nordic
Oregon Public Broadcasting | did:plc:3qqoasoyamvrk7azqz6hesyu | local
HuffPost France | did:plc:3dkkhd6dqiqswrxnitge3axp | fr
Numerama | did:plc:kc53xgnevbecrg7xaimmfexh | fr
StreetPress | did:plc:oc4vdaapdvl4rpxg7szifvqv | fr
il Post | did:plc:edlhbnew2fu4x3huxgrtybsp | it
VPRO | did:plc:nebsb2twfs5neuodud4fqlje | nl
elDiario.es | did:plc:sv2ivxvf7fxchmo2xamo3wwx | es
20 minutos | did:plc:7zw6euiay4tdf7mphq2opnks | es
Next | did:plc:o4gygiehiqr7hcpyicprn6w4 | fr
HuffPost Japan | did:plc:e2eyb5u372c5mmcse2n3lmvg | ja
Halifax Examiner | did:plc:i3y3mqlyx6lxanlv4ntzyr4g | americas
Rue89 Strasbourg | did:plc:rtsmx6pozn2d5qnsxrrk3x3n | fr
L'Informé | did:plc:tdyjwg5a35ykrz3fxsswnrol | fr
Electomanía | did:plc:wyw23dnvqzfzonok6fwcwt6m | es
Uusi Juttu | did:plc:gcvjtuwpcbyvmromc5nbxkar | nordic
Apache.be | did:plc:c4jddnjz44jgq2gmh4itrpch | nl
TV 2 Kosmopol | did:plc:z5w3drikkimpirg4tco5kkuy | nordic
The Frontier | did:plc:4tkmgatvahasmp2wa2unqahk | local
The Mill | did:plc:zovz77gxmkublkqufvyln6gv | uk
SFGate | did:plc:rgjellvwttc64uxvvssqdxjf | local
Frandroid | did:plc:vbhvpqudswo72vskdfr34idm | fr
KFVS (Missouri) | did:plc:3wutqjkojdawxlnkum7pzjd2 | local
WWBT (Richmond) | did:plc:qo5jqf7y2rnx74hdcdqv3qk7 | local
WMBF | did:plc:4y6u3rjyibwgx6v7blvjwhcq | local
WOIO | did:plc:e6ctbnpzvdv3jbr66q5rqu2k | local
WSFA | did:plc:nw2emc4ifcypcggaj7lqn23i | local
WKYT | did:plc:2igueruvey72aaalsudi3tck | local
WFSB | did:plc:oetunpozp6fjudghkpo7u3xa | local
WISH | did:plc:55hgu6rzcfky7dmrgmntl37k | local
WGHP | did:plc:u5zknu245yjfruwdddtzhcax | local
WCJB | did:plc:wngul27kw5b5hhijqqt5pnac | local
KWQC | did:plc:rdh2m2gj7jirrsbn2b6ancb7 | local
KXAN | did:plc:n2udhcg3p7juntqi4t45lgvi | local
WAFB | did:plc:xr6qlfqtxh4xvbaouah2l5fp | local
WBAY | did:plc:dokqyshtogx2vheccmpjst3p | local
KEYC | did:plc:5ekfk6hhug76nsysfodxcdob | local
WBRC | did:plc:oij3kslf6ae75wq7vw37otsv | local
The Washington State Standard | did:plc:26375peygwnrijoepmy2fdcs | local
WBTV | did:plc:gwpec66uscxnwivhqqy3rwjc | local
Nevada Current | did:plc:urwpdgnxjy5yuffn4p5dshzq | local
KMOV | did:plc:eooyolh73z4je3ku6qfrjlzi | local
Maryland Matters | did:plc:z4w37wv4de5jf7kxatkqu6tg | local
Ohio Capital Journal | did:plc:wobd7kca6ine2hjnyoaxsbai | local
KSLA | did:plc:z23pyyfl76g2qm5myqqa7pqg | local
Key Biscayne Independent | did:plc:piw7k5k2p2pxvzbuzurptgg5 | local
NDR | did:plc:46gspxu3aehikdcmmegutcxd | de
Kansas Reflector | did:plc:i34es6mhnq6urasndlgl75np | local
Finans.dk | did:plc:pru765sx5kjcjtujgfm3stcm | nordic
Omroep West | did:plc:rl6oqojadhuwfqzvt2tiw5yp | nl
Xtra | did:plc:ja4psx2qzpxj2hxefvcg6edn | americas
Le Canard enchaîné | did:plc:uj54w5cel35z7qy3hk5zch4h | fr
Surplus Magazin | did:plc:3jfxza5pmdzn2ljz5oot6gco | de
c’t | did:plc:dztegzw5hfpz2k3ci6iliru6 | de
CTXT | did:plc:nfgjiprpvndz2zzl2as3zp2d | es
RTV Noord | did:plc:eam4l6dmfj6e7636imskbxha | nl
KJZZ | did:plc:mm257txsufvf7wdyfyomwzht | local
WAMU | did:plc:63fajmyefk6vzoeszbwwodha | local
The Okinawa Times | did:plc:dgceln2kvoy53iaa45zed3ah | ja
France Inter | did:plc:biwhb222rpid6vfji4j2uj3m | fr
KGOU | did:plc:m6b6irknutbcnrfkogxxreff | local
KUER | did:plc:qhkusjlqo7pjdlbo2kr5kmoj | local
Cabin Radio | did:plc:4j57tftvmydigwkoigb23atj | americas
KUOW | did:plc:sgpikk2uv7446555gx2mawpz | local
Radio France Internationale | did:plc:vvlpfarso2eojm2xpzc7qrd7 | fr
Franceinfo | did:plc:vb7d3zz6khc7zqcg7743eqiq | fr
Bon Pote | did:plc:yvxxxti5p2msnfh5kmzwa5f7 | fr
Volksverpetzer | did:plc:x7vfp7rt4gbywara7ljm5e2s | de
France Culture | did:plc:3qyubes27sne6inqymxi4b4j | fr
Charlie Hebdo | did:plc:vm2tsoixg7vsygrolxd4rrho | fr
VRT NWS | did:plc:rzjix5b5fwl3lhbxccsb5m5u | nl
Diario AS | did:plc:vwc3u2sqfxdykd2m6qu3p74b | es
rbb24 | did:plc:ngf6rc26wedybjnf7zfmoab3 | de
Pivot | did:plc:xlfhbyh3rq3zl5l4wfhaegrk | fr
Minnesota Reformer | did:plc:rft4lsp7ze5tju4c7is3jjoh | local
CalMatters | did:plc:ivdi2bkorynmqxsfctxowtd4 | local
Florida Phoenix | did:plc:dxekfy3igx7lx7ityl2tnxhr | local
The Tyee | did:plc:ormie3tjweyhnqckjlzowoxg | americas
amerika21 | did:plc:blyrrgzbmsvf2cz4wq5su3en | de
Hynerd.it | did:plc:fqd4v5l5i3wb6spnq6bgavuk | it
Montana Free Press | did:plc:6wd6s3q5kkmdviqfyfqcodeb | local
47NEWS | did:plc:2glsctd3tl6sj2o2jun4yae2 | ja
TechRaptor | did:plc:i6pf5kdady54hqmw3lklaonc | games
Reporterre | did:plc:2htr6vzopp6mejep7qcpszru | fr
Vooks | did:plc:hwhcmz7fbw3r4vsvavcflsgx | games
GameQuarter | did:plc:r477ubb3hpsh3ragvc4qm3qh | nl
MMORPG.com | did:plc:cn3utwyawunrf762tq3xzisw | games
GamingOnLinux | did:plc:m5dcinlrpxq6rm2uficksxp7 | games
AUTOMATON | did:plc:ibbg3ztlfdbcq4hzzf76tgk3 | ja
Kicker | did:plc:fbs7q5ymtsv6kbokagsk6dan | de
Canard PC | did:plc:fo6penalzy3u5beqrbbyqmlv | fr
The Texas Observer | did:plc:jctoa2xp3a5gko5wppjv2lwf | local
Revista Fórum | did:plc:22u3xlfdxqxyzva2fsljotcy | pt
The Walrus | did:plc:3ckyrkyjlpj572zxqruf4dt4 | americas
DWDL.de | did:plc:6inolvn72bv7lttrmwncnqbk | de
20 Minutes | did:plc:is4wo5w4agxdv2cmymo5iylf | fr
ABC15 Arizona | did:plc:y3odnoigzv23dxj7443yrhto | local
Adnkronos | did:plc:54wero62tdsdfluvqrxae7v6 | it
ABC (Spain) | did:plc:j22lmfbgns43aqcy5rzhavx3 | es
Agência Pública | did:plc:vddzwedvsevjcqx3nj3petvt | pt
Alaska Public Media | did:plc:wskdvbgdhv722jigmgjtkapm | local
Alaska’s News Source | did:plc:xama3o24aged6w4kckdfecv6 | local
Alabama Reporter | did:plc:ptkn43a4zzxxxoy5ctyrhf7j | local
Arizona Center for Investigative Reporting | did:plc:s77urqiybb5zsio7xqoqarek | local
A Tarde | did:plc:rnudtu7intuvlaz2dh2267pw | pt
Baltimore Banner | did:plc:jlrkasnphblmno5psz4aueaq | local
The Badger Project | did:plc:gp5vsqm56r53sgeymnr6re2i | local
The Berkeleyside | did:plc:jceywqgqoex7q2iulakf7gdi | local
Arizona Republic | did:plc:2ck3eeyct4de6x3ie2rzfwua | local
Berkshire Eagle | did:plc:aqotfv4fmmuzup3ji2da35wf | local
Belleville News Democrat | did:plc:3cbu2tr56nbpspt5yc7tmwkb | local
Bellingham Herald | did:plc:53zi7khtpw25gvvob743rlra | local
Billings Gazette | did:plc:vt3tf2nqbbjq3uuleb6p3uig | local
Block Club Chicago | did:plc:nrkefxef43of7hny4ynmjv43 | local
BFMTV | did:plc:wb4ovhhcrif6cp66oe2pqx7i | fr
Bradenton Herald | did:plc:phue5fflw7msjl3xlka2pg52 | local
Boston Herald | did:plc:lvskzens75zwt65unep2mwjf | local
Calgary Herald | did:plc:wz2qyzl4g547jhajifdzkfq2 | americas
Centre Daily Times | did:plc:lxznsd3ptjw2pciypijjgvj7 | local
Civio | did:plc:7vjtlgafwyly6d5rgs2kun3k | es
Chequeado | did:plc:b6fj3sr43q7qfgwcfcaphsze | es
Chicago Reader | did:plc:4x3oxnyrnuljmts3fdcmvpap | local
Cuestión Pública | did:plc:lrlfoqqc5cdcrlsgl7haqrqf | es
Daily Herald | did:plc:7sbmp4d7uaybccgj7ojjwo2h | local
Daily Record | did:plc:kxwjbod4cqrkrk5okcgw7gx6 | uk
The Columbus Dispatch | did:plc:2n4hrjv7fhqzps2ii45gsq3l | local
East Bay Times | did:plc:brk4hddiyzyfoy7ewjnmml75 | local
El Nuevo Herald | did:plc:7askh36spyqdtxrsscvhf26e | es
Daily Camera | did:plc:bizh7l7i3n7sa5wlooscvg5u | local
San Antonio Express-News | did:plc:5ewlawns3rzlbl6s2d7pj6l4 | local
Detroit News | did:plc:ax7hyxuychp2tqbauseifsgl | local
The Fresno Bee | did:plc:rcizb7dtzyjtkvjgs4iwwfio | local
Detroit Free Press | did:plc:c7lzsq6djrsjglznmbrihch6 | local
Fox News | did:plc:6pwit4ctv4egvys3qyqmgbi6 | us politics
Evening Standard | did:plc:jnrunyjrvpsiwcljmm47ycsz | uk
Gazeta do Povo | did:plc:znediwf5jgqxeuoyqckubsec | pt
Cedar Rapids Gazette | did:plc:rey2wzuuejowtqhqj6blqso7 | local
Hell Gate | did:plc:ivseckn32uuldbxyt3qqlsyv | local
Idaho Statesman | did:plc:34oczqbiju7ej4nouljyzrs6 | local
Lexington Herald-Leader | did:plc:gvzwhu73dhdj6u2lfe73fuhd | local
Gothamist | did:plc:hmpywdrszq4ven4pavxjnme2 | local
The Island Packet | did:plc:ozuqb3bvo2ilslc6vaehbwqd | local
inewsource | did:plc:qfdvuvhy3whqujsy4m7f3z3x | local
Le Journal de Montréal | did:plc:fqtlx4aba5mnf2mk3nqs5ne5 | fr
Injustice Watch | did:plc:zjfi4ivpyr2gi276446uvu23 | local
Wichita Eagle | did:plc:ldrenvc2f2ze3x4fql3zmotl | local
O Globo | did:plc:iddtdjw5gujvbxbzjm45wlgb | pt
KCRG | did:plc:bpee36jjhsimgitjmkdvqwoi | local
Lincoln Journal Star | did:plc:y5l7alfp6orou647tpisqvgg | local
KING5 | did:plc:zuczfxtiepgm6jdy6d2g5uvk | local
Kansas City Star | did:plc:dciyat2v5iciokcf2fhevlpy | local
KCUR | did:plc:sqmnzr3anuw6kzcggoz46vfq | local
KTLA | did:plc:7gl5wleptmfgwbvafua26omf | local
Krone Zeitung | did:plc:hlwalauu6akt6fyrlcpkogzk | de
KVUE | did:plc:7vzn242g4tv2qo33vwrpwew4 | local
KQED | did:plc:tfarp66t435fwavtxkk73vqq | local
LAist | did:plc:kosvedukjcyvdfv64zltdauy | local
Cadena SER | did:plc:cgtt2xmdufwgh6msvt7vvpg2 | es
La Stampa | did:plc:kstx35lr4o3sdv7i7n24oeml | it
La Opinión A Coruña | did:plc:4oupzxai4ltnc75nncp4cyow | es
La Vanguardia | did:plc:ma7n4u3bhcyc5bznvk7fsgkh | es
Jiji Press | did:plc:2xffucsoetzz3x44vpa46t6g | ja
The Ledger-Enquirer | did:plc:37cykxvrvoxp6f5hlrq2632z | local
Le Devoir | did:plc:buri5e2ky6wzn5cvor7owkzh | fr
Le Figaro | did:plc:znu3bmhx5mx2icucilix5rpa | fr
L’Obs | did:plc:xhye77kvlv7vddwpapebsljj | fr
Maine Monitor | did:plc:fx2wrqyrs5i3amd52w3banxz | local
The Morning Call | did:plc:l7jgubjvekubyowfxgwka6ca | local
Merced Sun Star | did:plc:aih644zr7bjcrorztxwv6poe | local
Mercury News | did:plc:nm5rp6ilbkq6xheb32dhg2w6 | local
Miami Herald | did:plc:7blh5fitc6pgieykmlugwtxo | local
MinnPost | did:plc:hprjqyhf6h7pmoil5lp32gbt | local
The Modesto Bee | did:plc:qm5ivgnwpgatixgvuix6lar2 | local
Missouri Independent | did:plc:qwnijadipydkcilpki6ufzrq | local
Mission Local | did:plc:4r42hbtyzfmbblk6u55uqzes | local
Mississippi Today | did:plc:pqhfm2b2wqbjvivyf3bcidrp | local
Mississippi Free Press | did:plc:wb4judvgfjbiqu646hkggjxc | local
The News & Observer | did:plc:pzt2hepn3ta77cjehoyec6xn | local
NBC10 Philadelphia | did:plc:xtnri6sf3ur76egadpfepyju | local
NBC Bay Area | did:plc:hfjravhji4k4oehia5kyjbxz | local
New Hampshire Public Radio | did:plc:3jhhctkcinqodre6jihudhfq | local
New York Focus | did:plc:htnh75yxvugm7c54squy5jrr | local
ORF News | did:plc:vzg75rmsnjub6xaf5oay7jks | de
Oregon Capital Chronicle | did:plc:ax6ujwaxjlij5qr3wxygdezp | local
The Oaklandside | did:plc:b6mumnkn2bejhck75lnh4dl6 | local
Ottawa Citizen | did:plc:p3ounric4vjiajmut2ypasfs | americas
Omelete | did:plc:6prff56oixj32vbxn3lsnk42 | pt
Portland Mercury | did:plc:vtroe3vx43ypg55fs7kjbroi | local
Las Vegas Review-Journal | did:plc:jlvkinzciddqxkn67uytcbyb | local
Sacramento Bee | did:plc:ljuh3omrnp3oep7ibvgdrvli | local
Scottish Sun | did:plc:y6btdntnerleq4yaoyogjvrq | uk
San Francisco Chronicle | did:plc:niws4datih6dforyd7y22km4 | local
Richmond Times-Dispatch | did:plc:33rv6sc62chojhe2er64eshh | local
The San Francisco Standard | did:plc:2c7afebp7enocvuvbp4u5yam | local
Seattle Times | did:plc:74jigfry77xzedl5tmhim2c5 | local
San Luis Obispo Tribune | did:plc:sxgp5ntviizefohb4kuh3ydp | local
Spotlight PA | did:plc:e4pvftikrav25n6nkhdtivnk | local
Source New Mexico | did:plc:nktip32cux7iv2jkfub6hoqd | local
Austin Statesman | did:plc:er4siopvw2sbbzi6tdsqm5qh | local
San Diego Union Tribune | did:plc:zzgopkamp7p7vx4lvnytkxcs | local
Fort Worth Star-Telegram | did:plc:ywmvuzc64nhieavhxy3nsczh | local
St. Louis Post-Dispatch | did:plc:57b74kyjwvbdejdygqghbq2u | local
Sun Herald | did:plc:mtlvbl5midflxvo5ij4urorv | local
Telemundo Chicago | did:plc:mzvce72smvynxbrnb5uwjzet | es
Macon Telegraph | did:plc:3ewzffml3quvohid3hsnfhcs | local
Buffalo News | did:plc:litcz6wgvspamujgsjpzh7b7 | local
The News Tribune | did:plc:pbirk3znfy7asswldb7kpl6t | local
Charlotte Observer | did:plc:o6fx2zgj6vbfno37n7nuq2rl | local
The Olympian | did:plc:ahbutwh5auf4mmlve5547fgu | local
The State (South Carolina) | did:plc:yuhmknyawlfspsxmju672zfs | local
Myrtle Beach Sun News | did:plc:yde6f65eazewsozos42ucs7g | local
Tribune de Lyon | did:plc:d3mdvi6eautf4br7gix4d3fk | fr
Tri-City Herald | did:plc:bcd4l7jlkixa7svv6x3rutfd | local
Voice of San Diego | did:plc:d6qmgv4b4ghoka6wsaohfbeu | local
VG | did:plc:3vkuazpwklx372jxn3wtdgrk | nordic
Última Hora | did:plc:gaaun3b7qst425c4nzxxgxve | es
Vermont Public | did:plc:xiyerlftkhg2qyqjnhhu7otw | local
WBEZ | did:plc:23zwh5cbga32gbcisjlk3b3j | local
WFAA | did:plc:fkyv2jw6fwu32arb3qovihu6 | local
WGN | did:plc:7tko3ivvonbaofz3ekxr2tdf | local
Wisconsin State Journal | did:plc:g447wbzly267ltp3ptv3z6pd | local
Zman Israel | did:plc:tqecjz2v5be3jj7lyfiwf6og | he
n-tv | did:plc:6dmvcqrm7piuxw6eejitwib7 | de
El Punt Avui | did:plc:uojkt5hmipe2asxivjggn5a7 | more
der Freitag | did:plc:oalaoatxe7hlkqbz7kt2e3qm | de
Valor Econômico | did:plc:6zlrep2djswlizvycgdf2lox | pt
Sud Ouest | did:plc:qtupmmogj72y37n7pl4u736w | fr
Deník N | did:plc:fe7cz462lvsuhadx6z35orni | cs
Alternatives économiques | did:plc:baubqpcuoesmvjiimxlers3v | fr
Les Numériques | did:plc:iitrr7lwl6u4rmuctvyo6bbl | fr
actu.fr | did:plc:wjqab6bao5lqixzlpk4axf67 | fr
Basta! | did:plc:6tko42pks4rfcjh7rfqkzmhu | fr
infoLibre | did:plc:a6opduyvouc5jbwpg6fnpb3x | es
Daily Montanan | did:plc:zqxpnlj6l5jkhmgppu2fyo2g | local
Belltower.News | did:plc:op3gzaqejlr2635a3e5j6fko | de
Diario.RED | did:plc:7ksdv5tdc5pgtzjdc3mm6r2g | es
BBC News | https://feeds.bbci.co.uk/news/world/rss.xml | world
BBC News | https://feeds.bbci.co.uk/news/politics/rss.xml | politics uk
BBC News | https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml | us
BBC News | https://feeds.bbci.co.uk/news/health/rss.xml | health
BBC News | https://feeds.bbci.co.uk/news/technology/rss.xml | tech
BBC News | https://feeds.bbci.co.uk/news/world/asia/rss.xml | asia
BBC News | https://feeds.bbci.co.uk/news/world/latin_america/rss.xml | americas
BBC News | https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml | screen
Sky News | https://feeds.skynews.com/feeds/rss/politics.xml | politics uk
Sky News | https://feeds.skynews.com/feeds/rss/world.xml | world
CGTN (Chinese state media) | https://www.cgtn.com/subscribe/rss/section/world.xml | world asia
Channel NewsAsia | https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml | asia | direct
The Straits Times | https://www.straitstimes.com/news/world/rss.xml | world
RNZ | https://www.rnz.co.nz/rss/national.xml | asia
Ynetnews | https://www.ynetnews.com/Integration/StoryRss3082.xml | mideast
Hindustan Times | https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml | asia
Colombia Reports | https://colombiareports.com/feed/ | americas
Tico Times | https://ticotimes.net/feed | americas
National Post | https://nationalpost.com/feed/ | americas
The Gateway Pundit | https://www.thegatewaypundit.com/feed/ | politics us
PJ Media | https://pjmedia.com/feed | politics us
The Post Millennial | https://thepostmillennial.com/index.rss | politics us
The Critic | https://thecritic.co.uk/feed/ | politics uk
The Dispatch | https://thedispatch.com/feed/ | politics us
The Korea Times | https://www.koreatimes.co.kr/www/rss/rss.xml | asia
Morning Star | https://morningstaronline.co.uk/rss.xml | politics uk
Notes from Poland | https://notesfrompoland.com/feed/ | europe
The Herald Zimbabwe (state-owned) | https://www.herald.co.zw/feed/ | africa
World Socialist Web Site | https://www.wsws.org/en/rss.xml | politics world
Buenos Aires Herald | https://buenosairesherald.com/feed | americas
Economic Times | https://economictimes.indiatimes.com/rssfeedstopstories.cms | business asia
Phoronix | https://www.phoronix.com/rss.php | tech
Quillette | https://quillette.com/rss/ | politics
Digital Trends | https://www.digitaltrends.com/feed/ | tech
The Next Web | https://thenextweb.com/feed | tech
TechRadar | https://www.techradar.com/feeds.xml | tech
Military Times | https://www.militarytimes.com/arc/outboundfeeds/rss/ | war
SecurityWeek | https://www.securityweek.com/feed/ | security
CyberScoop | https://cyberscoop.com/feed/ | security
Help Net Security | https://www.helpnetsecurity.com/feed/ | security
Big Think | https://bigthink.com/feed/ | science
Naval News | https://www.navalnews.com/feed/ | war
ZDNet | https://www.zdnet.com/news/rss.xml | tech
Payload | https://payloadspace.com/feed/ | space | direct
Defense One | https://www.defenseone.com/rss/all/ | war
Antiwar.com | https://www.antiwar.com/blog/feed/ | war politics
Hacker News | https://hnrss.org/newest?points=100 | tech
Canary Media | https://www.canarymedia.com/rss.rss | climate
Geographical | https://geographical.co.uk/feed | geography
MedPage Today | https://www.medpagetoday.com/rss/headlines.xml | health
The Motley Fool | https://www.fool.com/feeds/index.aspx | business
Smithsonian Magazine history | https://www.smithsonianmag.com/rss/history/ | history
Universe Today | https://www.universetoday.com/feed | space
Courthouse News | https://www.courthousenews.com/feed/ | law | direct
Steam | https://store.steampowered.com/feeds/news.xml | games
Nintendo Everything | https://nintendoeverything.com/feed/ | games
Yale Environment 360 | https://e360.yale.edu/feed.xml | climate
CBS Sports | https://www.cbssports.com/rss/headlines/ | sports | direct
RacingNews365 | https://racingnews365.com/feed/news.xml | sports cars
Den of Geek | https://www.denofgeek.com/feed/ | screen
NME | https://www.nme.com/feed | music
Loudwire | https://loudwire.com/feed/ | music
WWD | https://wwd.com/feed/ | style
TheGamer | https://www.thegamer.com/feed/ | games
BBC Türkçe | https://feeds.bbci.co.uk/turkce/rss.xml | tr
SpacePolicyOnline | https://spacepolicyonline.com/feed/ | space
The Canary | https://www.thecanary.co/feed/ | politics uk
Game Developer | https://www.gamedeveloper.com/rss.xml | games | direct
Dezeen | https://www.dezeen.com/feed/ | style
Skift | https://skift.com/feed/ | travel
BBC Mundo | https://feeds.bbci.co.uk/mundo/rss.xml | es
Autocar | https://www.autocar.co.uk/rss | cars
t-online | https://www.t-online.de/feed.rss | de
ARD Sportschau | https://www.sportschau.de/index~rss2.xml | de
SRF | https://www.srf.ch/news/bnf/rss/1646 | de | direct
One Mile at a Time | https://onemileatatime.com/feed/ | travel
Road & Track | https://www.roadandtrack.com/rss/all.xml/ | cars
Golem | https://rss.golem.de/rss.php?feed=RSS2.0 | de
Screen Rant | https://screenrant.com/feed/ | screen
Karar | https://www.karar.com/service/rss.php | tr
El Tiempo | https://www.eltiempo.com/rss/colombia.xml | es
Jeune Afrique | https://www.jeuneafrique.com/feed/ | fr
Valeurs actuelles | https://www.valeursactuelles.com/feed | fr
Infobae | https://www.infobae.com/arc/outboundfeeds/rss/ | es
BBC Russian | https://feeds.bbci.co.uk/russian/rss.xml | ru
BBC Arabic | https://feeds.bbci.co.uk/arabic/rss.xml | ar
Handelsblatt | https://www.handelsblatt.com/contentexport/feed/schlagzeilen | de
Il Fatto Quotidiano | https://www.ilfattoquotidiano.it/feed/ | it
RaiNews | https://www.rainews.it/rss/tutti | it
Anadolu Ajansı (Turkish state agency) | https://www.aa.com.tr/tr/rss/default?cat=guncel | tr
BBC Persian | https://feeds.bbci.co.uk/persian/rss.xml | fa
Observador | https://observador.pt/feed/ | pt
NU.nl | https://www.nu.nl/rss/Algemeen | nl
RTP | https://www.rtp.pt/noticias/rss | pt
AD | https://www.ad.nl/home/rss.xml | nl
TVN24 | https://tvn24.pl/najnowsze.xml | pl
Het Laatste Nieuws | https://www.hln.be/home/rss.xml | nl
Do Rzeczy | https://dorzeczy.pl/feed | pl
Expressen | https://feeds.expressen.se/nyheter/ | nordic
DR | https://www.dr.dk/nyheder/service/feeds/senestenyt | nordic
Tichys Einblick | https://www.tichyseinblick.de/feed/ | de
Aftenposten | https://www.aftenposten.no/rss | nordic
BBC Hindi | https://feeds.bbci.co.uk/hindi/rss.xml | hi
BBC Bangla | https://feeds.bbci.co.uk/bengali/rss.xml | bn
BBC Urdu | https://feeds.bbci.co.uk/urdu/rss.xml | ur
The Insider | https://theins.ru/feed | ru
DW Arabic | https://rss.dw.com/rdf/rss-ar-all | ar | direct
Sky News Arabia | https://www.skynewsarabia.com/rss.xml | ar | direct
Haaretz Hebrew | https://www.haaretz.co.il/srv/htz---all-articles | he
Radio-Canada | https://ici.radio-canada.ca/rss/4159 | fr | direct
DW Chinese | https://rss.dw.com/rdf/rss-chi-all | zh | direct
Globes | https://www.globes.co.il/webservice/rss/rssfeeder.asmx/FeederNode?iID=2 | he
BBC Swahili | https://feeds.bbci.co.uk/swahili/rss.xml | more
CNA Taiwan | https://feeds.feedburner.com/rsscna/politics | zh
Mainichi | https://mainichi.jp/rss/etc/mainichi-flash.rss | ja
SVT | https://www.svt.se/nyheter/rss.xml | nordic
Yle | https://feeds.yle.fi/uutiset/v1/majorHeadlines/YLE_UUTISET.rss | nordic
SBS | https://news.sbs.co.kr/news/newsflashRssFeed.do?plink=RSSREADER | ko
Tempo | https://rss.tempo.co/nasional | id
Dainik Jagran | https://rss.jagran.com/rss/news/national.xml | hi
Proto Thema | https://www.protothema.gr/rss | el | direct
Al-Araby Al-Jadeed | https://www.alaraby.co.uk/rss.xml | ar
444 | https://444.hu/feed | hu
Digi24 | https://www.digi24.ro/rss | ro
G4Media | https://www.g4media.ro/feed | ro | direct
VnExpress | https://vnexpress.net/rss/tin-moi-nhat.rss | vi
NHK | https://www.nhk.or.jp/rss/news/cat0.xml | ja
Thanh Niên | https://thanhnien.vn/rss/home.rss | vi
Index | https://index.hu/24ora/rss/ | hu | direct
RTHK | https://rthk.hk/rthk/news/rss/c_expressnews_clocal.xml | zh
Granma (Cuban state media) | https://www.granma.cu/feed | es
BBC News | https://feeds.bbci.co.uk/news/science_and_environment/rss.xml | science climate
BBC News | https://feeds.bbci.co.uk/news/world/middle_east/rss.xml | mideast
BBC News | https://feeds.bbci.co.uk/news/uk/rss.xml | uk
BBC News | https://feeds.bbci.co.uk/news/world/africa/rss.xml | africa
BBC News | https://feeds.bbci.co.uk/news/education/rss.xml | education
BBC News | https://feeds.bbci.co.uk/news/business/rss.xml | business
BBC Sport | https://feeds.bbci.co.uk/sport/rss.xml | sports
BBC News | https://feeds.bbci.co.uk/news/world/europe/rss.xml | europe
Sky News | https://feeds.skynews.com/feeds/rss/uk.xml | uk
TRT World (Turkish state media) | https://www.trtworld.com/feed/rss.xml | world mideast
The Straits Times | https://www.straitstimes.com/news/asia/rss.xml | asia
UN News | https://news.un.org/feed/subscribe/en/news/all/rss.xml | world
NZ Herald | https://www.nzherald.co.nz/arc/outboundfeeds/rss/curated/78/?outputType=xml | asia
Hindustan Times | https://www.hindustantimes.com/feeds/rss/world-news/rssfeed.xml | asia
Haaretz | https://www.haaretz.com/srv/haaretz-latest-headlines | mideast
Iran International | https://www.iranintl.com/en/feed | mideast
Vanguard Nigeria | https://www.vanguardngr.com/feed/ | africa | direct
Nation Africa | https://nation.africa/kenya/rss.xml | africa
The American Conservative | https://www.theamericanconservative.com/feed/ | politics us
Havana Times | https://havanatimes.org/feed/ | americas
CBC News | https://www.cbc.ca/webfeed/rss/rss-topstories | americas
The Grayzone | https://thegrayzone.com/feed/ | politics world
Daily Signal | https://www.dailysignal.com/feed/ | politics us
The New Arab | https://www.newarab.com/rss.xml | mideast
Metro | https://metro.co.uk/feed/ | uk
Novara Media | https://novaramedia.com/feed/ | politics uk
The Local Germany | https://feeds.thelocal.com/rss/de | europe
Townhall | https://townhall.com/rss/tipsheet | politics us
US Justice Department | https://www.justice.gov/news/rss?type=press_release | law us
VnExpress International | https://e.vnexpress.net/rss/news.rss | asia
Jamaica Gleaner | https://jamaica-gleaner.com/feed/rss.xml | americas
Business Standard | https://www.business-standard.com/rss/latest.rss | business asia
MyJoyOnline Ghana | https://www.myjoyonline.com/feed/ | africa
Investing.com | https://www.investing.com/rss/news.rss | business
European Central Bank | https://www.ecb.europa.eu/rss/press.html | business europe
Yle News | https://feeds.yle.fi/uutiset/v1/recent.rss?publisherIds=YLE_NEWS | europe
The Block | https://www.theblock.co/rss.xml | crypto
Euractiv | https://www.euractiv.com/feed/ | europe politics
Balkan Insight | https://balkaninsight.com/feed/ | europe
Consortium News | https://consortiumnews.com/feed/ | politics world
The Decoder | https://the-decoder.com/feed/ | ai
The Korea Herald | https://www.koreaherald.com/rss/newsAll | asia
MarkTechPost | https://www.marktechpost.com/feed/ | ai
GeekWire | https://www.geekwire.com/feed/ | tech
CISA | https://www.cisa.gov/cybersecurity-advisories/all.xml | security
War on the Rocks | https://warontherocks.com/feed/ | war
SpaceNews | https://spacenews.com/feed/ | space
Tom's Hardware | https://www.tomshardware.com/feeds/all | tech
CleanTechnica | https://cleantechnica.com/feed/ | climate cars
Bangkok Post | https://www.bangkokpost.com/rss/data/topstories.xml | asia
XDA | https://www.xda-developers.com/feed/ | tech
UK Defence Journal | https://ukdefencejournal.org.uk/feed/ | war uk
Lobsters | https://lobste.rs/rss | tech
Washington Free Beacon | https://freebeacon.com/feed/ | politics us
Science Alert | https://www.sciencealert.com/feed | science
The Record | https://therecord.media/feed | security | direct
HistoryExtra | https://www.historyextra.com/feed/ | history | direct
The Watchers | https://watchers.news/feed/ | geography
Destructoid | https://www.destructoid.com/feed/ | games
Cyclingnews | https://www.cyclingnews.com/feeds.xml | sports
Medical Xpress | https://medicalxpress.com/rss-feed/ | health
Nautilus | https://nautil.us/feed/ | science
Xbox Wire | https://news.xbox.com/en-us/feed/ | games
Hypebeast | https://hypebeast.com/feed | style
Brooklyn Vegan | https://www.brooklynvegan.com/feed/ | music | direct
Game Informer | https://www.gameinformer.com/rss.xml | games
Dark Reading | https://www.darkreading.com/rss.xml | security | direct
Stern | https://www.stern.de/feed/standard/all/ | de
junge Welt | https://www.jungewelt.de/feeds/newsticker.rss | de
OdaTV | https://www.odatv.com/rss.xml | tr
Car and Driver | https://www.caranddriver.com/rss/all.xml/ | cars
The PIE News | https://thepienews.com/feed/ | education | direct
SiliconANGLE | https://siliconangle.com/feed/ | tech
Collider | https://collider.com/feed/ | screen
CNews | https://www.cnews.fr/rss.xml | fr
Publishers Weekly | https://www.publishersweekly.com/pw/feeds/recent/index.xml | books
BBC Brasil | https://feeds.bbci.co.uk/portuguese/rss.xml | pt
Tagesspiegel | https://www.tagesspiegel.de/contentexport/feed/home | de
The Points Guy | https://thepointsguy.com/feed/ | travel
RTS | https://www.rts.ch/info/?format=rss/news | fr
El Confidencial | https://rss.elconfidencial.com/espana/ | es
El Universal México | https://www.eluniversal.com.mx/arc/outboundfeeds/rss/?outputType=xml | es
La Nación | https://www.lanacion.com.ar/arc/outboundfeeds/rss/?outputType=xml | es
Yahoo Sports | https://sports.yahoo.com/rss/ | sports
Simple Flying | https://simpleflying.com/feed/ | travel
BBC Ukrainian | https://feeds.bbci.co.uk/ukrainian/rss.xml | ua
NiUS | https://www.nius.de/rss | de
Il Sole 24 Ore | https://www.ilsole24ore.com/rss/italia.xml | it | direct
NOS | https://feeds.nos.nl/nosnieuwsalgemeen | nl
OKDIARIO | https://okdiario.com/feed | es
La Tercera | https://www.latercera.com/arc/outboundfeeds/rss/?outputType=xml | es
Onet | https://wiadomosci.onet.pl/.feed | pl
Expresso | https://feeds.feedburner.com/expresso-geral | pt
Roblox DevForum | https://devforum.roblox.com/c/updates/announcements/36.rss | games
Polsat News | https://www.polsatnews.pl/rss/wszystkie.xml | pl
OKO.press | https://oko.press/feed | pl
Helsingin Sanomat | https://www.hs.fi/rss/tuoreimmat.xml | nordic | direct
Dagens Nyheter | https://www.dn.se/rss/ | nordic
BBC Japanese | https://feeds.bbci.co.uk/japanese/rss.xml | ja
RÚV | https://www.ruv.is/rss/frettir | nordic
DW Russian | https://rss.dw.com/xml/rss-ru-all | ru | direct
BBC Korean | https://feeds.bbci.co.uk/korean/rss.xml | ko
CNN Arabic | https://arabic.cnn.com/api/v1/rss/rss.xml | ar | direct
Al Jazeera Arabic | https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9 | ar
Asharq Al-Awsat | https://aawsat.com/feed | ar
De Telegraaf | https://www.telegraaf.nl/rss | nl
DW Persian | https://rss.dw.com/rdf/rss-per-all | fa | direct
Ynet | https://www.ynet.co.il/Integration/StoryRss2.xml | he
France 24 Arabic | https://www.france24.com/ar/rss | ar
BBC Chinese | https://feeds.bbci.co.uk/zhongwen/simp/rss.xml | zh
RBC | https://rssexport.rbc.ru/rbcnews/news/30/full.rss | ru
RFI Chinese | https://www.rfi.fr/cn/rss | zh
BBC Vietnamese | https://feeds.bbci.co.uk/vietnamese/rss.xml | vi
Liberty Times | https://news.ltn.com.tw/rss/all.xml | zh
Berlingske | https://www.berlingske.dk/content/rss | nordic
NDTV India | https://feeds.feedburner.com/ndtvkhabar-latest | hi
Aftonbladet | https://rss.aftonbladet.se/rss2/small/pages/sections/senastenytt/ | nordic
Chosun Ilbo | https://www.chosun.com/arc/outboundfeeds/rss/?outputType=xml | ko
Artforum | https://www.artforum.com/feed/ | books
Aaj Tak | https://www.aajtak.in/rssfeeds/?id=home | hi
HotNews | https://hotnews.ro/feed | ro
HVG | https://hvg.hu/rss | hu
CNN Indonesia | https://www.cnnindonesia.com/nasional/rss | id
Prothom Alo | https://www.prothomalo.com/feed/ | bn
Ta Nea | https://www.tanea.gr/feed/ | el
Magyar Nemzet | https://magyarnemzet.hu/feed | hu
Radio Free Asia | https://www.rfa.org/mandarin/rss2.xml | zh
Daily News Egypt | https://www.dailynewsegypt.com/feed/ | africa mideast
Antara | https://www.antaranews.com/rss/terkini.xml | id | direct
Detik | https://news.detik.com/berita/rss | id
Kyunghyang Shinmun | https://www.khan.co.kr/rss/rssdata/total_news.xml | ko
Yonhap | https://www.yna.co.kr/rss/news.xml | ko
The Age | https://www.theage.com.au/rss/feed.xml | asia
The Canberra Times | https://www.canberratimes.com.au/rss.xml | asia
The Sydney Morning Herald | https://www.smh.com.au/rss/feed.xml | asia
Brisbane Times | https://www.brisbanetimes.com.au/rss/feed.xml | asia
Independent Australia | https://feeds.feedburner.com/IndependentAustralia | asia politics
PerthNow | https://www.perthnow.com.au/news/feed | asia
The Rio Times | https://riotimesonline.com/feed/ | americas
The Province | https://theprovince.com/feed/ | americas
Toronto Sun | https://torontosun.com/feed/ | americas
The Georgia Straight | https://www.straight.com/rss.xml | americas
The Free Press Journal | https://www.freepressjournal.in/stories.rss | asia
Swarajya | https://prod-qt-images.s3.amazonaws.com/production/swarajya/feed.xml | asia politics
OpIndia | https://feeds.feedburner.com/opindia | asia politics
BusinessLine | https://www.thehindubusinessline.com/feeder/default.rss | business asia
Deccan Chronicle | https://www.deccanchronicle.com/rss_feed/ | asia
News18 | https://www.news18.com/rss/world.xml | asia | direct
India Today | https://www.indiatoday.in/rss/home | asia
DNA India | https://www.dnaindia.com/feeds/india.xml | asia
Irish Mirror | https://www.irishmirror.ie/?service=rss | uk
The 42 | https://www.the42.ie/feed/ | sports
Irish Examiner | https://feeds.feedburner.com/ietopstories | uk
The Local Italy | https://feeds.thelocal.com/rss/it | europe
The Local Spain | https://feeds.thelocal.com/rss/es | europe
Japan Today | https://japantoday.com/feed | asia
Mexico News Daily | https://mexiconewsdaily.com/feed/ | americas
NigerianEye | https://feeds.feedburner.com/Nigerianeye | africa
Daily Post Nigeria | https://dailypost.ng/feed | africa
Legit.ng | https://www.legit.ng/rss/all.rss | africa
Premium Times | https://www.premiumtimesng.com/feed | africa
Nigerian Tribune | https://tribuneonlineng.com/feed/ | africa
The Express Tribune | https://tribune.com.pk/feed/home | asia
The Nation Pakistan | https://nation.com.pk/rss/top-stories | asia
BusinessWorld | https://www.bworldonline.com/feed/ | business asia
The Philippine Star | https://www.philstar.com/rss/headlines | asia
GMA News | https://data.gmanews.tv/gno/rss/news/feed.xml | asia
Moneyweb | https://www.moneyweb.co.za/feed/ | business africa
The South African | https://www.thesouthafrican.com/feed/ | africa
Daily Maverick | https://www.dailymaverick.co.za/dmrss/ | africa
TechCentral | https://techcentral.co.za/feed | tech africa
IOL | https://www.iol.co.za/rss | africa
eNCA | https://www.enca.com/rss.xml | africa
News24 | https://www.news24.com/rss | africa
Euro Weekly News | https://www.euroweeklynews.com/feed/ | europe
FlightGlobal | https://www.flightglobal.com/rss | travel
Stuff | https://www.stuff.co.nz/rss | asia
New Statesman | https://www.newstatesman.com/rss | politics uk
OC Media | https://oc-media.org/rss | europe
ChessBase | https://en.chessbase.com/feed/ | sports
The Telegraph | https://www.telegraph.co.uk/rss | uk
Variety | https://variety.com/feed/ | screen
The Jerusalem Post | https://www.jpost.com/rss/rssfeedsfrontpage.aspx | mideast
SEC | https://www.sec.gov/news/pressreleases.rss | business
South China Morning Post | https://www.scmp.com/rss/91/feed | asia
Spiked | https://www.spiked-online.com/feed/ | politics uk
Daily Express | https://www.express.co.uk/posts/rss/1/news | uk
Daily Sabah (pro-government) | https://www.dailysabah.com/rssFeed/home | mideast
Bitcoin Magazine | https://bitcoinmagazine.com/feed | crypto
Motorsport.com | https://www.motorsport.com/rss/all/news/ | sports cars
Eater | https://www.eater.com/rss/index.xml | food
Dexerto | https://www.dexerto.com/feed/ | games
GamesRadar | https://www.gamesradar.com/rss/ | games
MercoPress | https://mercopress.com/rss | americas
The Federalist | https://thefederalist.com/feed/ | politics us
Washington Examiner | https://www.washingtonexaminer.com/feed/ | politics us
The Washington Times | https://www.washingtontimes.com/rss/headlines/news/politics/ | politics us
Cointelegraph | https://cointelegraph.com/rss | crypto
ZeroHedge | https://www.zerohedge.com/fullrss2.xml | business politics
TIME | https://time.com/feed/ | us world
Phys.org | https://phys.org/rss-feed/ | science
Motor1 | https://www.motor1.com/rss/news/all/ | cars
Autosport | https://www.autosport.com/rss/f1/news/ | sports cars
AllAfrica | https://allafrica.com/tools/headlines/rdf/latest/headlines.rdf | africa
OpenAI (company blog) | https://openai.com/news/rss.xml | ai
RealClearPolitics | https://www.realclearpolitics.com/index.xml | politics us
teleSUR (Venezuelan state media) | https://www.telesurenglish.net/feed/ | americas world
US State Department | https://www.state.gov/rss-feed/press-releases/feed/ | politics world
The Daily Wire | https://www.dailywire.com/feeds/rss.xml | politics us
Blaze Media | https://www.theblaze.com/feeds/feed.rss | politics us
Sky Sports | https://www.skysports.com/rss/12040 | sports
Middle East Eye | https://www.middleeasteye.net/rss | mideast
Africanews | https://www.africanews.com/feed/rss | africa
Anadolu Agency (Turkish state agency) | https://www.aa.com.tr/en/rss/default?cat=guncel | mideast world
US Federal Reserve | https://www.federalreserve.gov/feeds/press_all.xml | business
Smithsonian Magazine | https://www.smithsonianmag.com/rss/latest_articles/ | history science
The Drive | https://www.thedrive.com/feed | cars
Defense News | https://www.defensenews.com/arc/outboundfeeds/rss/ | war
Arab News | https://www.arabnews.com/rss.xml | mideast
CryptoSlate | https://cryptoslate.com/feed/ | crypto
Archaeology Magazine | https://www.archaeology.org/feed | history
Mehr News (Iranian state-affiliated) | https://en.mehrnews.com/rss | mideast
Mehr News Farsi (Iranian state-affiliated) | https://www.mehrnews.com/rss | fa
Daily Mail | https://www.dailymail.co.uk/articles.rss | uk us
NDTV | https://feeds.feedburner.com/ndtvnews-top-stories | asia
The Conversation | https://theconversation.com/global/home-page.atom | world science
PlayStation Blog | https://blog.playstation.com/feed/ | games
The Times of India | https://timesofindia.indiatimes.com/rssfeedstopstories.cms | asia
The Indian Express | https://indianexpress.com/section/sports/feed/ | sports
Focusing on Wildlife | https://focusingonwildlife.com/news/feed/ | climate
The Architect's Newspaper | https://archpaper.com/feed | style
Designboom | https://www.designboom.com/design/feed | style | direct
ArchDaily | https://www.archdaily.com/feed.xml | style
Book Riot | https://bookriot.com/feed/ | books
Seeking Alpha | https://seekingalpha.com/market_currents.xml | business
Carscoops | https://www.carscoops.com/feed/ | cars
BMWBlog | https://feeds.feedburner.com/BmwBlog | cars
The Truth About Cars | https://www.thetruthaboutcars.com/feed/ | cars | direct
ESPNcricinfo | https://www.espncricinfo.com/rss/content/story/feeds/0.xml | sports
Wisden | https://www.wisden.com/feed | sports
CryptoPotato | https://cryptopotato.com/feed/ | crypto | direct
Bitcoin.com News | https://news.bitcoin.com/feed/ | crypto | direct
NewsBTC | https://www.newsbtc.com/feed/ | crypto
Security Affairs | https://securityaffairs.co/wordpress/feed | security
Krebs on Security | https://krebsonsecurity.com/feed/ | security
Schneier on Security | https://www.schneier.com/blog/index.rdf | security
Elle | https://www.elle.com/rss/fashion.xml/ | style
Fashionista | https://fashionista.com/.rss/excerpt/ | style
The Kitchn | https://www.thekitchn.com/main.rss | food
The Escapist | https://www.escapistmagazine.com/feed/ | games
Yanko Design | https://feeds.feedburner.com/yankodesign | style
ComingSoon | https://www.comingsoon.net/feed | screen
FirstShowing | https://www.firstshowing.net/feed/ | screen
Consequence | https://consequenceofsound.net/feed | music | direct
Entrepreneur | https://feeds.feedburner.com/entrepreneur/latest | business
Slashdot | https://rss.slashdot.org/Slashdot/slashdotMain | tech
Lifehacker | https://lifehacker.com/rss | tech
Sportskeeda | https://www.sportskeeda.com/feed | sports
TVLine | https://tvline.com/feed/ | screen
Bleeding Cool | https://www.bleedingcool.com/tv/feed/ | screen games
Plant Based News | https://plantbasednews.org/?feed=rss | food
Daily Memphian | https://dailymemphian.com/feed | local
San José Spotlight | https://sanjosespotlight.com/feed/ | local
Times of San Diego | https://timesofsandiego.com/feed/ | local
Droid Life | https://www.droid-life.com/feed/ | tech
DSOGaming | https://www.dsogaming.com/feed/ | games
Vatican News | https://www.vaticannews.va/en.rss.xml | world
Pinkbike | https://www.pinkbike.com/pinkbike_xml_feed.php | sports
Transitions | https://tol.org/feed | europe
All Israel News | https://allisraelnews.com/feed/atom | mideast
Game Rant | https://gamerant.com/feed | games
Pocket Gamer | https://www.pocketgamer.com/rss | games
Wargamer | https://www.wargamer.com/mainrss.xml | games
VideoGamer | https://www.videogamer.com/rss | games
Linuxiac | https://linuxiac.com/feed/ | tech
The Cradle | https://thecradle.co/feed | mideast
News.mn | https://news.mn/en/feed/ | asia
Al-Monitor | https://www.al-monitor.com/rss | mideast
Global New Light of Myanmar (state media) | https://www.gnlm.com.mm/feed/rss/ | asia
Syria Daily News | https://syriadailynews.com/rss | ar
Quds News Network | https://qudsn.co/rss | ar
Blesk | https://www.blesk.cz/rss | cs
E15 | https://www.e15.cz/rss | cs
Hospodářské noviny | https://hn.cz/?m=rss | cs
iROZHLAS | https://www.irozhlas.cz/rss/irozhlas | cs | direct
Deník | https://www.denik.cz/rss/server-original.html | cs
Aktuálně.cz | https://www.aktualne.cz/rss/ | cs
iDNES.cz | https://servis.idnes.cz/rss.aspx | cs
Seznam Zprávy | https://www.seznamzpravy.cz/rss | cs
ČT24 | https://ct24.ceskatelevize.cz/rss | cs | direct
Dagens.dk | https://www.dagens.dk/feed | nordic
Süddeutsche Zeitung | https://rss.sueddeutsche.de/rss/Topthemen | de
FAZ | https://www.faz.net/rss/aktuell/ | de
ZDFheute | https://www.zdf.de/rss/zdf/nachrichten | de
Welt | https://www.welt.de/feeds/latest.rss | de
Deutschlandfunk | https://www.deutschlandfunk.de/nachrichten-100.rss | de
Junge Freiheit | https://jungefreiheit.de/feed/ | de
Mein-MMO | https://mein-mmo.de/feed/ | de | direct
Sportime | https://sportime.gr/feed | el
Enikos | https://www.enikos.gr/feed/ | el
El Siglo de Torreón | https://www.elsiglodetorreon.com.mx/index.xml | es
Debate | https://www.debate.com.mx/rss/feed.xml | es
El Informador | https://www.informador.mx/rss/ultimas-noticias.xml | es | direct
Reforma | https://www.reforma.com/rss/portada.xml | es
24 Horas | https://www.24-horas.mx/feed/ | es
Vanguardia MX | https://vanguardia.com.mx/rss.xml | es | direct
HuffPost España | https://www.huffingtonpost.es/feeds/index.xml | es
Clarín | https://www.clarin.com/rss | es
Perfil | https://www.perfil.com/feed/ | es
Crónica | https://www.cronica.com.ar/feed/ | es
El Financiero | https://www.elfinanciero.com.mx/rss | es
El Español | https://vandal.elespanol.com/xml.cgi | es | direct
Estadio Deportivo | https://www.estadiodeportivo.com/sitemaps/rss.xml | es
Asr Iran | https://www.asriran.com/fa/rss/allnews | fa | direct
YJC (Iranian state media) | https://www.yjc.ir/fa/rss/allnews | fa | direct
Khabar Online | https://www.khabaronline.ir/rss | fa
ISNA | https://www.isna.ir/rss | fa
Express News | https://www.express.pk/feed/ | ur
Jang | https://jang.com.pk/rss/1/1 | ur | direct
La Dépêche | https://www.ladepeche.fr/rss.xml | fr | direct
watson | https://www.watson.ch/fr/api/1.0/rss.xml | fr | direct
watson.ch | https://www.watson.ch/api/1.0/rss.xml | de | direct
TF1 Info | https://www.tf1info.fr/feeds/rss-une.xml | fr
La Nouvelle Tribune | https://lanouvelletribune.info/feed/ | fr
Gamekult | https://www.gamekult.com/feed.xml | fr
Jeuxvideo.com | https://www.jeuxvideo.com/rss/rss.xml | fr
Israel Hayom | https://www.israelhayom.co.il/rss.xml | he
Walla | https://rss.walla.co.il/feed/1?type=main | he
Dainik Bhaskar | https://www.bhaskar.com/rss-feed/1061/ | hi
Prabhat Khabar | https://www.prabhatkhabar.com/feed/ | hi
Onlinekhabar | https://www.onlinekhabar.com/rss | ne
Ratopati | https://ratopati.com/feed/ | ne
DC Nepal | https://www.dcnepal.com/rss | ne
Lokpath | https://www.lokpath.com/rss | ne
Artha Sarokar | https://arthasarokar.com/rss | ne
Karobar Daily | https://www.karobardaily.com/rss | ne
Telex | https://telex.hu/rss | hu | direct
Tribunnews | https://www.tribunnews.com/rss | id
Republika | https://www.republika.co.id/rss/ | id
Internazionale | https://www.internazionale.it/sitemaps/rss.xml | it
Il Mattino | https://www.ilmattino.it/?sez=XML&args&p=search&args[box]=Home&limit=20&layout=rss | it
ANSA | https://www.ansa.it/sito/ansait_rss.xml | it
Fanpage | https://www.fanpage.it/feed/ | it
Panorama | https://www.panorama.it/feeds/feed.rss | it
il manifesto | https://ilmanifesto.it/rss | it
Open | https://www.open.online/feed/ | it
Multiplayer.it | https://multiplayer.it/feed/rss/homepage | it
CNN Japan | https://feeds.cnn.co.jp/rss/cnn/cnn.rdf | ja
BRUZZ | https://www.bruzz.be/rss.xml | nl | direct
Dagsavisen | https://www.dagsavisen.no/rss | nordic | direct
Gamer.no | https://www.gamer.no/feeds/general.xml | nordic
Bergensavisen | https://www.ba.no/service/rss | nordic
NRK | https://www.nrk.no/toppsaker.rss | nordic | direct
RMF24 | https://www.rmf24.pl/feed | pl
Rzeczpospolita | https://www.rp.pl/rss/1019 | pl
Newsweek Polska | https://www.newsweek.pl/rss.xml | pl
Jornal de Brasília | https://jornaldebrasilia.com.br/feed/ | pt
O Antagonista | https://oantagonista.uol.com.br/rss | pt
IstoÉ | https://istoe.com.br/rss | pt
Estado de Minas | https://www.em.com.br/feed/ | pt | direct
CNN Brasil | https://www.cnnbrasil.com.br/rss | pt
Poder360 | https://www.poder360.com.br/feed/ | pt
InfoMoney | https://www.infomoney.com.br/feed | pt
TugaTech | https://rss.tugatech.com.pt/ | pt | direct
Pagina de Media | https://www.paginademedia.ro/feed | ro
ActiveNews | https://www.activenews.ro/rss | ro
Gazeta.ru | https://www.gazeta.ru/export/rss/first.xml | ru | direct
Kommersant | https://www.kommersant.ru/RSS/main.xml | ru | direct
Moskovsky Komsomolets | https://www.mk.ru/rss/index.xml | ru
NV | https://nv.ua/rss/all.xml | ru
UNIAN | https://rss.unian.net/site/news_rus.rss | ru | direct
Gordon | https://gordonua.com/xml/rss_category/top.html | ru
Novaya Gazeta Europe | https://novayagazeta.eu/feed/ | ru
Mediazona | https://zona.media/rss | ru
Important Stories | https://istories.media/rss/all.xml | ru
Echo | https://echofm.online/feed | ru
Interfax | https://www.interfax.ru/rss.asp | ru
3DNews | https://3dnews.ru/news/rss | ru
TASS (Russian state agency) | https://tass.com/rss/v2.xml | world europe
Hürriyet | https://www.hurriyet.com.tr/rss/anasayfa | tr
TRT Haber (state broadcaster) | https://www.trthaber.com/sondakika.rss | tr
Milliyet | https://www.milliyet.com.tr/rss/rssnew/sondakikarss.xml | tr
Habertürk | https://www.haberturk.com/rss | tr
TSN | https://tsn.ua/rss/full.rss | ua
Gazeta.ua | https://gazeta.ua/rss | ua
Espreso | https://espreso.tv/rss | ua
Censor.net | https://censor.net.ua/includes/news_ru.xml | ua
Obozrevatel | https://www.obozrevatel.com/ukr/out/rss/lastnews.xml | ua | direct
Sud.ua | https://sud.ua/rss/rss_news.xml | ua
24 Kanal | https://24tv.ua/rss/ | ua
Glavred | https://glavred.net/rss | ua
Jago News | https://www.jagonews24.com/rss/rss.xml | bn
DVB | https://www.dvb.no/feed | more
China Digital Times | https://chinadigitaltimes.net/chinese/feed | zh
`.trim().split('\n').map(line => {
  const [name, at, topics, direct] = line.split(' | ');
  return { name, at, topics: topics.split(' '), direct: !!direct };
});

const BREAKING = /^\W*(breaking|just in|developing|urgent|eilmeldung|son dakika)\b|^\s*(🚨|🔴)|^M [6-9]\.\d/iu;
const RULES = TOPICS.filter(t => t[2]);
/** Tabs for one story: the outlet's own, plus any whose words are in the headline. Summaries mention too much to sort by. */
export function topicsFor(source, headline, text = '') {
  const topics = new Set(source.topics);
  const foreign = isForeign(source);
  // outlets write "BREAKING" in the post, not in the article's headline
  if (BREAKING.test(headline) || BREAKING.test(text)) topics.add('breaking');
  if (!foreign) for (const [id, , words] of RULES) if (words.test(headline)) topics.add(id);
  if (!foreign) topics.add('all');
  return topics;
}

/** A link without its tracking tags, so one story from two feeds shows once. Unknown tags stay: a duplicate is better than a lost story. */
export function linkKey(link) {
  const u = new URL(link);
  for (const k of [...u.searchParams.keys()]) if (/^(utm_|at_|maca$|smid$|smtyp$|taid$|mod$|cmp|partner$|emc$|xtor$|ref|src|source$|fbclid$|st$|reflink)/i.test(k)) u.searchParams.delete(k);
  return u.host.replace(/^www\./, '') + u.pathname.replace(/\/$/, '') + u.search;
}

const URL_IN_TEXT = /(https?:\/\/|\b(?:[\w-]+\.)+[a-z]{2,}\/)\S*/gi;
/** Bluesky post -> story. The headline is the linked article's; posts without a link use their own first line. */
export function fromPost(source, rkey, post, now = Date.now()) {
  const card = post.embed?.external || post.embed?.media?.external;
  const facet = (post.facets || []).flatMap(f => f.features).find(f => f.uri);
  const clean = s => s.replace(URL_IN_TEXT, '');
  const lines = clean(post.text || '').split('\n').map(s => s.trim()).filter(Boolean);
  const title = clean(card?.title || '').trim() || lines.shift();
  const text = lines.join(' ').replace(/\s*read more:?$/i, ''), rest = text.replace(title, '').replace(/^[\s.:,–—-]+/, '');
  return {
    source, title,
    // many posts just repeat the headline: keep only what they add
    sub: !text.includes(title) ? text : rest.length < 20 ? '' : text.startsWith(title) ? rest : text,
    link: card?.uri || facet?.uri || `https://bsky.app/profile/${source.at}/post/${rkey}`,
    time: Math.min(Date.parse(post.createdAt) || now, now),
    topics: topicsFor(source, title || '', post.text),
  };
}

const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', bdquo: '„', sbquo: '‚', laquo: '«', raquo: '»', ndash: '–', mdash: '—', hellip: '…', bull: '•', middot: '·', deg: '°', times: '×', copy: '©', reg: '®', trade: '™', euro: '€', pound: '£', iexcl: '¡', iquest: '¿', shy: '', zwnj: '', auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', agrave: 'à', egrave: 'è', igrave: 'ì', ograve: 'ò', ugrave: 'ù', acirc: 'â', ecirc: 'ê', icirc: 'î', ocirc: 'ô', ccedil: 'ç', ntilde: 'ñ', atilde: 'ã', otilde: 'õ' };
const decode = s => s.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, dec, hex, name) => {
  if (name) return ENTITY[name] ?? all;
  const code = dec ? +dec : parseInt(hex, 16);
  return code <= 0x10ffff ? String.fromCodePoint(code) : '';
});
const unwrap = s => (/^\s*<!\[CDATA\[/.test(s) ? s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1') : decode(s));
const plain = s => decode(unwrap(s).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

/** RSS or Atom -> stories. Plain string work, so the relay in Node and the page read feeds the same way. */
export function parseFeed(xml, source, now = Date.now()) {
  return [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)].map(([item]) => {
    const get = (...tags) => {
      for (const t of tags) for (const m of item.matchAll(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`, 'g'))) { const v = plain(m[1]); if (v) return v; }
      return '';
    };
    const links = [...item.matchAll(/<(?:atom:)?link\s[^>]*?href=["']([^"']+)["'][^>]*>/g)];
    const link = links.find(m => !/\srel=/.test(m[0]) || /\srel=["']alternate/.test(m[0])) || links[0];
    const title = get('title'), text = get('description', 'summary');
    // USGS dates an entry by its last revision; when the quake struck is only in the text
    const quake = /Time (\S+ \S+) UTC.*?(Location .*)/.exec(text);
    const sub = (quake?.[2] || text).slice(0, 300), date = quake ? quake[1].replace(' ', 'T') + 'Z' : get('pubDate', 'dc:date', 'published', 'updated');
    return { source, title, sub: sub === title ? '' : sub, link: get('link') || (link ? decode(link[1]) : '') || get('guid', 'id'), time: Date.parse(date) };
  // a date in the future is a wrong time zone or an embargo: the story waits until its own time comes
  }).filter(s => s.title && /^https?:\/\//i.test(s.link) && s.time < now + 3e5).map(s => ({ ...s, time: Math.min(s.time, now) }));
}

const COMMON = new Set('about after again against amid among another around back been before being between both came come could does down during each even ever every first from gets give goes going have here into just know last latest like live made make many more most much need never news next only other over part people report reports said same says should show since some still such take than that their them then there these they this those three through time today told took under until update updates very want watch well were what when where which while will with without would year years your'.split(' '));
const wordsOf = title => [...new Set((title.match(/\p{Lu}{2,3}\b|[\p{L}\d]{4,}/gu) || []).map(w => w.toLowerCase().replace(/s$/, '')))].filter(w => !COMMON.has(w));

/** English stories at least three outlets are carrying, most outlets first. Two headlines match when their rarer words overlap. */
export function topStories(stories, now = Date.now(), hours = 12) {
  const recent = stories.filter(s => s.topics.has('all') && now - s.time < hours * 36e5).map(story => ({ story, words: wordsOf(story.title) }));
  const index = new Map();
  for (const r of recent) for (const w of r.words) (index.get(w) || index.set(w, []).get(w)).push(r);
  const weight = w => Math.log(recent.length / index.get(w).length);
  for (const r of recent) r.total = r.words.reduce((n, w) => n + weight(w), 0);
  const groups = [];
  for (const lead of recent) {
    if (lead.group) continue;
    const group = [lead], shared = new Map();
    lead.group = group;
    for (const w of lead.words) for (const r of index.get(w)) if (!r.group) { const m = shared.get(r) || shared.set(r, { n: 0, sum: 0 }).get(r); m.n++; m.sum += weight(w); }
    for (const [r, m] of shared) if (m.n >= 3 && 2 * m.sum / (lead.total + r.total) >= 0.4) { r.group = group; group.push(r); }
    groups.push(group);
  }
  return groups.map(g => {
    // one per outlet, and sister papers running the same article count once
    const taken = new Set();
    return g.map(r => r.story).filter(({ source, title }) => !taken.has(source.name) && !taken.has(title) && taken.add(source.name).add(title));
  }).filter(g => g.length > 2).sort((a, b) => b.length - a.length || b[0].time - a[0].time);
}
