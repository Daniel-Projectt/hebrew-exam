/* ================================================================ Hebrew Exam
   Source: the professor's "Introduction to Biblical Languages · Hebrew Exam: Study Guide" (2-dec):
   I. overview (textbook 10, vocabulary, transliteration, grammar, pronunciation 10); II. alphabet and
   transliteration (short vs long vowels, vocal vs silent Shewa, final forms, begadkephat and daghesh);
   III. grammar (construct/absolute, prepositions, adjectives, pronouns, word order, verbs).
   Letters, vowels and the 60 words come from her handouts (02a-hebdata.js, copied from the Greek site).
   Grammar examples are short, well-known verses or words from her list.                          */
var APP = {id:"heb"};
function he(s){ return '<span class="he" lang="he">'+s+'</span>'; }

/* transliteration of the 60 words, in the handout's system (Basics of Biblical Hebrew) */
var HTR = {"וְ":"wə","הַ":"ha","לְ":"lə","בְּ":"bə","כֹּל":"kōl","לֹא":"lōʾ","יהוה":"YHWH","אֱלֹהִים":"ʾĕlōhîm","אָדוֹן":"ʾādôn","שָׁלוֹם":"šālôm",
 "אֵת":"ʾēt","בֵּן":"bēn","מֶלֶךְ":"meleḵ","אֶרֶץ":"ʾereṣ","יוֹם":"yôm","בַּיִת":"bayit","עַם":"ʿam","הוּא":"hûʾ","הִיא":"hîʾ","מִי":"mî",
 "אָמַר":"ʾāmar","הָיָה":"hāyâ","נָתַן":"nātan","הָלַךְ":"hālaḵ","שָׁמַע":"šāmaʿ","שׁוּב":"šûḇ","יָדַע":"yādaʿ","בָּרַךְ":"bāraḵ","אָהַב":"ʾāhaḇ","בָּרָא":"bārāʾ",
 "יָד":"yād","אֶחָד":"ʾeḥād","טוֹב":"ṭôḇ","רַע":"raʿ","צַדִּיק":"ṣaddîq","גִּבּוֹר":"gibbôr","הָלַל":"hālal","קָדוֹשׁ":"qādôš","חֵן":"ḥēn","שַׁבָּת":"šabbāt",
 "אִישׁ":"ʾîš","דָּבָר":"dāḇār","אָב":"ʾāḇ","עֶבֶד":"ʿeḇed","אִשָּׁה":"ʾiššâ","דֶּרֶךְ":"dereḵ","לֵב":"lēḇ","גּוֹי":"gôy","אָדָם":"ʾādām","צָבָא":"ṣāḇāʾ",
 "שָׁמַיִם":"šāmayim","רוּחַ":"rûaḥ","נָבִיא":"nāḇîʾ","בְּרִית":"bərît","חֶסֶד":"ḥesed","תּוֹרָה":"tôrâ","כָּבוֹד":"kāḇôd","מִצְוָה":"miṣwâ","חָכְמָה":"ḥoḵmâ","כְּתוּבִים":"kətûḇîm"};

APP.intros = {
  start:"The Hebrew exam: vocabulary, transliteration and grammar, plus the textbook reading and the pronunciation part. Start with the one-page version below.",
  guide:"His study guide, one item at a time, in his order: the alphabet and transliteration review, then the grammar review. Every rule has a short answer and an example.",
  practice:"Questions on every part of his guide. Kinds include the 60 vocabulary words and transliteration.",
  words:"Your 60 words (lists 1&ndash;6). Front: the Hebrew. Back: the meaning and the transliteration. Space flips, arrows move."
};

APP.start = {
  intro:"What the exam has, and the facts most likely to be asked, on one page.",
  tables:[
    {h:"What is on the exam", rows:[
      ["Textbook", "Finish reading the textbook &mdash; <b>10 points</b>."],
      ["Vocabulary", "Your 60 words, lists 1&ndash;6 (the <b>Words</b> tab)."],
      ["Transliteration", "Hebrew letters and vowels into English letters."],
      ["Grammar", "Nouns, prepositions, adjectives, pronouns, word order, verbs."],
      ["Pronunciation", "Counts toward the exam &mdash; <b>10 points</b>. Read the words aloud as you study them."]
    ]},
    {h:"The facts to know cold", rows:[
      ["Short vowels", "Pathach "+he("בַּ")+", Seghol "+he("בֶּ")+", Hireq "+he("בִּ")+", Qamets Hatuf "+he("בָּ")+", Qibbuts "+he("בֻּ")],
      ["Long vowels", "Changeable: Qamets "+he("בָּ")+", Tsere "+he("בֵּ")+", Holem "+he("בֹּ")+". Unchangeably long = written with a vowel letter: "+he("בִּי")+" "+he("בֵּי")+" "+he("בּוֹ")+" "+he("בּוּ")],
      ["Vocal Shewa", "Under the first letter of a word &middot; the second of two Shewas &middot; under a letter with daghesh forte &middot; after a long vowel. Written <b>ə</b>."],
      ["Silent Shewa", "At the end of a word &middot; the first of two Shewas &middot; after a short vowel. Written as nothing."],
      ["Final forms", he("ך ם ן ף ץ")+" &mdash; Kaf, Mem, Nun, Pe, Tsade. Only at the end of a word; same sound."],
      ["Begadkephat", he("ב ג ד כ פ ת")+" &mdash; with daghesh lene = hard (b g d k p t); without = soft (v gh dh ch ph th)."],
      ["Lene vs. forte", "Same dot. <b>Lene</b>: only in begadkephat, with no vowel right before it. <b>Forte</b>: doubles the letter, with a vowel right before it."],
      ["Construct", "The &ldquo;of&rdquo; noun: comes first, never takes the article. "+he("דְּבַר יהוה")+" = the word of the LORD."],
      ["Adjective", "a-n-a-adj = attributive (&ldquo;the good king&rdquo;). a-n adj or adj a-n = predicate (&ldquo;the king is good&rdquo;)."],
      ["Suffixes", "On a noun = possession (&ldquo;my, his&rdquo;). On a verb = direct object (&ldquo;me, him&rdquo;)."],
      ["Word order", "<b>V-S-DO-M</b>: verb, subject, direct object, modifier."],
      ["Verbs", "Perfect = completed action. Imperfect = continuous (incomplete) action. Person 1, 2, 3; masculine, feminine or common; singular or plural."],
      ["Volitional", "Imperative = 2nd person. Jussive = 3rd person. Cohortative = 1st person."]
    ]}
  ],
  go:[["Quick 15 &middot; everything","all/15/all"],["Vocabulary &middot; 25","all/25/vocab"],["Transliteration &middot; 10","all/10/translit"],["Open the study guide","open:overview"]]
};

