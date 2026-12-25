/* =========================================================
   越南文 → 中文諧音（粗略）
   做法：越南文音節 → 拆成「聲母＋韻母」(忽略聲調)
        → 對應到華語拼音的候選聲母、韻母
        → 依序組合，取第一個存在的拼音 → 換成一個常用字
   結果只是參考，請再手動修改。
   ========================================================= */
(function () {
  /* ---------- 拼音 → 常用字 ---------- */
  const PY = `
a阿 ai愛 an安 ang昂 ao奧 e額 ei欸 en恩 er兒 o哦 ou歐
yi一 ya呀 ye也 yao要 you有 yan言 yin因 yang羊 ying英 yong用 yu魚 yue月 yuan元 yun雲
wu烏 wa哇 wo我 wai外 wei威 wan萬 wen文 wang王 weng翁
ba巴 bai白 ban班 bang幫 bao包 bei杯 ben本 beng崩 bi比 bie別 biao標 bian邊 bin賓 bing冰 bo波 bu布
pa怕 pai派 pan盤 pang胖 pao跑 pei配 pen盆 peng朋 pi皮 piao票 pian片 pin品 ping平 po婆 pu普
ma媽 mai買 man滿 mang忙 mao毛 mei美 men門 meng夢 mi米 mie滅 miao秒 mian面 min民 ming明 mo摸 mou某 mu木
fa發 fan飯 fang方 fei飛 fen分 feng風 fo佛 fou否 fu福
da大 dai帶 dan單 dang當 dao到 de得 dei得 deng燈 di地 die跌 diao掉 diu丟 dian點 ding丁 dong東 dou都 du讀 duan短 dui對 dun頓 duo多
ta他 tai太 tan談 tang湯 tao陶 te特 teng騰 ti替 tie鐵 tiao條 tian天 ting聽 tong通 tou頭 tu圖 tuan團 tui推 tun吞 tuo拖
na那 nai奶 nan南 nang囊 nao腦 ne呢 nei內 nen嫩 neng能 ni尼 nie捏 niao鳥 niu牛 nian年 nin您 niang娘 ning寧 nong農 nu努 nuan暖 nuo諾 nü女 nue虐
la拉 lai來 lan藍 lang浪 lao老 le樂 lei雷 leng冷 li里 lia倆 lie列 liao聊 liu六 lian連 lin林 liang亮 ling零 long龍 lou樓 lu路 luan巒 lun論 luo羅 lü綠 lue略
ga嘎 gai該 gan感 gang剛 gao高 ge哥 gei給 gen根 geng更 gong工 gou夠 gu古 gua瓜 guai乖 guan關 guang光 gui貴 gun滾 guo國
ka卡 kai開 kan看 kang康 kao靠 ke可 ken肯 keng坑 kong空 kou口 ku酷 kua誇 kuai快 kuan寬 kuang狂 kui魁 kun昆 kuo闊
ha哈 hai海 han漢 hang航 hao好 he和 hei黑 hen很 heng恆 hong紅 hou後 hu虎 hua花 huai懷 huan歡 huang黃 hui會 hun婚 huo火
ji機 jia家 jie姐 jiao叫 jiu九 jian見 jin金 jiang江 jing京 jiong炯 ju居 jue覺 juan卷 jun軍
qi七 qia恰 qie切 qiao橋 qiu秋 qian千 qin親 qiang強 qing青 qiong窮 qu去 que缺 quan全 qun群
xi西 xia夏 xie謝 xiao小 xiu秀 xian先 xin新 xiang香 xing星 xiong熊 xu須 xue雪 xuan宣 xun訊
zha扎 zhai摘 zhan站 zhang張 zhao找 zhe這 zhen真 zheng正 zhi知 zhong中 zhou周 zhu主 zhua抓 zhuan專 zhuang莊 zhui追 zhun準 zhuo桌
cha茶 chai柴 chan產 chang長 chao超 che車 chen陳 cheng成 chi吃 chong衝 chou抽 chu出 chuan川 chuang窗 chui吹 chun春 chuo戳
sha沙 shai曬 shan山 shang上 shao少 she設 shei誰 shen身 sheng生 shi是 shou手 shu書 shua刷 shuai帥 shuang雙 shui水 shun順 shuo說
ran然 rang讓 rao繞 re熱 ren人 reng仍 ri日 rong容 rou肉 ru如 ruan軟 rui瑞 run潤 ruo若
za雜 zai在 zan讚 zang葬 zao早 ze則 zen怎 zeng增 zi字 zong總 zou走 zu組 zuan鑽 zui最 zun尊 zuo做
ca擦 cai菜 can餐 cang藏 cao草 ce測 cen參 ceng層 ci次 cong從 cou湊 cu粗 cuan竄 cui催 cun村 cuo錯
sa撒 sai賽 san三 sang桑 sao掃 se色 sen森 seng僧 si思 song送 sou搜 su蘇 suan酸 sui歲 sun孫 suo所`;
  const CHAR = {};
  PY.trim().split(/\s+/).forEach(t => { CHAR[t.slice(0, -1)] = t.slice(-1); });

  /* ---------- 越南文聲母 → 拼音聲母候選 ---------- */
  const INITIALS = [
    ["ngh", ["", "n", "w"]], ["ng", ["", "n", "w"]], ["nh", ["n", ""]], ["ch", ["zh", "j", "q"]],
    ["gh", ["g"]], ["gi", ["z", "j", "y"]], ["kh", ["k", "h"]], ["ph", ["f"]], ["th", ["t"]],
    ["tr", ["zh", "j"]], ["qu", ["g", "k"]], ["b", ["b", "p"]], ["c", ["g", "k"]], ["d", ["z", "y", "j"]],
    ["đ", ["d", "t"]], ["g", ["g"]], ["h", ["h"]], ["k", ["g", "k"]], ["l", ["l"]], ["m", ["m"]],
    ["n", ["n", "l"]], ["p", ["b"]], ["r", ["r", "z"]], ["s", ["s", "sh", "x"]], ["t", ["d", "t"]],
    ["v", ["w", "f", ""]], ["x", ["s", "x"]]
  ];

  /* ---------- 越南文韻母 → 拼音韻母候選 ----------
     key：母音（去聲調）＋ 韻尾類別
       n = n/m 結尾，ng，nh，ch，T = c/p/t 結尾           */
  const R = {
    a: ["a"], "ă": ["a"], "â": ["e"], e: ["ei", "ie", "e"], "ê": ["ei", "e"], i: ["i"], y: ["i"],
    o: ["o", "uo"], "ô": ["o", "uo", "ou", "u"], "ơ": ["e", "o"], u: ["u"], "ư": ["i", "e", "u"],
    ia: ["ie", "ia", "i"], "iê": ["ie", "ia"], "yê": ["ie"], ua: ["uo", "u"], "uô": ["uo", "u"],
    "ưa": ["e", "ua"], "ươ": ["uo", "e"],
    ai: ["ai"], ay: ["ai"], "ây": ["ei", "ai"], ao: ["ao"], au: ["ao"], "âu": ["ou"], eo: ["iao", "ao"],
    "êu": ["iu", "ou"], iu: ["iu"], oi: ["ui", "ai"], "ôi": ["ui", "ei"], "ơi": ["ei", "ai"], ui: ["ui"],
    "ưi": ["ui", "i"], "uôi": ["ui"], "ươi": ["ui", "ei"], "ưu": ["iu", "ou"], "ươu": ["iu"],
    "iêu": ["iao"], "yêu": ["iao"], uy: ["ui"],
    an: ["an"], "ăn": ["en", "an"], "ân": ["en", "un"], en: ["ian", "en", "an"], "ên": ["en"], in: ["in"],
    on: ["uan", "un"], "ôn": ["un", "en"], "ơn": ["en"], un: ["un", "en"], "ưn": ["en"],
    "iên": ["ian", "an"], "yên": ["ian", "an"], "uôn": ["uan"], "ươn": ["uan", "an"],
    ang: ["ang"], "ăng": ["ang", "eng"], "âng": ["eng"], eng: ["eng"], ong: ["ong", "eng"], "ông": ["ong", "eng"],
    ung: ["ong", "eng"], "ưng": ["eng"], "iêng": ["iang", "ing"], "uông": ["uang", "ong"],
    "ương": ["uang", "ang", "iang"],
    anh: ["an", "ang"], "ênh": ["en", "eng"], inh: ["ing", "in"], ach: ["ai"], "êch": ["ei", "ie"], ich: ["i"],
    aT: ["a"], "ăT": ["a"], "âT": ["e"], eT: ["ie", "ei"], "êT": ["ie", "ei"], iT: ["i"], oT: ["uo", "o"],
    "ôT": ["u", "uo"], "ơT": ["e"], uT: ["u"], "ưT": ["e"], "iêT": ["ie"], "yêT": ["ie"], "uôT": ["uo"],
    "ươT": ["uo", "e"]
  };

  /* 有 u/o 介音（hoa、quy、thuyết…）時的韻母 */
  const UVER = { a: "ua", ai: "uai", an: "uan", ang: "uang", ei: "ui", e: "uo", o: "uo", en: "un",
    eng: "ong", i: "ui", in: "un", ian: "uan", ie: "ue", ing: "ong" };

  /* 零聲母時的拼音寫法 */
  const ZERO = { i: "yi", in: "yin", ing: "ying", ia: "ya", ie: "ye", iao: "yao", iu: "you", ian: "yan",
    iang: "yang", iong: "yong", u: "wu", ua: "wa", uo: "wo", uai: "wai", ui: "wei", uan: "wan", un: "wen",
    uang: "wang", ong: "weng", ue: "yue" };

  const VOWEL = "aăâeêioôơuưy";
  function stripTone(s) {
    // 保留 ă â ê ô ơ ư 的字形符號，只拿掉 5 個聲調符號
    return s.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC");
  }

  function rimeKey(rime) {
    const m = rime.match(/^([aăâeêioôơuưy]+)(ch|nh|ng|c|m|n|p|t)?$/);
    if (!m) return null;
    let [, nuc, coda = ""] = m;
    if (coda === "m") coda = "n";
    if (coda === "c" || coda === "p" || coda === "t") coda = "T";
    return { nuc, coda };
  }

  function finalsFor(rime, forceGlide) {
    let glide = forceGlide;
    // hoa / hoe / hoă → o 是介音；thuy / thuê / huân → u 是介音
    if (!glide && rime.length > 1 &&
        ((rime[0] === "o" && "aăe".includes(rime[1])) || (rime[0] === "u" && "yêâơ".includes(rime[1])))) {
      glide = true; rime = rime.slice(1);
    }
    const k = rimeKey(rime);
    if (!k) return null;
    let c = R[k.nuc + k.coda] || R[k.nuc + (k.coda === "T" || k.coda === "ch" ? "" : k.coda)] || R[k.nuc];
    if (!c) {                                      // 再退一步：只看第一個母音
      c = R[k.nuc[0]] || ["a"];
      if (k.coda === "n") c = c.map(f => f + "n");
      else if (k.coda === "ng" || k.coda === "nh") c = c.map(f => f + "ng");
    }
    if (glide) c = c.flatMap(f => [UVER[f] || f, f]);
    return [...new Set(c)];
  }

  function syllable(word) {
    const raw = word;
    let s = stripTone(word.toLowerCase());
    if (!/^[a-zăâđêôơư]+$/.test(s)) return raw;    // 數字、符號等保留原樣
    let ini = null, inits = [""], glide = false;
    if (s === "gi") { inits = ["z", "j", "y"]; s = "i"; }
    else {
      for (const [v, p] of INITIALS) {
        if (s.startsWith(v) && (v !== "gi" || VOWEL.includes(s[2] || ""))) { ini = v; inits = p; break; }
      }
      if (ini) s = s.slice(ini.length);
      if (ini === "qu") glide = true;
    }
    const finals = finalsFor(s, glide);
    if (!finals) return raw;                        // 不像越南文音節（外來語等）
    // k 在 i/e 前（kiểm、kê）也可能接近 j/q
    if (ini === "k" || ini === "c") inits = [...inits, "j", "q"];
    // 找不到時的備援：去掉介音，再試幾個常見韻母
    const extra = finals.flatMap(f => f.length > 1 && /^[ui]/.test(f) ? [f.slice(1)] : [])
      .concat(["ei", "i", "u", "a", "e", "o", "en", "an"]);
    for (const f of [...new Set([...finals, ...extra])]) {
      for (const i of inits) {
        let py = i === "" ? (ZERO[f] || f) : i + f;
        if (/^[jqx]/.test(py)) py = py.replace(/^([jqx])ü/, "$1u");
        if (CHAR[py]) return CHAR[py];
      }
    }
    return raw;
  }

  /* 整句：每個越南文音節換成一個字，其他文字保留 */
  window.viToHomophone = function (text) {
    if (!text) return "";
    return text.split(/(\s+|[^\p{L}]+)/u).map(tok => /^\p{L}+$/u.test(tok) ? syllable(tok) : tok.trim())
      .join("");
  };
})();
