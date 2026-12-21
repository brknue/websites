// Where the news comes from and which tab it lands in. No DOM here, so test.mjs can run it in Node.

// [id, tab name, words that also put a general outlet's story in this tab]
// shortcut: word matching misfiles some stories ("Turkey" the bird), swap for a classifier if that gets annoying
export const GROUPS = [
  ['', [
    ['all', 'All news'],
    ['breaking', 'Breaking'],
  ]],
  ['World', [
    ['world', 'World', /\b(united nations|UN security council|world leaders|foreign minister|diplomats?|summit)\b/i],
    ['politics', 'Politics', /\b(trump|vance|congress|senat(e|ors?)|white house|elections?|parliament|republicans?|democrats?|prime minister|president|lawmakers?|governor|ballots?|veto(es|ed)?|impeach\w*)\b/i],
    ['us', 'United States', /\b(U\.S\.|US|Trump|Congress|White House|FBI|Pentagon|California|Texas|Florida|New York)\b/],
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
  ['Other languages', [['de', 'Deutsch'], ['tr', 'Türkçe'], ['fr', 'Français'], ['es', 'Español']]],
];
export const TOPICS = GROUPS.flatMap(g => g[1]);
export const LANGS = ['de', 'tr', 'fr', 'es'];

// name | Bluesky account ID (pushed live) or feed address (checked every minute or so) | tabs
// Every feed here lets browsers read it directly. Most outlets don't, which is why they come in through Bluesky.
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
Fox News | https://moxie.foxnews.com/google-publisher/latest.xml | us
Fox News | https://moxie.foxnews.com/google-publisher/politics.xml | politics us
Fox News | https://moxie.foxnews.com/google-publisher/world.xml | world
Fox News | https://moxie.foxnews.com/google-publisher/travel.xml | travel
Fox Business | https://moxie.foxbusiness.com/google-publisher/latest.xml | business
Newsmax | https://www.newsmax.com/rss/Newsfront/1/ | us politics
Daily Caller | https://dailycaller.com/feed/ | us politics
Just the News | https://justthenews.com/rss.xml | us politics
ABC News | https://abcnews.com/abcnews/topstories | us world
DW | https://rss.dw.com/rdf/rss-en-world | world
DW | https://rss.dw.com/rdf/rss-en-eu | europe
DW | https://rss.dw.com/rdf/rss-en-africa | africa
DW | https://rss.dw.com/rdf/rss-en-asia | asia
DW | https://rss.dw.com/rdf/rss-en-sports | sports
Global Times (Chinese state media) | https://www.globaltimes.cn/rss/outbrain.xml | asia world
Dawn | https://www.dawn.com/feeds/home | asia
Agência Brasil | https://agenciabrasil.ebc.com.br/en/rss/ultimasnoticias/feed.xml | americas
The Wall Street Journal | https://feeds.content.dowjones.io/public/rss/RSSWorldNews | world
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml | politics us
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Africa.xml | africa
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Americas.xml | americas
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml | asia
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml | europe
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/MiddleEast.xml | mideast
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Science.xml | science
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Space.xml | space
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Health.xml | health
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml | climate
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Education.xml | education
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Movies.xml | screen
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Music.xml | music
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Books.xml | books
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml | food
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml | travel
The New York Times | https://rss.nytimes.com/services/xml/rss/nyt/Automobiles.xml | cars
Wired | https://www.wired.com/feed/tag/ai/latest/rss | ai tech
Wired | https://www.wired.com/feed/category/security/latest/rss | security tech
Google (company blog) | https://blog.google/rss/ | tech ai
NASA | https://www.nasa.gov/news-release/feed/ | space
USGS earthquakes | https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.atom | geography
Atlas Obscura | https://www.atlasobscura.com/feeds/latest | geography history travel
ESPN | https://www.espn.com/espn/rss/news | sports
ESPN | https://www.espn.com/espn/rss/soccer/news | sports
ESPN | https://www.espn.com/espn/rss/nba/news | sports
ESPN | https://www.espn.com/espn/rss/nfl/news | sports
ESPN | https://www.espn.com/espn/rss/f1/news | sports cars
Pitchfork | https://pitchfork.com/feed/feed-news/rss | music
Vogue | https://www.vogue.com/feed/rss | style
Architectural Digest | https://www.architecturaldigest.com/feed/rss | style
Bon Appétit | https://www.bonappetit.com/feed/rss | food
Epicurious | https://www.epicurious.com/feed/rss | food
Condé Nast Traveler | https://www.cntraveler.com/feed/rss | travel
Tagesschau | https://www.tagesschau.de/index~rss2.xml | de
DW | https://rss.dw.com/xml/rss-de-all | de
Cumhuriyet | https://www.cumhuriyet.com.tr/rss/son_dakika.xml | tr
Sözcü | https://www.sozcu.com.tr/feeds-rss-category-sozcu | tr
Sabah | https://www.sabah.com.tr/rss/anasayfa.xml | tr
`.trim().split('\n').map(line => {
  const [name, at, topics] = line.split(' | ');
  return { name, at, topics: topics.split(' ') };
});

const BREAKING = /^\W*(breaking|just in|developing|urgent|eilmeldung|son dakika)\b|^\s*(🚨|🔴)|^M [6-9]\.\d/iu;
const RULES = TOPICS.filter(t => t[2]);
/** Tabs for one story: the outlet's own, plus any whose words are in the headline. Summaries mention too much to sort by. */
export function topicsFor(source, headline, text = '') {
  const topics = new Set(source.topics);
  const foreign = source.topics.some(t => LANGS.includes(t));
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