/* vowel chart rows from the handout data */
function vowelRows(cls){ return HVOWELS.filter(function(v){ return v.cls === cls; }).map(function(v){ return [he(v.g), v.name, v.sound, "<b>"+v.tr+"</b>"]; }); }
function vtable(cls){ return '<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Mark</th><th>Name</th><th>Sound</th><th>Written</th></tr></thead><tbody>'+
  vowelRows(cls).map(function(r){ return '<tr><td class="he">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>'; }).join("")+'</tbody></table></div>'; }

APP.sections = [
{id:"overview", nav:"I. Exam overview", title:"I. Exam overview",
 intro:"Five parts. Two of them carry a fixed 10 points each.",
 concepts:[
  {h:"A. Finish reading the textbook", p:"10 points", a:"Points for reading the whole textbook. Finish the chapters you have not read yet.", ex:"If you have read 8 of 10 chapters, the last two are worth finishing before the exam."},
  {h:"B. Vocabulary", a:"Your 60 words, lists 1&ndash;6. Learn them both ways: Hebrew &rarr; English and English &rarr; Hebrew.", ex:he("בְּרִית")+" = covenant; "+he("חֶסֶד")+" = loyal love, lovingkindness."},
  {h:"C. Transliteration", a:"Write each Hebrew letter and vowel with its English letter: long vowels with a mark (ā, ē, ō), unchangeably long with a hat (â, ê, î, ô, û), soft begadkephat with a line (ḇ, ḵ).", ex:he("דָּבָר")+" &rarr; dāḇār; "+he("תּוֹרָה")+" &rarr; tôrâ."},
  {h:"D. Grammar section", a:"Section III of his guide: nouns, prepositions, adjectives, pronouns, word order and verbs.", ex:"&ldquo;Is "+he("הַמֶּלֶךְ טוֹב")+" attributive or predicate?&rdquo; (predicate: the king is good)."},
  {h:"E. Pronunciation", p:"10 points", a:"Part of the exam score. Say every word aloud while you study it: the sounds are in the letter and vowel charts.", ex:he("שָׁלוֹם")+" is said shah-LOHM."}
 ]},
{id:"vowels", nav:"II.A Short vs. long vowels", title:"II.A &middot; Short vowels vs. long and unchangeably long vowels",
 intro:"Every vowel is shown on "+he("בּ")+", as on your handout. Learn the class of each one: short, changeable long, unchangeably long, or reduced.",
 html:'<h3>Short</h3>'+vtable("short")+'<h3>Changeable long</h3>'+vtable("changeable")+'<h3>Unchangeably long (a vowel letter is written)</h3>'+vtable("unchangeable")+'<h3>Reduced (hateph)</h3>'+vtable("reduced"),
 concepts:[
  {h:"How to tell short from long", a:"Short vowels have no mark in transliteration (a, e, i, o, u). Changeable long vowels get a line (ā, ē, ō). Unchangeably long vowels are written with a vowel letter (י or ו) and get a hat (â, ê, î, ô, û).", ex:he("שָׁלוֹם")+" šālôm: Qamets = ā (changeable long), Holem Waw = ô (unchangeably long)."},
  {h:"Qamets and Qamets Hatuf look the same", a:"Both are "+he("ָ")+". Qamets is long (ā); Qamets Hatuf is short (o). Qamets Hatuf stands in a closed syllable without the accent.", ex:he("חָכְמָה")+" ḥoḵmâ (wisdom): the first "+he("ָ")+" is Qamets Hatuf, because the syllable "+he("חָכְ")+" is closed and unaccented."},
  {h:"Defective writing", a:"An unchangeably long vowel can be written without its vowel letter. It is still long.", ex:HDEFECTIVE.map(function(d){ return he(d.full)+" &rarr; "+he(d.def)+" ("+d.mean+")"; }).join("; ")+"."}
 ]},
{id:"shewa", nav:"II.B Vocal vs. silent Shewa", title:"II.B &middot; Vocal vs. silent Shewa",
 intro:"Shewa "+he("בְ")+" is either vocal (a quick &ldquo;uh&rdquo;, written ə) or silent (written as nothing). Ask the questions below in order.",
 html:'<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Shewa is VOCAL when it is&hellip;</th><th>Example</th></tr></thead><tbody>'+
   '<tr><td>under the first letter of a word</td><td>'+he("בְּרִית")+' bərît</td></tr>'+
   '<tr><td>the second of two Shewas side by side</td><td>'+he("יִשְׁמְרוּ")+' yišmərû (the second one)</td></tr>'+
   '<tr><td>under a letter with daghesh forte</td><td>'+he("הַמְּלָכִים")+' hamməlāḵîm</td></tr>'+
   '<tr><td>after a long vowel</td><td>'+he("קֹטְלִים")+' qōṭəlîm</td></tr></tbody></table></div>'+
   '<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Shewa is SILENT when it is&hellip;</th><th>Example</th></tr></thead><tbody>'+
   '<tr><td>at the end of a word</td><td>'+he("מֶלֶךְ")+' meleḵ</td></tr>'+
   '<tr><td>the first of two Shewas side by side</td><td>'+he("יִשְׁמְרוּ")+' yišmərû (the first one)</td></tr>'+
   '<tr><td>after a short vowel (it closes the syllable)</td><td>'+he("מִצְוָה")+' miṣwâ</td></tr></tbody></table></div>',
 concepts:[
  {h:"Why it matters", a:"A vocal Shewa starts a new (very short) syllable; a silent Shewa closes the syllable before it. That decides how you say and transliterate the word.", ex:he("מִצְוָה")+" = miṣ-wâ (silent). "+he("כְּתוּבִים")+" = kə-tû-ḇîm (vocal)."},
  {h:"Shewa is not on the vowel charts", a:"It belongs to no vowel class (a, e, i, o, u), so it is learned by these rules instead.", ex:"The hateph vowels "+he("ֲ ֱ ֳ")+" are Shewa joined with a short vowel; they are always vocal."},
  {h:"Check the vowel before it", a:"Short vowel before it &rarr; silent. Long vowel before it &rarr; vocal. This is the rule most often tested.", ex:he("חָכְמָה")+": Qamets Hatuf is short, so the Shewa is silent (ḥoḵ-mâ)."}
 ]},
{id:"finals", nav:"II.C Final forms", title:"II.C &middot; Final form letters",
 intro:"Five letters change shape at the end of a word. The sound and the transliteration do not change.",
 html:'<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Letter</th><th>Normal</th><th>Final</th><th>Example</th></tr></thead><tbody>'+
   HFINALS.map(function(f){ return '<tr><td>'+f.name+'</td><td class="he">'+he(f.reg)+'</td><td class="he">'+he(f.fin)+'</td><td>'+he(f.ex)+' '+f.tr+' &mdash; '+f.mean+'</td></tr>'; }).join("")+'</tbody></table></div>',
 concepts:[
  {h:"The five", a:"Kaf "+he("ך")+", Mem "+he("ם")+", Nun "+he("ן")+", Pe "+he("ף")+", Tsade "+he("ץ")+". Most of them drop below the line; final Mem closes into a box.", ex:"Memory line: <b>K</b>a<b>M</b> <b>N</b>e<b>P</b>e<b>TS</b> (Kaf, Mem, Nun, Pe, Tsade)."},
  {h:"Look-alikes to keep apart", a:"Final Kaf "+he("ך")+" vs. final Nun "+he("ן")+" (Kaf is wider); final Mem "+he("ם")+" vs. Samek "+he("ס")+" (Mem is square, Samek is round); Waw "+he("ו")+" vs. final Nun "+he("ן")+" (Nun goes below the line).", ex:he("אֶרֶץ")+" ends in final Tsade; "+he("עַם")+" ends in final Mem."}
 ]},
{id:"dagesh", nav:"II.D Begadkephat and daghesh", title:"II.D &middot; Begadkephat letters, daghesh lene and daghesh forte",
 intro:"Six letters, "+he("ב ג ד כ פ ת")+", have two sounds. The dot inside (daghesh) tells you which, unless it is a daghesh forte.",
 html:'<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Letter</th><th>With daghesh lene (hard)</th><th>Without (soft)</th></tr></thead><tbody>'+
   HBGDKPT.map(function(b){ return '<tr><td>'+b.name+' '+he(b.g)+'</td><td>'+he(b.g+"ּ")+' <b>'+b.htr+'</b> &mdash; '+b.hard+'</td><td>'+he(b.g)+' <b>'+b.str+'</b> &mdash; '+b.soft+'</td></tr>'; }).join("")+'</tbody></table></div>',
 concepts:[
  {h:"Daghesh lene", a:"Only in the six begadkephat letters. It makes the letter hard. It appears when no vowel comes right before the letter: at the start of a word, or after a silent Shewa.", ex:he("בַּיִת")+" bayit: the "+he("בּ")+" starts the word, so its dot is lene."},
  {h:"Daghesh forte", a:"Doubles the letter. It can stand in almost any letter, but never in the gutturals "+he("א ע ה ח")+" or "+he("ר")+". A vowel always comes right before it.", ex:he("שַׁבָּת")+" šabbāt: the "+he("בּ")+" follows a vowel, so its dot is forte (bb)."},
  {h:"How to tell them apart", a:"1) Not a begadkephat letter? Then it is forte. 2) Begadkephat letter with a vowel right before it? Forte. 3) Begadkephat letter with no vowel before it (start of word, after silent Shewa)? Lene.", ex:he("גִּבּוֹר")+" gibbôr: the "+he("גּ")+" is lene (start of word); the "+he("בּ")+" is forte (after Hireq)."}
 ]},
{id:"translit", nav:"I.C Transliteration", title:"Transliteration: putting it together",
 intro:"Write each consonant, then its vowel, left to right. The full letter chart is below.",
 html:'<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Letter</th><th>Name</th><th>Sound</th><th>Written</th></tr></thead><tbody>'+
   HLETTERS.map(function(l){ return '<tr><td class="he">'+he(l.g)+(l.fin ? ' '+he(l.fin) : '')+'</td><td>'+l.name+'</td><td>'+l.sound+'</td><td><b>'+l.tr+'</b>'+(l.bgdkpt ? ' (soft: '+HBGDKPT.filter(function(b){ return b.name === l.name; })[0].str+')' : '')+'</td></tr>'; }).join("")+'</tbody></table></div>',
 concepts:[
  {h:"The steps", a:"1) Each consonant: hard or soft begadkephat? doubled by a daghesh forte? 2) Each vowel: short (a), long (ā) or unchangeably long (â)? 3) Each Shewa: vocal (ə) or silent (nothing)? 4) Alef = ʾ and Ayin = ʿ, even though they are silent.", ex:he("אִשָּׁה")+" &rarr; ʾ + i + šš + â = ʾiššâ (woman)."},
  {h:"Vowel letters", a:"A Yod or Waw used as a vowel letter is not written as y or w: it becomes the hat over the vowel.", ex:he("צַדִּיק")+" = ṣaddîq (not ṣaddiyq); "+he("יוֹם")+" = yôm."},
  {h:"Final He", a:"Qamets followed by a final "+he("ה")+" is written â.", ex:he("תּוֹרָה")+" tôrâ, "+he("הָיָה")+" hāyâ."},
  {h:"Furtive Pathach", a:"Under a final guttural, Pathach is said before the consonant.", ex:he("רוּחַ")+" = rûaḥ (roo-ach)."}
 ]},
{id:"nouns", nav:"III.A Nouns: construct vs. absolute", title:"III.A &middot; Nouns: construct vs. absolute",
 intro:"Two nouns joined by &ldquo;of.&rdquo; The first is in the construct state, the second in the absolute.",
 concepts:[
  {h:"Absolute", a:"The normal, dictionary form of a noun.", ex:he("דָּבָר")+" dāḇār = word; "+he("בַּיִת")+" bayit = house."},
  {h:"Construct", a:"The noun that comes first and means &ldquo;___ of.&rdquo; It is bound to the absolute noun after it, often shortens its vowels, and <b>never takes the article</b>.", ex:he("דְּבַר יהוה")+" dəḇar YHWH = the word of the LORD; "+he("בֵּית אֱלֹהִים")+" = the house of God."},
  {h:"Definite or not? Look at the last noun", a:"The whole chain is definite if the absolute noun is definite (has the article, is a name, or has a suffix).", ex:he("דְּבַר הַמֶּלֶךְ")+" = <b>the</b> word of <b>the</b> king (the article is only on "+he("הַמֶּלֶךְ")+")."},
  {h:"Typical construct endings", a:"Masculine plural "+he("ִים")+" becomes "+he("ֵי")+"; feminine "+he("ָה")+" becomes "+he("ַת")+".", ex:he("בְּנֵי יִשְׂרָאֵל")+" = the sons of Israel; "+he("תּוֹרַת מֹשֶׁה")+" = the law of Moses (from "+he("תּוֹרָה")+")."}
 ]},
{id:"preps", nav:"III.B Prepositions", title:"III.B &middot; Prefixed (inseparable) vs. separable prepositions",
 concepts:[
  {h:"Inseparable prepositions", a:"Three prepositions are written as a prefix on the next word: "+he("בְּ")+" in, with, by &middot; "+he("כְּ")+" like, as &middot; "+he("לְ")+" to, for. Normally they take Shewa.", ex:he("לְדָוִד")+" lədāwid = to/for David; "+he("בְּרֵאשִׁית")+" = in (the) beginning."},
  {h:"With the article", a:"Before the article the "+he("ה")+" drops out and the preposition takes the article&rsquo;s vowel (and the daghesh stays).", ex:he("בַּבַּיִת")+" babbayit = in the house; "+he("לַמֶּלֶךְ")+" lammeleḵ = to the king."},
  {h:"Separable prepositions", a:"Stand as their own word (sometimes joined by a hyphen, maqqef). Common ones: "+he("אֶל")+" to, toward &middot; "+he("עַל")+" on, upon, over &middot; "+he("עִם")+" with &middot; "+he("עַד")+" until &middot; "+he("לִפְנֵי")+" before &middot; "+he("אַחֲרֵי")+" after &middot; "+he("תַּחַת")+" under.", ex:he("עַל הָאָרֶץ")+" = upon the earth."},
  {h:"מִן goes both ways", a:"The preposition "+he("מִן")+" (from) can stand separate (often with maqqef) or be prefixed as "+he("מִ")+" with a daghesh forte in the next letter.", ex:he("מִן־הָאָרֶץ")+" or "+he("מִמֶּלֶךְ")+" = from a king."}
 ]},
{id:"adjectives", nav:"III.B Adjectives", title:"III.B &middot; Adjectives: attributive, predicate, substantival",
 intro:"Read the pattern: <b>a</b> = article, <b>n</b> = noun, <b>adj</b> = adjective.",
 concepts:[
  {h:"Attributive: a-n-a-adj", a:"The adjective describes the noun. It comes <b>after</b> the noun and matches it in gender, number and definiteness, so with a definite noun both have the article.", ex:he("הַמֶּלֶךְ הַטּוֹב")+" = the good king; "+he("הָעָם הַקָּדוֹשׁ")+" = the holy people."},
  {h:"Predicate: a-n-adj or adj-a-n", a:"The adjective says something about the noun, with &ldquo;is&rdquo; supplied. It matches in gender and number but <b>never has the article</b>, and may come before or after the noun.", ex:he("הַמֶּלֶךְ טוֹב")+" or "+he("טוֹב הַמֶּלֶךְ")+" = the king is good. "+he("קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ יְהוָה צְבָאוֹת")+" = holy, holy, holy is the LORD of hosts (Isa 6:3)."},
  {h:"Substantival", a:"The adjective stands alone and works as a noun.", ex:he("הַצַּדִּיק")+" = the righteous (one); "+he("הַטּוֹב")+" = the good (thing)."},
  {h:"No article anywhere", a:"With an indefinite noun, an adjective after it is usually attributive.", ex:he("אִישׁ טוֹב")+" = a good man."}
 ]},
{id:"pronouns", nav:"III.C Pronouns", title:"III.C &middot; Pronouns: independent and suffixed",
 html:'<h3>Independent (subject) pronouns</h3><div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Hebrew</th><th>Meaning</th><th>Hebrew</th><th>Meaning</th></tr></thead><tbody>'+
   '<tr><td class="he">'+he("אֲנִי / אָנֹכִי")+'</td><td>I</td><td class="he">'+he("אֲנַחְנוּ")+'</td><td>we</td></tr>'+
   '<tr><td class="he">'+he("אַתָּה")+'</td><td>you (m. sg.)</td><td class="he">'+he("אַתֶּם")+'</td><td>you (m. pl.)</td></tr>'+
   '<tr><td class="he">'+he("אַתְּ")+'</td><td>you (f. sg.)</td><td class="he">'+he("אַתֵּן")+'</td><td>you (f. pl.)</td></tr>'+
   '<tr><td class="he">'+he("הוּא")+'</td><td>he</td><td class="he">'+he("הֵם / הֵמָּה")+'</td><td>they (m.)</td></tr>'+
   '<tr><td class="he">'+he("הִיא")+'</td><td>she</td><td class="he">'+he("הֵן / הֵנָּה")+'</td><td>they (f.)</td></tr></tbody></table></div>'+
   '<h3>Pronominal suffixes</h3><div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Suffix</th><th>Meaning</th><th>Suffix</th><th>Meaning</th></tr></thead><tbody>'+
   '<tr><td class="he">'+he("ִי")+'</td><td>my / me</td><td class="he">'+he("נוּ")+'</td><td>our / us</td></tr>'+
   '<tr><td class="he">'+he("ְךָ")+'</td><td>your / you (m. sg.)</td><td class="he">'+he("כֶם")+'</td><td>your / you (m. pl.)</td></tr>'+
   '<tr><td class="he">'+he("ֵךְ")+'</td><td>your / you (f. sg.)</td><td class="he">'+he("כֶן")+'</td><td>your / you (f. pl.)</td></tr>'+
   '<tr><td class="he">'+he("וֹ")+'</td><td>his / him</td><td class="he">'+he("ָם")+'</td><td>their / them (m.)</td></tr>'+
   '<tr><td class="he">'+he("ָהּ")+'</td><td>her</td><td class="he">'+he("ָן")+'</td><td>their / them (f.)</td></tr></tbody></table></div>',
 concepts:[
  {h:"Independent pronouns", a:"Stand alone as their own word, usually as the subject.", ex:he("אֲנִי יְהוָה")+" = I am the LORD."},
  {h:"Suffix on a noun = possession", a:"Attached to a noun, the suffix means my, your, his&hellip;", ex:he("תּוֹרָתוֹ")+" tôrātô = his law; "+he("בְּרִיתִי")+" = my covenant."},
  {h:"Suffix on a verb = direct object", a:"Attached to a verb, the suffix is the object: me, you, him&hellip;", ex:he("יְבָרֶכְךָ יְהוָה")+" = the LORD bless <b>you</b> (Num 6:24)."},
  {h:"Suffix on a preposition", a:"The suffix is the object of the preposition.", ex:he("לִי")+" = to me; "+he("לוֹ")+" = to him."}
 ]},
{id:"order", nav:"III.D Word order", title:"III.D &middot; Word order: V-S-DO-M",
 concepts:[
  {h:"Verb, Subject, Direct Object, Modifier", a:"The normal order of a Hebrew clause: the verb comes first, then the subject, then the direct object, then any modifier (a prepositional phrase or adverb).", ex:he("וַיִּבְרָא אֱלֹהִים אֶת־הָאָדָם בְּצַלְמוֹ")+" = and created (V) God (S) the man (DO) in his image (M) &mdash; Gen 1:27."},
  {h:"The sign of the direct object", a:"A definite direct object is often marked by "+he("אֵת")+" (or "+he("אֶת־")+"), which is not translated.", ex:"In Gen 1:27, "+he("אֶת־הָאָדָם")+" marks &ldquo;the man&rdquo; as the object."},
  {h:"Changing the order puts weight on a word", a:"When something other than the verb comes first, it is usually being stressed.", ex:he("בְּרֵאשִׁית בָּרָא אֱלֹהִים")+" (Gen 1:1) puts &ldquo;in the beginning&rdquo; (M) first."}
 ]},
{id:"verbs", nav:"III.E Verbs", title:"III.E &middot; Verbs: perfect, imperfect, stems, volitional forms",
 html:'<h3>Spotting perfect and imperfect</h3><div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Perfect = endings</th><th>Imperfect = prefixes</th></tr></thead><tbody>'+
   '<tr><td>'+he("קָטַל")+' qāṭal &mdash; he killed (3 m. sg.)</td><td>'+he("יִקְטֹל")+' yiqṭōl &mdash; he will kill (3 m. sg.)</td></tr>'+
   '<tr><td>'+he("קָטַלְתִּי")+' qāṭaltî &mdash; I killed (1 c. sg.)</td><td>'+he("אֶקְטֹל")+' ʾeqṭōl &mdash; I will kill (1 c. sg.)</td></tr>'+
   '<tr><td>'+he("קָטְלוּ")+' qāṭəlû &mdash; they killed (3 c. pl.)</td><td>'+he("תִּקְטֹל")+' tiqṭōl &mdash; you will kill (2 m. sg.)</td></tr></tbody></table></div>'+
   '<h3>The stems: kind of action &times; voice</h3><div class="tblwrap"><table class="ga-tbl"><thead><tr><th></th><th>Active</th><th>Passive</th><th>Reflexive</th></tr></thead><tbody>'+
   '<tr><td><b>Simple</b></td><td>Qal</td><td>Niphal</td><td>(Niphal)</td></tr>'+
   '<tr><td><b>Intensive</b></td><td>Piel</td><td>Pual</td><td>Hithpael</td></tr>'+
   '<tr><td><b>Causative</b></td><td>Hiphil</td><td>Hophal</td><td>&mdash;</td></tr></tbody></table></div>',
 concepts:[
  {h:"Perfect = completed action", a:"Built with endings. Usually translated with an English past.", ex:he("בָּרָא אֱלֹהִים")+" = God created (Gen 1:1)."},
  {h:"Imperfect = continuous (incomplete) action", a:"Built with prefixes ("+he("י ת א נ")+"). Usually translated as present or future.", ex:he("יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד")+" = the LORD will reign forever and ever (Exod 15:18)."},
  {h:"Person, gender, number", a:"Person: 1st, 2nd, 3rd. Gender: masculine, feminine, or common (one form for both; the 1st person is always common). Number: singular or plural.", ex:he("קָטַלְתִּי")+" = 1st person, common, singular: I killed."},
  {h:"Stems = kind of action and voice", a:"Kind of action: simple, intensive, causative. Voice: active, passive, reflexive. Qal = simple active; Niphal = simple passive (or reflexive); Piel = intensive active; Pual = intensive passive; Hithpael = intensive reflexive; Hiphil = causative active; Hophal = causative passive.", ex:"Your list marks "+he("הָלַל")+" as a Piel verb: "+he("הַלְלוּ יָהּ")+" = praise the LORD."},
  {h:"Imperative, jussive, cohortative", a:"Three ways to express will. Imperative = a command to the 2nd person. Jussive = &ldquo;let him / may it&rdquo; (3rd person). Cohortative = &ldquo;let me / let us&rdquo; (1st person).", ex:he("שְׁמַע יִשְׂרָאֵל")+" = Hear, O Israel (imperative, Deut 6:4); "+he("יְהִי אוֹר")+" = let there be light (jussive, Gen 1:3); "+he("נַעֲשֶׂה אָדָם")+" = let us make man (cohortative, Gen 1:26)."}
 ],
 flags:["Your guide says Hebrew verbs come in <b>six</b> stems. The usual chart lists seven (Qal, Niphal, Piel, Pual, Hithpael, Hiphil, Hophal), because Hithpael is counted separately. If your class chart lists six, learn that one."]}
];

/* ================================================================ grammar and alphabet questions */
var QB = [
/* overview */
{s:"overview",t:"mc",q:"Which two parts of the exam carry a fixed 10 points each?",a:"Finishing the textbook and pronunciation",w:["Vocabulary and transliteration","Transliteration and pronunciation","Finishing the textbook and vocabulary"],e:"Textbook reading = 10 points; pronunciation = 10 points."},
{s:"overview",t:"tf",q:"Pronunciation counts toward the score on this exam.",a:true,e:"His guide: the pronunciation portion contributes 10 points."},
/* vowels */
{s:"vowels",t:"mc",q:"Which of these is a <b>short</b> vowel?",a:"Pathach "+he("בַּ"),w:["Qamets "+he("בָּ"),"Tsere "+he("בֵּ"),"Holem "+he("בֹּ")],e:"Pathach is short (a). Qamets, Tsere and Holem are changeable long."},
{s:"vowels",t:"mc",q:"Which of these is <b>unchangeably long</b>?",a:"Hireq Yod "+he("בִּי"),w:["Hireq "+he("בִּ"),"Seghol "+he("בֶּ"),"Qibbuts "+he("בֻּ")],e:"A vowel written with a vowel letter (י or ו) is unchangeably long."},
{s:"vowels",t:"mc",q:"Holem Waw "+he("בּוֹ")+" belongs to which class?",a:"Unchangeably long",w:["Changeable long","Short","Reduced"],e:"Holem Waw (ô) is written with a vowel letter, so it is unchangeably long. Holem alone is changeable long."},
{s:"vowels",t:"mc",q:"Tsere "+he("בֵּ")+" belongs to which class?",a:"Changeable long",w:["Unchangeably long","Short","Reduced"],e:"Tsere (ē) is changeable long; Tsere Yod (ê) is unchangeably long."},
{s:"vowels",t:"mc",q:"Which list is all <b>short</b> vowels?",a:"Pathach, Seghol, Hireq",w:["Pathach, Qamets, Tsere","Seghol, Tsere, Holem","Hireq, Shureq, Qibbuts"],e:"Short: Pathach, Seghol, Hireq, Qamets Hatuf, Qibbuts. Shureq is unchangeably long."},
{s:"vowels",t:"mc",q:"How is a changeable long vowel marked in transliteration?",a:"With a line over it (ā, ē, ō)",w:["With a hat over it (â, ê, ô)","With no mark at all (a, e, o)","With a small raised letter (ᵃ, ᵉ, ᵒ)"],e:"Line = changeable long; hat = unchangeably long; no mark = short."},
{s:"vowels",t:"mc",q:"In "+he("חָכְמָה")+" (wisdom), the first "+he("ָ")+" is:",a:"Qamets Hatuf (short o), in a closed unaccented syllable",w:["Qamets (long ā), in an open accented syllable","Qamets Hatuf (short o), in an open accented syllable","Qamets (long ā), in a closed unaccented syllable"],e:"ḥoḵ-mâ: the syllable is closed by the silent Shewa and unaccented, so the mark is Qamets Hatuf."},
{s:"vowels",t:"tf",q:"Shureq "+he("בּוּ")+" is a short vowel.",a:false,e:"Shureq (û) is unchangeably long. Qibbuts (u) is the short u."},
{s:"vowels",t:"tf",q:"In defective writing a long vowel loses its vowel letter but is still long.",a:true,e:"For example "+he("דָּוִיד")+" &rarr; "+he("דָּוִד")+"."},
{s:"vowels",t:"mc",q:"The three hateph vowels (Hateph Pathach, Seghol, Qamets) are:",a:"Reduced vowels",w:["Short vowels","Changeable long vowels","Unchangeably long vowels"],e:"They are the reduced class, all said like the a in amuse."},
/* shewa */
{s:"shewa",t:"mc",q:"In "+he("בְּרִית")+" (covenant), the Shewa is:",a:"Vocal, because it is under the first letter of the word",w:["Silent, because it is under the first letter of the word","Vocal, because it follows a long vowel","Silent, because it closes a syllable"],e:"Shewa under the first letter is always vocal: bərît."},
{s:"shewa",t:"mc",q:"In "+he("מִצְוָה")+" (commandment), the Shewa is:",a:"Silent, because a short vowel comes before it",w:["Vocal, because a short vowel comes before it","Vocal, because it is under a daghesh forte","Silent, because it is at the end of the word"],e:"Short vowel before it &rarr; it closes the syllable: miṣ-wâ."},
{s:"shewa",t:"mc",q:"Two Shewas stand side by side in the middle of a word ("+he("יִשְׁמְרוּ")+"). Which is which?",a:"The first is silent, the second vocal",w:["The first is vocal, the second silent","Both are vocal","Both are silent"],e:"First of two = silent; second of two = vocal: yiš-mə-rû."},
{s:"shewa",t:"mc",q:"A Shewa under a letter with a daghesh forte ("+he("הַמְּלָכִים")+") is:",a:"Vocal",w:["Silent","Silent unless it ends the word","Vocal only at the start of a word"],e:"The doubled letter closes one syllable and starts the next, so the Shewa is vocal: ham-mə-lā-ḵîm."},
{s:"shewa",t:"mc",q:"A Shewa that comes right after a <b>long</b> vowel ("+he("קֹטְלִים")+") is:",a:"Vocal",w:["Silent","Silent if the word is a verb","Vocal only under a begadkephat letter"],e:"Long vowel before it &rarr; vocal: qō-ṭə-lîm."},
{s:"shewa",t:"tf",q:"A Shewa at the end of a word, as in "+he("מֶלֶךְ")+", is vocal.",a:false,e:"At the end of a word Shewa is silent: meleḵ."},
{s:"shewa",t:"mc",q:"How is a vocal Shewa transliterated?",a:"ə (a small upside-down e)",w:["e (a plain e)","Nothing at all","ē (an e with a line)"],e:"Vocal = ə. Silent = nothing."},
{s:"shewa",t:"mc",q:"In "+he("כְּתוּבִים")+" (writings), the Shewa under "+he("כּ")+" is:",a:"Vocal: kətûḇîm",w:["Silent: ktûḇîm","Vocal: ketûḇîm","Silent: kətûḇîm"],e:"Under the first letter = vocal, written ə."},
{s:"shewa",t:"tf",q:"Shewa appears in the vowel chart with the short vowels.",a:false,e:"Shewa belongs to no vowel class, so it is not in the charts."},
/* finals */
{s:"finals",t:"mc",q:"Which five letters have final forms?",a:"Kaf, Mem, Nun, Pe, Tsade",w:["Bet, Gimel, Dalet, Kaf, Pe","Kaf, Mem, Nun, Ayin, Tsade","Mem, Nun, Samek, Pe, Qof"],e:"KaM NePeTS: Kaf, Mem, Nun, Pe, Tsade."},
{s:"finals",t:"mc",q:"What is the final form of "+he("מ")+"?",a:he("ם"),w:[he("ן"),he("ס"),he("ך")],e:"Final Mem is the closed box "+he("ם")+". Samek "+he("ס")+" is round."},
{s:"finals",t:"mc",q:"What is the final form of "+he("נ")+"?",a:he("ן"),w:[he("ך"),he("ו"),he("ף")],e:"Final Nun "+he("ן")+" goes straight down below the line."},
{s:"finals",t:"mc",q:"What is the final form of "+he("צ")+"?",a:he("ץ"),w:[he("ע"),he("ף"),he("ק")],e:"Final Tsade "+he("ץ")+", as in "+he("אֶרֶץ")+"."},
{s:"finals",t:"tf",q:"A final form changes how the letter is pronounced.",a:false,e:"Only the shape changes; sound and transliteration stay the same."},
{s:"finals",t:"tf",q:"Final forms appear only at the end of a word.",a:true,e:"That is what makes them final."},
/* dagesh */
{s:"dagesh",t:"mc",q:"Which six letters are the begadkephat letters?",a:he("ב ג ד כ פ ת"),w:[he("ב ג ד ך פ ט"),he("א ה ח ע ר ת"),he("ב ג ד ק פ ת")],e:"Bet, Gimel, Dalet, Kaf, Pe, Taw."},
{s:"dagesh",t:"mc",q:"What does a daghesh lene do?",a:"Makes a begadkephat letter hard",w:["Doubles any consonant","Makes a begadkephat letter soft","Shows that a letter is silent"],e:"Lene = hard sound (b, g, d, k, p, t). Forte = doubling."},
{s:"dagesh",t:"mc",q:"What does a daghesh forte do?",a:"Doubles the consonant",w:["Makes the consonant hard","Makes the consonant silent","Marks the accented syllable"],e:"Forte doubles: "+he("שַׁבָּת")+" = šabbāt."},
{s:"dagesh",t:"mc",q:"Which letters can never take a daghesh forte?",a:"The gutturals "+he("א ע ה ח")+" and "+he("ר"),w:["The begadkephat letters","The five final forms","Sin and Shin"],e:"Gutturals and Resh refuse doubling."},
{s:"dagesh",t:"mc",q:"In "+he("שַׁבָּת")+", the dot in "+he("בּ")+" is:",a:"Forte, because a vowel comes right before it",w:["Lene, because "+he("ב")+" is a begadkephat letter","Lene, because it is in the middle of the word","Forte, because no vowel comes before it"],e:"A begadkephat letter right after a vowel takes forte: šab-bāt."},
{s:"dagesh",t:"mc",q:"In "+he("בַּיִת")+", the dot in "+he("בּ")+" is:",a:"Lene, because it starts the word",w:["Forte, because it starts the word","Forte, because a vowel follows it","Lene, because a vowel comes before it"],e:"Begadkephat at the start of a word = lene: bayit."},
{s:"dagesh",t:"mc",q:"In "+he("אִשָּׁה")+" (woman), the dot in "+he("שּׁ")+" must be:",a:"Forte, because "+he("ש")+" is not a begadkephat letter",w:["Lene, because "+he("ש")+" is not a begadkephat letter","Lene, because it follows a short vowel","Forte, because it ends a syllable"],e:"Any daghesh outside the six begadkephat letters is forte: ʾiššâ."},
{s:"dagesh",t:"mc",q:"In "+he("גִּבּוֹר")+" (mighty), which is right?",a:he("גּ")+" has a lene, "+he("בּ")+" has a forte",w:[he("גּ")+" has a forte, "+he("בּ")+" has a lene","Both have a lene","Both have a forte"],e:"Start of word = lene; after a vowel = forte: gibbôr."},
{s:"dagesh",t:"mc",q:"Without a daghesh, "+he("כ")+" is said:",a:"ch as in Bach (ḵ)",w:["k as in king (k)","kh as in khaki (k)","g as in God (g)"],e:"Soft Kaf = ḵ; hard "+he("כּ")+" = k."},
{s:"dagesh",t:"mc",q:"Without a daghesh, "+he("ב")+" is said and written:",a:"v as in vine, written ḇ",w:["b as in boy, written b","v as in vine, written v","b as in boy, written ḇ"],e:"Soft Bet = ḇ (v sound)."},
{s:"dagesh",t:"tf",q:"Daghesh lene and daghesh forte look exactly the same.",a:true,e:"Both are a dot in the letter; you tell them apart by the letter and what comes before it."},
/* translit */
{s:"translit",t:"mc",q:"How are Alef and Ayin transliterated?",a:"Alef ʾ, Ayin ʿ",w:["Alef ʿ, Ayin ʾ","Both are left out because they are silent","Alef a, Ayin e"],e:"Both are silent but still written: ʾ and ʿ."},
{s:"translit",t:"mc",q:"Which letter is transliterated ṣ?",a:"Tsade "+he("צ"),w:["Samek "+he("ס"),"Sin "+he("שׂ"),"Shin "+he("שׁ")],e:"Tsade = ṣ; Samek = s; Sin = ś; Shin = š."},
{s:"translit",t:"mc",q:"Which letter is transliterated ṭ?",a:"Ṭet "+he("ט"),w:["Taw "+he("ת"),"Dalet "+he("ד"),"Ḥet "+he("ח")],e:"Ṭet = ṭ (with a dot); Taw = t."},
{s:"translit",t:"mc",q:"Which letter is transliterated ḥ?",a:"Ḥet "+he("ח"),w:["He "+he("ה"),"Kaf "+he("כ"),"Ayin "+he("ע")],e:"Ḥet = ḥ (ch as in Bach); He = h."},
{s:"translit",t:"mc",q:"Shin "+he("שׁ")+" and Sin "+he("שׂ")+" are written:",a:"š and ś",w:["s and š","ś and š","sh and s"],e:"The dot on the right = Shin (š, sh); on the left = Sin (ś, s)."},
{s:"translit",t:"mc",q:"Why is "+he("צַדִּיק")+" written ṣaddîq and not ṣadiyq?",a:"The Yod is a vowel letter: it makes the î, and the daghesh doubles the d",w:["The Yod is a consonant: it makes the y, and the daghesh hardens the d","The Yod is silent, and the daghesh shows the accent","The Yod is a vowel letter, and the daghesh makes the d soft"],e:"Hireq Yod = î; daghesh forte in "+he("ד")+" = dd."},
{s:"translit",t:"mc",q:"How do you transliterate "+he("רוּחַ")+" (spirit)?",a:"rûaḥ",w:["rûḥa","ruḥa","rûah"],e:"Furtive Pathach under a final guttural is said before it: rû-aḥ."}
];

/* ---------------------------------------------------------------- questions built from the 60 words and the letters */
function vocabWord(v){ return '<span class="he" lang="he" style="font-size:1.6em">'+v.h+'</span>'; }
function sameishGloss(a, b){ return a.g === b.g || /LORD|^Lord$/.test(a.g) && /LORD|^Lord$/.test(b.g); }
function vocabQ(v, i, dir){
  var others = shuffle(HVOCAB.filter(function(o){ return o !== v && !sameishGloss(o, v); }));
  var same = others.filter(function(o){ return o.pos.split(" ")[0] === v.pos.split(" ")[0] || o.pos.indexOf(v.pos.split(" ").pop()) >= 0; });
  var wrong = uniqWrong(same.concat(others), function(o){ return dir === "en" ? o.g : o.h; }, 3);
  if(dir === "en") return {key:"v"+i+"e", s:"vocab", kind:"mc", tag:"Vocabulary", text:"Which Hebrew word means <b>"+v.g+"</b>?",
    opts:[{html:he(v.h), ok:true}].concat(wrong.map(function(o){ return {html:he(o.h), ok:false}; })),
    explain:he(v.h)+" ("+HTR[v.h]+") = "+v.g+".", miss:v.g+" &mdash; <b>"+he(v.h)+"</b>"};
  return {key:"v"+i, s:"vocab", kind:"mc", tag:"Vocabulary", text:"What does "+vocabWord(v)+" mean?",
    opts:[{html:v.g, ok:true}].concat(wrong.map(function(o){ return {html:o.g, ok:false}; })),
    explain:he(v.h)+" ("+HTR[v.h]+") = "+v.g+" &mdash; "+v.pos+", list "+v.l+".", miss:he(v.h)+" &mdash; <b>"+v.g+"</b>"};
}
function uniqWrong(list, key, n){ var seen = {}, out = []; list.forEach(function(o){ var k = key(o); if(!seen[k] && out.length < n){ seen[k] = 1; out.push(o); } }); return out; }
/* near-miss transliterations: the slips the exam punishes (length marks, soft letters, doubling, Shewa) */
var SLIPS = [["â","ā"],["ā","a"],["ô","ō"],["ō","o"],["î","i"],["û","u"],["ê","ē"],["ē","e"],["ḇ","b"],["ḵ","k"],["ḏ","d"],["ə","e"],["ʿ","ʾ"],["ʾ",""],["ṣ","s"],["š","s"],["ṭ","t"],["ḥ","h"],["šš","š"],["dd","d"],["bb","b"],["ă","a"],["ĕ","e"]];
function slips(tr){
  var out = [];
  SLIPS.forEach(function(p){ if(tr.indexOf(p[0]) >= 0){ var x = tr.replace(p[0], p[1]); if(x && x !== tr && out.indexOf(x) < 0) out.push(x); } });
  for(var i = 0; i < out.length && out.length < 8; i++){
    SLIPS.forEach(function(p){ if(out[i].indexOf(p[0]) >= 0){ var y = out[i].replace(p[0], p[1]); if(y && y !== tr && out.indexOf(y) < 0 && out.length < 8) out.push(y); } });
  }
  return out;
}
function translitQ(v, i){
  var tr = HTR[v.h], wrong = pick(slips(tr), 3);
  if(wrong.length < 3 || tr === "YHWH") return null;
  return {key:"t"+i, s:"translit", kind:"mc", tag:"Transliteration", text:"Which is the right transliteration of "+vocabWord(v)+"?",
    opts:[{html:tr, ok:true}].concat(wrong.map(function(w){ return {html:w, ok:false}; })),
    explain:he(v.h)+" = <b>"+tr+"</b> ("+v.g+").", miss:he(v.h)+" &mdash; <b>"+tr+"</b>"};
}
function letterQs(){
  var out = [];
  HLETTERS.forEach(function(l, i){
    var look = [];
    HLOOK.forEach(function(g){ if(g.indexOf(l.name) >= 0) g.forEach(function(x){ x = x.replace(/^final /, ""); if(x !== l.name && look.indexOf(x) < 0) look.push(x); }); });
    var rest = shuffle(HLETTERS.map(function(o){ return o.name; }).filter(function(nm){ return nm !== l.name && look.indexOf(nm) < 0; }));
    var wrong = look.concat(rest).slice(0, 3);
    out.push({key:"l"+i, s:"translit", kind:"mc", tag:"Letters", text:"Which letter is this? "+'<span class="he" lang="he" style="font-size:2em">'+l.g+'</span>',
      opts:[{html:l.name, ok:true}].concat(wrong.map(function(w){ return {html:w, ok:false}; })),
      explain:he(l.g)+" is "+l.name+": "+l.sound+", written "+l.tr+".", miss:he(l.g)+" &mdash; <b>"+l.name+"</b>"});
  });
  return out;
}
APP.kinds = [
  {id:"vocab", label:"Vocabulary", when:function(sec){ return sec === "all" || sec === "vocab"; },
   make:function(sec, n){ return HVOCAB.map(function(v, i){ return vocabQ(v, i, Math.random() < 0.5 ? "he" : "en"); }); }},
  {id:"translit", label:"Transliteration", when:function(sec){ return sec === "all" || sec === "translit"; },
   make:function(){ return HVOCAB.map(translitQ).filter(Boolean); }},
  {id:"letters", label:"Letters", when:function(sec){ return sec === "all" || sec === "translit"; },
   make:function(){ return letterQs(); }}
];
APP.mixKinds = ["vocab", "translit"];
/* generated questions carry their own section names for the results table */
APP.sections.push({id:"vocab", nav:"Vocabulary (60 words)", title:"Vocabulary: the 60 words", noQuiz:true,
  intro:"All six lists. The <b>Words</b> tab has them as flashcards.",
  html:'<div class="tblwrap"><table class="ga-tbl"><thead><tr><th>Hebrew</th><th>Written</th><th>Meaning</th><th>List</th></tr></thead><tbody>'+
    HVOCAB.map(function(v){ return '<tr><td class="he">'+he(v.h)+'</td><td>'+HTR[v.h]+'</td><td>'+v.g+' <span style="color:var(--muted);font-size:13px">('+v.pos+')</span></td><td>'+v.l+'</td></tr>'; }).join("")+'</tbody></table></div>'});

/* ---------------------------------------------------------------- the Words tab: flashcards by list */
APP.tabs = [{id:"words", label:"Words",
  render:function(root){
    var sel = store ? (store.get("words.list") || "all") : "all";
    root.innerHTML = '<div class="ga-pick"><span class="label">List</span><div class="seg" id="wList">'+
      [["all","All 60"],["1","1"],["2","2"],["3","3"],["4","4"],["5","5"],["6","6"]].map(function(o){ return '<button type="button" data-v="'+o[0]+'" aria-pressed="'+(o[0] === sel)+'">'+o[1]+'</button>'; }).join("")+
      '</div><div class="seg" id="wDir"><button type="button" data-v="he" aria-pressed="true">Hebrew first</button><button type="button" data-v="en" aria-pressed="false">English first</button></div></div><div id="wCards"></div>';
    var cards = makeCards($("#wCards")), dir = "he";
    function load(){
      var list = HVOCAB.filter(function(v){ return sel === "all" || String(v.l) === sel; });
      cards.load(shuffle(list).map(function(v){
        var heFace = '<div class="mid he" lang="he">'+v.h+'</div>', enFace = '<div class="bname">'+v.g+'</div><div class="bsound" style="margin-top:10px">'+v.pos+'</div>';
        return dir === "he" ? {front:heFace, back:enFace+'<div class="btr" style="margin-top:10px">'+HTR[v.h]+'</div>'} : {front:enFace, back:heFace+'<div class="btr" style="margin-top:10px">'+HTR[v.h]+'</div>'};
      }));
    }
    $("#wList").addEventListener("click", function(e){ var b = e.target.closest("button"); if(!b) return; sel = b.getAttribute("data-v"); store.set("words.list", sel); $$("#wList button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); load(); });
    $("#wDir").addEventListener("click", function(e){ var b = e.target.closest("button"); if(!b) return; dir = b.getAttribute("data-v"); $$("#wDir button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); load(); });
    load();
    APP.tabs[0].keys = function(ev){ return cards.keys(ev); };
  }}];
APP.tabOrder = ["start","guide","words","practice"];
