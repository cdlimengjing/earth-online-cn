
      // 省,出生(万),预期寿命,城镇化率%,梯队,常住人口(万),出生率‰ — 2024 年各省统计公报
      const RAW = "北京,13.3,82.49,87.8,1,2183,6.09;上海,11.8,82.55,89.5,1,2480,4.75;天津,6.8,81.3,85.5,1,1364,4.99;浙江,41,80.19,74.8,2,6670,6.17;江苏,42.63,79.32,75.5,2,8526,5.00;广东,113.3,79.31,75.9,3,12780,8.89;山东,64.9,79.18,67,2,10080.2,6.42;海南,9.8,79.05,62.5,2,1048,9.37;福建,29.1,78.29,71,2,4193,6.95;辽宁,18,78.68,73.5,2,4155,4.32;重庆,19.1,78.56,71.7,2,3190,5.99;吉林,9.7,78.37,64.6,2,2317,4.17;黑龙江,10.2,78.25,67,2,3029,3.35;广西,42,78.06,57,3,5013,8.37;湖北,31.4,78,65.5,2,5834,5.38;安徽,37.8,77.96,61.5,3,6123,6.17;四川,53.6,77.95,60,3,8364,6.41;山西,24,77.91,65,3,3446,6.94;湖南,38.6,77.88,61.8,3,6539,5.89;陕西,29.1,77.8,65.7,2,3953,7.36;河北,44,77.75,63,3,7378,5.90;江西,30,77.64,63,3,4502,6.65;河南,76.2,77.6,59.2,3,9785,7.78;内蒙古,13.2,77.56,69.6,2,2388,5.52;宁夏,8,76.58,67.3,2,729,10.97;新疆,24.6,75.65,59.6,2,2623,9.42;甘肃,19.69,75.64,56,3,2458,8.00;贵州,41.5,75.2,56,3,3860,10.74;云南,40.2,74.02,53,3,4655,8.62;青海,6,73.96,62.8,2,593,10.11;西藏,5.1,72.19,38.9,2,370,13.87"
        // 台湾、香港、澳门：当地统计部门 2024 年数据
        + ";台湾,13.49,80.2,80,1,2340,5.76;香港,3.67,85.5,100,1,752.4,4.9;澳门,0.36,85.3,100,1,68.83,5.3";
      const PROV = RAW.split(";").map((r) => { const [n, b, le, u, t, pop, br] = r.split(","); return { n, b: +b, le: +le, u: +u, t: +t, pop: +pop, br: +br }; });
      // 各地出生数据来源与户籍称呼
      const SRC = { 台湾: "台湾地区内政主管部门 2024 年户口统计", 香港: "香港特区政府统计处", 澳门: "澳门特区统计暨普查局" };
      const RES = { 台湾: "台湾居民", 香港: "香港居民", 澳门: "澳门居民" };
      const SAR = (p) => p.n === "香港" || p.n === "澳门";
      // 全国口径：31 省 954 万 + 台湾 13.49 万 + 香港 3.67 万 + 澳门 0.36 万 = 971.5 万；出生率 = 出生 / 总人口
      const CN = { births: 971.5, pop: 140828 + 2340 + 752.4 + 68.83 };
      CN.br = +((CN.births / CN.pop) * 1000).toFixed(2);
      // 户籍：港澳居民没有城乡之分；台湾居民带城乡
      const huji = (s) => (SAR(s.p) ? RES[s.p.n] : s.p.n === "台湾" ? `台湾居民（${s.urban ? "城镇" : "农村"}）` : `${s.urban ? "城镇" : "农村"}户口`);
      const place = (s) => (SAR(s.p) ? s.p.n : s.p.n + (s.city ? s.city.n : "") + (s.urban ? "城镇" : "农村"));
      [...PROV].sort((x, y) => y.br - x.br).forEach((p, i) => (p.rank = i + 1));
      // 市级城市：省 → 地级市（名+房价档1一线/2新一线强二线/3普通二线/4普通地级市/5县城+人口权重）。城市名与档均为真实地级市
      const CITY_RAW = "北京:北京1 10;上海:上海1 10;天津:天津2 10;重庆:重庆2 10"
        + ";河北:石家庄3 7,唐山3 5,保定3 4,廊坊3 4,邯郸4 4,沧州4 3,秦皇岛4 3,邢台4 3,张家口4 3,衡水5 2,承德5 2"
        + ";山西:太原3 7,大同4 4,临汾4 3,运城4 3,晋中4 3,长治4 3,吕梁5 2,阳泉5 2,晋城5 2,朔州5 2"
        + ";内蒙古:呼和浩特3 5,包头3 4,鄂尔多斯3 3,赤峰4 3,通辽4 3,呼伦贝尔4 2,巴彦淖尔5 2,乌兰察布5 2"
        + ";辽宁:沈阳2 9,大连2 8,鞍山4 3,抚顺4 3,锦州4 3,营口4 3,盘锦4 2,丹东4 2,铁岭5 2,葫芦岛5 2"
        + ";吉林:长春2 8,吉林3 4,延边4 2,通化4 2,四平4 2,松原5 2,白城5 2,白山5 2"
        + ";黑龙江:哈尔滨2 9,大庆3 4,齐齐哈尔3 4,牡丹江4 2,佳木斯4 2,绥化5 2,鸡西5 2,黑河5 2"
        + ";江苏:南京2 9,苏州2 10,无锡2 7,南通2 6,常州2 5,徐州2 6,扬州2 4,镇江3 3,盐城3 4,泰州3 3,连云港3 3,淮安4 3,宿迁4 3"
        + ";浙江:杭州2 10,宁波2 8,温州2 6,绍兴2 5,嘉兴2 5,金华2 5,台州2 5,湖州3 3,衢州3 2,舟山3 2,丽水4 2"
        + ";安徽:合肥2 8,芜湖3 4,蚌埠3 3,马鞍山3 3,阜阳4 3,安庆4 3,宿州4 3,滁州4 3,六安4 3,亳州5 2,黄山5 2"
        + ";福建:福州2 7,厦门2 6,泉州2 6,漳州3 3,莆田3 3,宁德3 2,三明4 2,龙岩4 2,南平5 2"
        + ";江西:南昌2 7,赣州3 4,上饶3 3,九江3 3,宜春4 3,吉安4 3,抚州4 2,萍乡4 2,景德镇5 2,新余5 1,鹰潭5 1"
        + ";山东:济南2 9,青岛2 9,烟台2 6,潍坊2 5,临沂3 5,淄博3 3,济宁3 3,威海3 3,德州3 3,泰安3 3,聊城4 3,菏泽4 3,滨州4 2,日照4 2,东营4 2,枣庄5 2"
        + ";河南:郑州2 10,洛阳2 6,南阳3 4,许昌3 3,新乡3 3,开封3 3,平顶山4 3,安阳4 3,焦作4 3,商丘4 3,信阳4 3,周口4 3,驻马店4 3,濮阳4 2,漯河5 2,三门峡5 2,鹤壁5 2,济源5 1"
        + ";湖北:武汉2 10,宜昌3 4,襄阳3 4,荆州4 3,黄冈4 3,孝感4 3,十堰4 2,荆门4 2,黄石4 2,咸宁5 2,随州5 2,恩施5 2,鄂州5 1"
        + ";湖南:长沙2 9,株洲3 3,湘潭3 3,衡阳3 3,岳阳3 3,常德4 3,邵阳4 3,郴州4 2,益阳4 2,永州4 2,怀化5 2,娄底5 2,张家界5 2"
        + ";广东:广州1 10,深圳1 10,佛山2 7,东莞2 7,惠州2 5,中山2 4,珠海3 3,江门3 3,汕头3 4,湛江3 3,肇庆4 3,茂名4 3,揭阳4 3,梅州4 2,清远4 2,韶关5 2,河源5 2,阳江5 2,潮州5 2,汕尾5 2,云浮5 1"
        + ";广西:南宁2 7,柳州3 4,桂林3 4,玉林4 3,梧州4 2,北海4 2,钦州4 2,百色4 2,贵港4 2,河池5 2,贺州5 2,来宾5 2,防城港5 1"
        + ";海南:海口3 5,三亚3 3,儋州4 2,琼海5 1,文昌5 1,万宁5 1"
        + ";四川:成都2 10,绵阳3 5,德阳3 3,南充3 4,宜宾3 3,泸州3 3,乐山4 2,达州4 3,内江4 2,自贡4 2,眉山4 2,遂宁4 2,广安5 2,资阳5 2,西昌5 2,广元5 2,巴中5 2,雅安5 1"
        + ";贵州:贵阳2 6,遵义3 4,毕节4 3,铜仁4 2,安顺4 2,六盘水4 2,凯里5 2,兴义5 2"
        + ";云南:昆明2 7,曲靖3 3,玉溪3 2,大理4 2,丽江4 2,楚雄4 2,红河4 2,昭通5 2,普洱5 2,保山5 1,文山5 2,临沧5 1"
        + ";西藏:拉萨3 2,日喀则5 1,林芝5 1,昌都5 1,山南5 1"
        + ";陕西:西安2 10,咸阳3 4,宝鸡3 3,榆林4 3,渭南4 2,汉中4 2,延安4 2,安康5 2,商洛5 1,铜川5 1"
        + ";甘肃:兰州3 6,天水4 2,白银4 2,武威4 2,酒泉4 2,张掖4 2,庆阳5 2,平凉5 2,定西5 2,陇南5 2,嘉峪关5 1"
        + ";青海:西宁3 3,海东5 1,格尔木5 1,玉树5 1,德令哈5 1"
        + ";宁夏:银川3 4,石嘴山4 2,吴忠5 1,固原5 1,中卫5 1"
        + ";新疆:乌鲁木齐2 6,喀什4 3,昌吉4 2,克拉玛依4 2,伊宁4 2,库尔勒4 2,阿克苏4 2,和田5 2,哈密5 1,石河子5 2"
        + ";台湾:台北2 5,新北2 5,高雄2 3,台中3 3,桃园3 2,台南3 2,新竹4 1,嘉义5 1"
        + ";香港:香港1 10;澳门:澳门1 10";
      const CITIES = {};
      CITY_RAW.split(";").forEach((row) => {
        const i = row.indexOf(":"), pn = row.slice(0, i), list = row.slice(i + 1);
        CITIES[pn] = list.split(",").map((x) => { const m = x.match(/^(.+?)([1-5])\s+(\d{1,2})$/); return { n: m[1], tier: +m[2], w: +m[3] }; });
      });
      // 省内按城市人口权重抽城市（市一级）；港澳即其本身
      function drawCity(p) {
        const list = CITIES[p.n];
        if (!list) return { n: p.n, tier: 2 };
        const i = wpick(list.map((x) => x.w));
        return { n: list[i].n, tier: list[i].tier };
      }
      // 城市档决定初始生活地：一线/新一线城区 = big，普通二三线城区 = prov，县城 = county，农村 = rural
      const locOfCity = (city, urban) => (!urban ? "rural" : city.tier <= 2 ? "big" : city.tier === 5 ? "county" : "prov");
      // 城市档房价套均基准（万元，90–110㎡ 普通住宅）：一线 / 新一线强二线 / 普通二线 / 三四线 / 县城
      const HP_BASE = [0, 680, 300, 150, 85, 42];
      // 家乡城市相对普通二线（=1）的房产价值系数：用于家里给房/婚房/拆迁等"家乡的房子"
      const CITY_MUL = { 1: 2, 2: 1.2, 3: 1, 4: 0.7, 5: 0.5 };
      const cityHouseMul = (s) => {
        const hm = (s.pf && s.pf.house) || 1;
        let m = s.urban ? CITY_MUL[s.city ? s.city.tier : 3] : 0.4;
        if (hm > 1 && s.city && s.city.tier === 1) m *= 1.25; // 京沪房价天花板
        return m;
      };
      // 房产价值：城市房价均值 × 收入水平系数（0.75 老破小 ~ 1.9 改善大房）。at 为购房地 loc
      function housePrice(s, at) {
        const R = Math.random;
        at = at || s.loc;
        const hm = (s.pf && s.pf.house) || 1;
        let base;
        if (at === "rural") base = 12 + 14 * R();
        else if (at === "county") base = HP_BASE[5] * (0.8 + 0.4 * R());
        else if (at === "big") base = hm > 1 ? HP_BASE[1] * (1.25 + 0.5 * R()) : HP_BASE[2] * (1.15 + 0.5 * R());
        else { const t = s.city ? s.city.tier : 3; base = HP_BASE[t < 2 ? 2 : t] * (0.85 + 0.4 * R()); }
        const k = Math.max(0.75, Math.min(1.9, 0.72 + (s.lvl || 0.5) * 0.55 + (s.sit === "gov" ? 0.08 : 0) + (s.sit === "boss" ? 0.15 : 0) + (s.fam >= 4 ? 0.25 : s.fam >= 2 ? 0.1 : 0)));
        return Math.round(base * k);
      }

      // ===== 家庭背景（测算）=====
      // 全国家庭人均可支配收入分位曲线（元/年）：中段 P10–P80 按国家统计局 2024 年（中位数 34,707）折算；顶部按 CHFS、胡润财富报告估算
      const DEC_P = [[0, 2500], [10, 9000], [20, 16000], [30, 22000], [40, 28300], [50, 34700], [60, 42000], [70, 51000], [80, 65000], [93, 128571], [99, 428571], [99.9, 1285714], [99.98, 3571429], [99.997, 17857143], [99.999, 35714286], [100, 2e8]];
      const HH = 2.8; // 户均人口：家庭年收入 ≈ 人均 × 2.8
      // 十级家庭（S.fam 0–9 = 第 1–10 级），按家庭月收入分；人均年收入分界 = 家庭月收入 × 12 / 2.8；sh 是全国家庭份额目标（测算）
      const FAM = [
        { n: "很困难家庭", s: "很困难", m: "月收入 2,000 以下", d: "存款约 0–1 万", sh: 0.0922 },
        { n: "困难家庭", s: "困难", m: "月收入 2,000–4,000", d: "存款 0–3 万", sh: 0.1206 },
        { n: "普通家庭", s: "普通", m: "月收入 4,000–8,000", d: "存款 3–10 万", sh: 0.2776 },
        { n: "小康家庭", s: "小康", m: "月收入 8,000–1.6 万", d: "存款 10–40 万", sh: 0.3167 },
        { n: "小资家庭", s: "小资", m: "月收入 1.6 万–4 万", d: "存款 40–100 万", sh: 0.1502 },
        { n: "高收入家庭", s: "高收入", m: "月收入 4 万–12 万", d: "存款 100–300 万", sh: 0.036 },
        { n: "小富家庭", s: "小富", m: "月收入 12 万–83 万（年入约 144 万–1,000 万）", d: "存款 200–500 万", sh: 0.0065 },
        { n: "中富家庭", s: "中富", m: "年收入 1,000 万–5,000 万", d: "", sh: 0.0002 },
        { n: "巨富家庭", s: "巨富", m: "年收入 5,000 万–1 亿", d: "", sh: 0.00002 },
        { n: "顶级富豪家庭", s: "顶级富豪", m: "年收入 1 亿以上", d: "", sh: 0.00001 },
      ];
      // 家庭档位分界（家庭月收入，元）：很困难<2,000 · 困难<4,000 · 普通<8,000 · 小康<1.6万 · 潇洒<4万 · 高收入<12万；其后按家庭年收入 1,000 万/5,000 万/1 亿切
      // 2026-10-23 校准：按真实家庭结构下调困难占比（原困难=月入<8,000 虚高到 49%，现约 21%，普通+小康≈59%）
      const LV_CUT = [2000, 4000, 8000, 16000, 40000, 120000].map((m) => (m * 12) / HH).concat([1e7, 5e7, 1e8].map((y) => y / HH));
      const levelOf = (v) => LV_CUT.filter((c) => v >= c).length;
      const B_ALL = PROV.reduce((s, p) => s + p.b, 0);

      // ===== 出生：性别 × 城乡（测算）=====
      // 出生人口性别比：2025 年 111.5（国家卫健委公报；七普 2020 为 111.3）。七普研究：江西、海南偏高，东北、新疆接近 106
      // 台湾、香港、澳门用当地出生性别比；其余省份统一抬一点，使大陆按出生人数加权仍是 111.5
      const SRB_X = { 江西: 118, 海南: 117, 辽宁: 106, 吉林: 106, 黑龙江: 106, 新疆: 106, 台湾: 107, 香港: 108, 澳门: 108 };
      const SRB_BASE = (() => {
        const ML = PROV.filter((p) => !["台湾", "香港", "澳门"].includes(p.n)), Bm = ML.reduce((s, p) => s + p.b, 0);
        const boyAt = (b0) => ML.reduce((s, p) => { const r = SRB_X[p.n] || b0; return s + (p.b * r) / (100 + r); }, 0) / Bm;
        let lo = 100, hi = 125; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; boyAt(m) < 111.5 / 211.5 ? (lo = m) : (hi = m); } return (lo + hi) / 2;
      })();
      const srb = (p) => SRB_X[p.n] || SRB_BASE;
      const boyP = (p) => srb(p) / (100 + srb(p));
      // 城镇新生儿占比 = 城镇化率 − 5 个百分点（农村生育率更高；全国约 61–62% 的新生儿在城镇，测算）；港澳 100%
      const uOf = (p) => (SAR(p) ? 1 : Math.max(0, p.u - 5) / 100);
      // 四格：城镇男孩 · 城镇女孩 · 农村男孩 · 农村女孩（港澳只有男孩、女孩）
      const birthCells = (p) => { const u = uOf(p), m = boyP(p); return [[1, 1, u * m], [1, 0, u * (1 - m)], [0, 1, (1 - u) * m], [0, 0, (1 - u) * (1 - m)]].filter((c) => c[2] > 0); };
      // 唯一一次性别抽签：和城乡一起抽
      function drawBirth(p) { const c = birthCells(p), i = wpick(c.map((x) => x[2])); return { urban: !!c[i][0], male: !!c[i][1] }; }

      // ===== 家庭收入：城镇、农村各一条梯子，再放到全国十级上（测算）=====
      // 家庭人均可支配收入在本省城/乡分布里抽：ln Q(z) = ln 中位 + z·(z<0 ? σ下 : σ上) + 两段上尾弯曲 − 下尾弯曲，z = Φ⁻¹(城乡内排名)
      // 参数拟合（work/fit10.js）：国家统计局 2024 农村中位 19,605、城镇中位 49,302（强约束），五等份均值（弱）；
      // 出生加权的混合分布落在 DEC_P 中段分位点上，并让十级份额 ≈ 9 / 12 / 28 / 32 / 15 / 3.6 / 0.65 / 0.02 / 0.002 / 0.001 %（2026-10-23 校准：困难=家庭月入 2,000–4,000，低保合计约 21%）
      // 农村到第 6 级及以上极少（约占该级 0.6%），只有乡镇企业主、养殖大户、城中村拆迁三条路
      const LADDER = [
        [Math.log(21084), 0.601, 0.4204, 2.1837, 0.7106, 0.3915, 0.6543, 3.72, 0.6475], // 农村
        [Math.log(47752), 0.3363, 0.6981, 0.5119, 0.2377, 0.7318, 1.2938, 2.8588, 0.3487], // 城镇
      ];
      const lnQ = (P, z) => P[0] + z * (z < 0 ? P[1] : P[2]) + (z > P[3] ? P[4] * (z - P[3]) ** 2 : 0) - (z < -P[5] ? P[6] * (z + P[5]) ** 2 : 0) + (z > P[7] ? P[8] * (z - P[7]) ** 2 : 0);
      const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
      const ZM = 5;
      const zAt = (P, l) => { let lo = -ZM, hi = ZM; if (l <= lnQ(P, lo)) return lo; if (l >= lnQ(P, hi)) return hi; for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; lnQ(P, m) < l ? (lo = m) : (hi = m); } return (lo + hi) / 2; };
      // 各省城镇 / 农村居民人均可支配收入（元，2024 约数）→ 相对全国城镇 54,188 / 农村 23,119 的倍数；港澳台按当地收入折算（约）
      const UR_INC = { 北京: [92000, 40000], 上海: [94000, 45000], 浙江: [80000, 43000], 江苏: [68000, 32000], 天津: [57000, 31000], 广东: [62000, 26000], 福建: [60000, 28000], 山东: [54000, 25000], 内蒙古: [52000, 23000], 辽宁: [49000, 23000], 重庆: [49000, 22000], 湖北: [47000, 23000], 安徽: [50000, 23000], 湖南: [50000, 22000], 江西: [48000, 23000], 海南: [45000, 22000], 河北: [46000, 22000], 四川: [47000, 21000], 陕西: [46000, 18000], 宁夏: [43000, 19000], 山西: [43000, 19000], 河南: [41000, 21000], 吉林: [39000, 21000], 黑龙江: [38000, 21000], 西藏: [53000, 21000], 广西: [44000, 19500], 新疆: [43000, 19500], 云南: [46000, 17500], 青海: [43000, 16500], 贵州: [44000, 15500], 甘肃: [42000, 14500] };
      const UR_FX = { 台湾: [1.55, 2.6], 香港: [1.7, 1.7], 澳门: [1.9, 1.9] };
      const incF = (p, urban) => (UR_FX[p.n] ? UR_FX[p.n][urban ? 0 : 1] : UR_INC[p.n][urban ? 0 : 1] / (urban ? 54188 : 23119));
      // P(级 | 省, 城乡)：本省城/乡分布落在十级分界之间的比例；抽签也直接用它（drawFam 先按它抽级，再在级内抽收入），所以显示的数字和抽签一致
      const CELL = new Map();
      function famCell(p, urban) {
        const key = p.n + (urban ? 1 : 0); if (CELL.has(key)) return CELL.get(key);
        const P = LADDER[urban ? 1 : 0], lf = Math.log(incF(p, urban)), zc = LV_CUT.map((c) => zAt(P, Math.log(c) - lf));
        const A = [1, ...zc.map((z) => 1 - Phi(z)), 0];
        const c = { fam: A.slice(0, 10).map((a, i) => Math.max(0, a - A[i + 1])), z: [-ZM, ...zc, ZM] };
        CELL.set(key, c); return c;
      }
      const famDist = (p, urban) => famCell(p, urban).fam;
      const FAM_NAT = PROV.reduce((acc, p) => { const w = p.b / B_ALL, u = uOf(p), a = famDist(p, true), b = famDist(p, false); return acc.map((v, i) => v + w * (u * a[i] + (1 - u) * b[i])); }, Array(10).fill(0));
      // 收入 → 全国百分位（DEC_P 的反函数）
      const pctOf = (v) => { if (v <= DEC_P[0][1]) return 0; for (let i = 1; i < DEC_P.length; i++) { const [q0, v0] = DEC_P[i - 1], [q1, v1] = DEC_P[i]; if (v <= v1) return q0 + ((q1 - q0) * Math.log(v / v0)) / Math.log(v1 / v0); } return 99.9999; };
      const invPhi = (u) => { let lo = -ZM, hi = ZM; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; Phi(m) < u ? (lo = m) : (hi = m); } return (lo + hi) / 2; };
      // 每 100,000 个：整数，千分位；不到 1 个写成“每 N 十万个约 1 个”
      const per1w = (v) => { const x = v * 1e5; if (x >= 1) return `约 <b>${Math.round(x).toLocaleString("en-US")}</b> 个`; if (x < 1e-4) return "不到 <b>1</b> 个（不到十亿分之一）"; const n = 1 / x; return `不到 <b>1</b> 个（每 ${(n >= 10 ? Math.round(n) : +n.toFixed(1)).toLocaleString("en-US")} 十万个约 1 个）`; };
      const per1wN = (v) => (v * 1e5 < 1 ? "不到 <b>1</b> 个" : `<b>${Math.round(v * 1e5).toLocaleString("en-US")}</b> 个`);
      // 级 → 第几级（1–10）
      const decOf = (t) => t + 1;
      // 父母学历 S.parEdu：0 初中及以下 · 1 高中中专 · 2 大专本科 · 3 高知；按级条件抽（七普大专+约 15.5%，新生儿父母更年轻，约四成）
      const PED = [[66, 28, 5.6, 0.4], [46, 35, 18, 1.1], [17, 32, 47, 4], [6, 20, 63, 11], [5, 18, 63, 14], [5, 20, 60, 15], [5, 20, 60, 15], [5, 20, 60, 15], [5, 20, 60, 15], [5, 20, 60, 15]];
      const PED_L = ["初中及以下", "高中、中专", "大专、本科", "高知"];
      const FAM_L = FAM.map((f) => f.n);
      const famLabel = (s, t = s.fam) => FAM_L[t];
      const famShow = (s, t = s.fam) => (s.parEdu === 3 && t <= 4 ? "高知家庭 · " + famLabel(s, t).replace("家庭", "") : famLabel(s, t));
      const famShort = (s) => (s.src && s.src !== "dual" ? (s.fam < s.fam0 ? "家道中落的" : "") + srcTag(s) : s.parEdu === 3 && s.fam <= 4 ? "高知家庭" : famLabel(s));
      const wpick = (w) => { let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) if ((r -= w[i]) <= 0) return i; return w.length - 1; };
      // 父母净资产（万）的粗估；第 6 级及以上用抽到的资产。BIZ：家里做生意的概率（再乘省份的经商氛围）
      const ASSET = [3, 22, 97, 280, 590], BIZ = [0.04, 0.092, 0.203, 0.37, 0.474, 0.6, 0.75, 0.9, 0.9, 0.9];
      // 顶层位置 S.top（沿用旧的四格含义）：第 4 级 0 · 第 5 级 1 · 第 6 级 2 · 第 7 级及以上 3；第 3 级及以下 −1
      const topOf = (t) => (t < 3 ? -1 : Math.min(3, t - 3));
      const rankTxt = (s) => `第 ${s.fam + 1} 级 · ${famLabel(s)}`;
      // 家底来源 S.src（第 3 级的上段及以上才抽）：企业主 biz · 高管金领 exec · 房二代/拆迁 fang · 体制内干部 cadre · 专业人士 pro · 职业投资 inv · 双职工 dual
      // 胡润 2025：高净值家庭 企业主 53%、金领 35%（这里拆成高管 30 + 专业人士 5）、职业投资 9%（炒股 5 + 房产 4）
      const SRC_K = ["biz", "exec", "fang", "cadre", "pro", "inv", "dual"];
      const SRC_W = [
        [22, 6, 12, 14, 10, 2, 34], // 第 3 级上段
        [28, 12, 14, 14, 12, 3, 17], // 第 4 级下段
        [40, 22, 14, 12, 8, 4, 0], // 第 4 级上段
        [45, 28, 10, 7, 6, 4, 0], // 第 5 级
        [53, 31, 3, 3, 4, 5, 0], // 第 6 级（房产、高知倾斜之后约 53 / 35 / 9）
        [53, 31, 3, 3, 4, 5, 0], // 第 7 级
        [75, 10, 5, 1, 1, 8, 0], // 第 8–10 级
      ];
      // 来源分组：第 3 级人均 5.2 万以上（约上三分之一）0 · 第 4 级人均 10 万以下 1、以上 2 · 第 5 级 3 · 第 6 级 4 · 第 7 级 5 · 第 8–10 级 6
      const srcG = (s) => { const t = s.fam0; return t < 2 ? -1 : t === 2 ? (s.famInc >= 52000 ? 0 : -1) : t === 3 ? (s.famInc >= 100000 ? 2 : 1) : Math.min(6, t - 1); };
      const SRC_N = { biz: "企业主家庭", exec: "高管家庭", fang: "房二代家庭", cadre: "体制内干部家庭", pro: "专业人士家庭", inv: "职业投资家庭", dual: "双职工家庭" };
      const SRC_SUB = {
        biz: [["个体户·五金店", "小老板·装修工程队", "小老板·两家餐馆", "个体户·批发档口"], ["家族工厂", "贸易公司", "连锁门店"], ["家族企业", "几家工厂和一栋写字楼"], ["上市公司", "集团公司"], ["家族集团·私人飞机、家族办公室", "跨国家族集团·家族办公室"]],
        exec: [["国企中层", "大厂中层"], ["外企高管", "大厂高管", "国企高管"], ["跨国公司高管", "大厂合伙人"], ["跨国公司大中华区总裁", "央企高管"], ["科技巨头创始团队·家族办公室"]],
        fang: [["三套房收租"], ["五套房收租", "城中村自建楼"], ["一栋楼收租", "整条街的铺面"], ["一栋商业楼"], ["几座商业综合体·家族办公室"]],
        cadre: [["处级干部", "国企中层"], ["处级干部", "国企中层"], ["厅级干部", "国企领导"], ["厅级干部"], ["厅级干部"]],
        pro: [["医生", "律师", "大学教授"], ["主任医师", "律所合伙人", "教授"], ["名医", "律所高级合伙人", "知名教授"], ["顶级律所创始合伙人"], ["顶级律所创始合伙人"]],
        inv: [["炒股炒房"], ["炒股炒房"], ["职业投资人"], ["私募基金"], ["百亿私募·家族办公室"]],
        dual: [["父母都在单位上班"], ["父母都在单位上班"], [""], [""], [""]],
      };
      const SRC_FLV = {
        biz: ["爸妈起早贪黑守着生意，饭桌上聊的都是进货和回款。", "家里的厂子养着几百号人，过年要给员工发红包。", "爸爸的名字常出现在本地新闻里，家里的事和公司的事分不太开。"],
        exec: ["爸妈常年出差，家里墙上挂着各国城市的冰箱贴。", "爸爸一年飞一百多趟，你的英语启蒙老师是外教。"],
        fang: ["爸妈不上班，每月初挨家收租，微信转账提示音响一整天。", "老家那片早年划进了城区，家里的几栋楼成了全家的饭碗。"],
        cadre: ["家里电话不断，逢年过节总有人上门拜访。", "爸爸在单位干了半辈子，最信的两个字是“稳定”。"],
        pro: ["家里书比家具多，饭桌上聊的是病例、案子和论文。", "爸妈一个在医院一个在大学，周末也在加班看材料。"],
        inv: ["爸爸每天盯着 K 线，家里的钱跟着大盘起起落落。", "家里的钱一半在股市一半在房子里，有一年赚翻，有一年亏惨。"],
        dual: ["爸妈都在单位上班，日子安稳，不大富也不发愁。"],
      };
      const SRC_TAG = { biz: "富二代", exec: "高管家庭", fang: "房二代", cadre: "干部家庭", pro: "专业人士家庭", inv: "投资客家庭", dual: "双职工家庭" };
      // 来源对家底的倍数（企业主最厚但最不稳）
      const SRC_POT = { biz: 1.8, exec: 1, fang: 1, cadre: 0.8, pro: 0.9, inv: 1.1, dual: 0.85 };
      const srcTag = (s) => (s.src === "biz" && s.srcG <= 1 ? "老板家孩子" : s.src === "fang" && /城中村/.test(s.srcSub) ? "拆迁户" : s.src === "pro" && s.parEdu === 3 ? "高知家庭" : SRC_TAG[s.src]);
      const srcTxt = (s) => (s.src ? SRC_N[s.src] + (s.srcSub ? `（${s.srcSub}）` : "") : "");
      function drawSrc(s) {
        const R = Math.random, g = (s.srcG = srcG(s));
        s.src = ""; s.srcSub = "";
        if (g < 0) return;
        const hot = { 北京: 1, 上海: 1, 广东: 1, 浙江: 1 }[s.p.n];
        const w = SRC_W[g].map((v, i) => v * (SRC_K[i] === "fang" ? (s.urban ? (hot ? 2.5 : 1) : s.chai ? 1 : 0.15) : SRC_K[i] === "pro" && s.parEdu === 3 ? 3 : 1));
        s.src = SRC_K[wpick(w)];
        s.srcSub = rnd(SRC_SUB[s.src][s.fam0 >= 8 ? 4 : Math.min(3, g === 0 ? 0 : g === 1 ? (s.src === "biz" ? 0 : 1) : g <= 3 ? 1 : g <= 5 ? 2 : 3)]) || "";
        // 农村的第 6 级及以上只有三条路：乡镇企业主、养殖大户、城中村拆迁
        if (!s.urban && g >= 4) { s.src = R() < 0.7 ? "biz" : "fang"; s.srcSub = s.src === "biz" ? (R() < 0.6 ? "乡镇企业主" : "养殖大户") : "城中村拆迁"; }
        s.srcFlv = rnd(SRC_FLV[s.src]);
        if (s.src === "fang" && !s.urban && g < 4) s.srcSub = "城中村自建楼";
        // 学历与职业自洽：靠学历吃饭的岗位必须高学历（高管/干部/专业人士），学历不高的高收入只来自做生意（biz）、拆迁（fang）或投资（inv）
        if ((s.src === "exec" || s.src === "cadre") && s.parEdu < 2) s.parEdu = 2;
        if (s.src === "pro" && s.parEdu < 2) s.parEdu = 2;
        if (s.src === "exec" && s.parEdu === 2 && R() < 0.55) s.parEdu = 3; // 高管多为高知
        s.biz = s.src === "biz";
        s.rent = s.src === "fang" ? RENT[g] * (0.7 + 0.6 * R()) : 0;
      }
      // 很困难家庭（第 1 级）现实下限：人均年可支配 5,000 元（家庭月约 1,167 元）。
      // 民政部 2024 公报：农村低保平均标准 593.9 元/人·月（约 7,100 元/人·年），下限取 5,000 ≈ 低保标准较低省份的兜底线；
      // 拟合分布的下尾二次弯曲会把 z<−3 压到人均几十元，第 1 级抽签必须截断到现实下限
      // 2026-10-23：第 1 级上界 = LV_CUT[0] = 8,571 元/人·年（家庭月 2,000），低保家庭占比 9.2%
      const L1_MIN = 5000;
      function drawFam(s) {
        // 先按 P(级 | 省, 城乡) 抽级（和出生卡上显示的同一个函数），再在这一级的收入区间里抽家庭人均收入（城乡内排名 s.grpPct）
        const R = Math.random, pf = FLV[s.p.n] || {}, c = famCell(s.p, s.urban);
        const P = LADDER[s.urban ? 1 : 0], lf = Math.log(incF(s.p, s.urban));
        const t = wpick(c.fam);
        let z, inc;
        if (t === 0) {
          // 第 1 级内部收入 [5,000, 8,571) 元/人·年（家庭月入 [1,167, 2,000)）对数均匀（低保兜底 → 低保线附近的现实分布，非对数正态尾部）
          const lLo = Math.log(L1_MIN), lHi = Math.log(LV_CUT[0]);
          inc = Math.exp(lLo + (lHi - lLo) * R());
          z = zAt(P, Math.log(inc) - lf);
        } else {
          const u0 = Phi(c.z[t]), u1 = Phi(c.z[t + 1]);
          z = invPhi(u0 + (u1 - u0) * R());
          inc = Math.min(t < 9 ? LV_CUT[t] - 1 : Infinity, Math.max(LV_CUT[t - 1], Math.exp(lnQ(P, z)) * incF(s.p, s.urban)));
        }
        s.grpPct = Phi(z) * 100; s.famPct = pctOf(inc);
        s.fam = s.fam0 = t; s.dec = decOf(t); s.top = topOf(t);
        s.parEdu = wpick(PED[t]);
        s.famInc = Math.max(t ? Math.ceil(LV_CUT[t - 1] / 100) * 100 : L1_MIN, Math.min(t < 9 ? Math.floor((LV_CUT[t] - 1) / 100) * 100 : Infinity, Math.round(inc / 100) * 100)); // 人均，取整后仍在本级内
        // 家庭资产（万）：第 6 级 600 万–1000 万 · 第 7 级 1000 万–1 亿 · 第 8 级 1–5 亿 · 第 9 级 5–20 亿 · 第 10 级 20 亿以上
        s.famAsset = [600 + 400 * R(), 1000 * Math.pow(10, R() * R()), 10000 * Math.pow(5, R() * R()), 50000 * Math.pow(4, R()), 200000 * Math.pow(10, R() * R())][t - 5] || 0;
        s.famPot = t >= 5 ? s.famAsset : ASSET[t] * (0.6 + 0.8 * R());
        s.biz = R() < BIZ[t] * (pf.biz || 1);
        drawSrc(s);
        if (s.src && t <= 4) s.famPot *= SRC_POT[s.src];
        s.sibs = s.urban || t >= 5 ? (R() < 0.3 ? 1 : 0) : R() < 0.55 ? (R() < 0.3 ? 2 : 1) : 0;
        // 起步职级：家里的眼界和人脉让第一份工作的起点略高（仍以随机为主）
        if (s.lvl != null) s.lvl = Math.min(1, 0.75 * s.lvl + [0, 0.075, 0.19, 0.305, 0.345, 0.38, 0.38, 0.38, 0.38, 0.38][t] + (s.src === "exec" ? 0.05 : 0));
      }
      // 家庭收入：人均 × 2.8；月收入 = 年 / 12
      const wan = (v) => (v >= 1e4 ? `${v >= 1e5 ? Math.round(v / 1e4).toLocaleString("en-US") : +(v / 1e4).toFixed(1)} 万` : v >= 100 ? `${(Math.round(v / 100) * 100).toLocaleString("en-US")} 元` : `不足 100 元`);
      const hhTxt = (s) => "约 " + wan(s.famInc * HH);
      const hhMon = (s) => "约 " + wan((s.famInc * HH) / 12);
      const decTxt = (s) => `家庭月收入${hhMon(s)} · ${rankTxt(s)}`;

      // ===== 地方特色：每省一个标签 + 几个概率倾斜，乘在家庭档位之上（±10–30%）=====
      // gov 家里盼你考公 · govP 进面 · biz 经商 · boss 创业成功 · out 外出务工 · lb 留守 · gk 高考 · uni 上大学 · iq 学习 · cl 彩礼 · joy 安逸 · cost 生活成本 · house 房价 · wed 婚育节奏
      const NE = { tag: "体制内情结 · 人口外流", gov: 1.25, out: 1.2, cl: 0.6, ne: 1 }, WEST = { tag: "高考边疆加分 · 西部计划", gk: 0.03, cost: 0.85, west: 1 };
      const FLV = {
        山东: { tag: "考公大省 · 孔孟之乡", gov: 1.3, govP: 1.1, iq: 1.03, cl: 1.8 },
        浙江: { tag: "经商氛围浓 · 彩礼高", biz: 1.3, boss: 0.05, cl: 2.4 },
        江苏: { tag: "教育强省 · 民营制造", gk: -0.03, iq: 1.05, biz: 1.1 },
        广东: { tag: "做生意 · 务实 · 打工目的地", biz: 1.25, boss: 0.04, dest: 1 },
        福建: { tag: "侨乡 · 民营大省 · 彩礼高", biz: 1.25, boss: 0.04, cl: 2.4 },
        河南: { tag: "劳务输出 · 高考竞争激烈", out: 1.3, lb: 1.25, gk: -0.04, cl: 2 },
        安徽: { tag: "劳务输出大省", out: 1.3, lb: 1.2, cl: 2 },
        江西: { tag: "劳务输出 · 彩礼全国最高", out: 1.25, lb: 1.2, cl: 3 },
        四川: { tag: "安逸 · 外出打工", out: 1.3, lb: 1.2, joy: 3 },
        重庆: { tag: "火锅麻将 · 安逸", out: 1.15, lb: 1.1, joy: 3 },
        湖南: { tag: "劳务输出大省", out: 1.2, lb: 1.15 },
        贵州: { tag: "劳务输出大省", out: 1.25, lb: 1.25, cl: 2 },
        广西: { tag: "劳务输出大省", out: 1.2, lb: 1.15 },
        辽宁: NE, 吉林: NE, 黑龙江: NE,
        北京: { tag: "高考友好 · 房价天花板", gk: 0.04, house: 3, wed: 0.8, dest: 1 },
        上海: { tag: "高考友好 · 房价天花板 · 彩礼低", gk: 0.04, house: 3, wed: 0.8, cl: 0.5, dest: 1 },
        天津: { tag: "安逸 · 相声之乡", joy: 2 },
        河北: { tag: "环京通勤" },
        山西: { tag: "煤炭大省", coal: 1, cl: 2 },
        内蒙古: { tag: "能源大省", coal: 1 },
        陕西: { tag: "高校多 · 能源大省", uni: 0.02, coal: 1 },
        湖北: { tag: "高校云集", uni: 0.03 },
        海南: { tag: "慢生活", joy: 2 },
        云南: { tag: "旅游大省", joy: 1 },
        西藏: WEST, 新疆: WEST, 青海: WEST, 宁夏: { ...WEST, cl: 2 }, 甘肃: { ...WEST, cl: 2 },
      };
      const pf = (k, d = 1) => (S && S.pf && S.pf[k] != null ? S.pf[k] : d);
      const assetTxt = (v) => (v >= 10000 ? `约 ${+(v / 10000).toFixed(1)} 亿` : v >= 1000 ? `约 ${+(v / 1000).toFixed(1)} 千万` : `约 ${Math.round(v / 10) * 10} 万`);
      // 财富总额（万元）：现金存款（可为负）+ 自购房净资产（市值−未还房贷）+ 赠予房产净资产 + 继承不动产净资产 + 继承现金 + 信托现值（年分红×20 资本化）
      const worthOf = (s) => {
        const hs = s.house, hv = hs ? hs.P - hs.P * 0.7 * hs.left / 30 : 0;
        const fp = (s.famProp || 0) - (s.famPropDebt || 0), ip = (s.inhProp || 0) - (s.inhDebt || 0);
        return (s.money || 0) + hv + fp + ip + (s.famCap || 0) + (s.trust ? s.trust * 20 : 0);
      };
      const worthTxt = (v) => (v >= 10000 ? `约 ${+(v / 10000).toFixed(1)} 亿` : v >= 1000 ? `约 ${+(v / 1000).toFixed(1)} 千万` : v < 0 ? `−${Math.abs(Math.round(v))} 万` : `约 ${Math.round(v)} 万`);
      // 财富构成（万元）：现金（存款+继承现金）/ 不动产（自购房净值 / 赠予房净值 / 继承房净值，均可为负）/ 信托现值（年分红×20 资本化）
      const worthParts = (s) => {
        const hs = s.house, hv = hs ? hs.P - hs.P * 0.7 * hs.left / 30 : 0;
        const fp = (s.famProp || 0) - (s.famPropDebt || 0), ip = (s.inhProp || 0) - (s.inhDebt || 0);
        return { cash: (s.money || 0) + (s.famCap || 0), house: hv, gift: fp, inherit: ip, trust: s.trust ? s.trust * 20 : 0 };
      };
      const wf = (v) => (v < 0 ? "−" : "") + Math.abs(Math.round(v * 10) / 10).toFixed(1) + " 万";
      const $ = (id) => document.getElementById(id);
      const rnd = (a) => a[Math.floor(Math.random() * a.length)];
      const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));
      const SUR = "王李张刘陈杨黄赵吴周徐孙马朱胡郭何高林罗郑梁谢宋唐许韩冯邓曹彭曾萧田董袁潘蒋蔡余杜叶程魏苏吕丁任沈姚卢姜崔钟谭陆汪范金石廖贾夏韦付方白邹孟熊秦邱江尹薛闫段雷侯龙史陶黎贺顾毛郝龚邵万钱严覃武戴莫孔向汤洪米方元段聂佟甄宫金刁邵尹汤纪祝浦华管柴瞿鲍茅侯柏路卫曲席季屈樊古苑凌漆齐池颜燕贝冷郁岑盛班阮宓";
      const MALE = "伟强磊军洋勇杰涛明超辉刚健鹏浩宇俊峰斌博文轩晨阳睿泽天亦凡志宏凯成龙海波世凯霖子涵思远浩然铭轩瑞谦哲安宇承毅泽宇景辉毅铭宏宇";
      const FEM = "芳娜敏静丽艳娟霞秀玲婷雪慧琳晶欣怡萱悦佳雨梓涵彤瑶琪梦琪语嫣雅静诗涵美琳雪琪嘉怡思颖梦婷芷若婉婷晓彤晨曦晓琳若曦语晨欣妍梓萱涵宇靖怡静怡";

      // 节奏：1× = 每年 1.6 秒
      const YEAR_MS = 1600, SKIP_MS = 45;
      let S, timer = null, mult = 1, paused = false, blocked = false, skipping = false, resume = null;
      const REDUCED = false; // 动效始终开启（产品要求，不随系统 reduce-motion 关闭）

      // 每行的类型（warm/bad/big/choice）和心境标签
      const TAG = {
        "学会了走路。": { t: "warm" }, "第一次叫了“妈妈”。": { t: "warm" }, "在院子里追着鸡跑。": { t: "warm" }, "发了一场高烧，家人一夜没睡。": { t: "bad" },
        "期末考试拿了奖状。": { t: "warm" }, "被老师叫了家长。": { t: "bad" }, "暑假去了外婆家。": { t: "warm" }, "交到了最好的朋友。": { t: "warm" },
        "第一次喜欢上一个人。": { t: "warm", m: "love" }, "和父母大吵一架。": { t: "bad" },
        "加班到深夜。": { t: "bad" }, "攒钱买了辆车。": { t: "warm" }, "和朋友去旅行。": { t: "warm" }, "体检查出小毛病。": { t: "bad" }, "升职加薪了。": { t: "warm" }, "房贷压得喘不过气。": { t: "bad", m: "debt" },
        "父母身体变差，常跑医院。": { t: "bad", m: "ill" }, "和老同学聚会。": { t: "warm" },
        "退休了，每天去公园。": { t: "warm" }, "带孙辈。": { t: "warm" }, "跳广场舞。": { t: "warm" }, "老朋友一个个离开。": { t: "bad", m: "death" }, "腿脚不如从前了。": { t: "bad" }, "学会了用手机视频通话。": { t: "warm" },
      };
      const REFLECT = { 15: "你现在最想离开这里，还是留下来？", 30: "如果重来，你会换一座城市吗？", 50: "这些年，你最对不起谁？", 70: "你想被怎样记住？" };

      // 心境：--bg / --paper / --ink / --accent 约 2 秒缓动
      const MOODS = {
        温馨: { bg: "#f6ecd9", paper: "#fcf5e8", ink: "#4a3626", accent: "#e0915a", vig: 0 },
        浪漫: { bg: "#f6e4e1", paper: "#fdf2f0", ink: "#4b2c33", accent: "#c8677b", vig: 0 },
        平淡: { bg: "#ebe4d4", paper: "#f6f1e6", ink: "#3b3a2f", accent: "#86a073", vig: 0 },
        沮丧: { bg: "#d8dde2", paper: "#e7eaed", ink: "#2e3946", accent: "#6d8197", vig: 0.18 },
        悲伤: { bg: "#cdd4da", paper: "#dfe4e8", ink: "#29323b", accent: "#7f8c99", vig: 0.65 },
      };
      const KEYS = ["bg", "paper", "ink", "accent"];
      const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      let moodNow = null, moodCur = null, moodRaf = 0;
      function paint(c) {
        const r = document.documentElement.style;
        KEYS.forEach((k) => r.setProperty("--" + k, `rgb(${c[k].map(Math.round).join(" ")})`));
        r.setProperty("--vig", c.vig.toFixed(3));
      }
      function setMood(mood, age, dur = 2000) {
        const root = document.documentElement;
        const end = S ? Math.max(70, S.le) : 80;
        const sat = age >= 60 ? 1 - 0.6 * Math.min(1, (age - 60) / Math.max(10, end - 60)) : 1;
        root.style.setProperty("--sat", sat.toFixed(3));
        root.dataset.mood = mood; $("l-mood").textContent = mood;
        if (mood === moodNow) return;
        moodNow = mood;
        const m = MOODS[mood], to = { vig: m.vig }; KEYS.forEach((k) => (to[k] = hex(m[k])));
        if (!moodCur || REDUCED || dur === 0) { moodCur = to; cancelAnimationFrame(moodRaf); return paint(to); }
        const from = JSON.parse(JSON.stringify(moodCur)), t0 = performance.now();
        cancelAnimationFrame(moodRaf);
        (function step(now) {
          const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), c = { vig: from.vig + (to.vig - from.vig) * e };
          KEYS.forEach((k) => (c[k] = from[k].map((v, i) => v + (to[k][i] - v) * e)));
          moodCur = c; paint(c);
          if (p < 1) moodRaf = requestAnimationFrame(step);
        })(t0);
      }
      function moodOf() {
        const a = S.age, j = S.joy, t = S.tags;
        if (t.has("death") || t.has("ill") || S.hp < 30) return "悲伤";
        // 亲人离世的第二年仍然低落，除非这一年陪着家人朋友
        // 丧亲之痛 G：>10 悲伤，5–10 至少沮丧
        if ((S.G || 0) > 10) return "悲伤";
        if (j < 35 || t.has("layoff") || t.has("debt") || t.has("divorce") || t.has("sad") || (S.G || 0) > 5) return "沮丧";
        if (a >= 18 && a <= 35 && (t.has("love") || t.has("marriage") || j > 75)) return "浪漫";
        if (a <= 15 || j > 65) return "温馨";
        return "平淡";
      }
      function evalMood() {
        if (S.hp < 30) S.tags.add("ill");
        setMood(moodOf(), S.age);
      }

      function show(id) {
        document.querySelectorAll(".x-screen").forEach((s) => (s.hidden = s.id !== id));
        document.documentElement.classList.toggle("is-life", id === "s-life");
        document.documentElement.classList.toggle("is-draw", id === "s-draw");
        if (id !== "s-life") hist(false);
        window.scrollTo(0, 0);
      }
      function toast(msg) {
        const t = $("toast"); t.textContent = msg; t.hidden = false;
        clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 2400);
      }
      // 只按 2024 年各省出生人数加权
      function weighted(list = PROV) {
        let r = Math.random() * list.reduce((s, p) => s + p.b, 0);
        for (const p of list) { if ((r -= p.b) <= 0) return p; }
        return list[list.length - 1];
      }
      const share = (p) => p.b / CN.births;
      const SLO = Math.sqrt(Math.min(...PROV.map(share))), SHI = Math.sqrt(Math.max(...PROV.map(share)));

      // 地图：国家标准地图数据（含台湾、香港、澳门与南海断续线 JD），完整绘制，不裁切
      const MAP = (() => { try { return JSON.parse($("cnmap").textContent); } catch (e) { return { p: [] }; } })();
      // 面积太小的地方，标签挪开一点，用细线连回去：[横向 × 标签宽, 纵向 × 标签高]
      const OFF = { 北京: [-0.85, -1.05], 天津: [1.2, -0.25], 上海: [1.25, 0.2], 香港: [0.8, 1.05], 澳门: [-0.9, 1.1] };
      const C_LO = [252, 236, 214], C_HI = [196, 98, 42]; // 浅杏 → 深杏
      const tint = (t) => `rgb(${C_LO.map((v, i) => Math.round(v + (C_HI[i] - v) * t)).join(" ")})`;
      const LAB = [], PATH = [], LABI = [], TWIN = [];
      const MW = MAP.w || 1000, MH = MAP.h || 689;
      const INS = MAP.inset || null; // 南海诸岛附图：右下角方框
      const INS_K = 0.75; // 附图缩放，锚定右下角
      const LAB_K = 0.72; // 省名与百分比字号系数
      const labPct = (v) => (v * 100 < 0.1 ? (v * 100).toFixed(2) : (v * 100).toFixed(1)) + "%"; // 澳门约 0.04%
      function buildMap() {
        const svg = $("map"); if (svg.dataset.ok) return; svg.dataset.ok = "1";
        let gp = "", jd = "", ins = "";
        if (INS) {
          let ip = "", ij = "";
          (INS.p || []).forEach((f) => {
            if (f.n === "JD") { ij += `<path class="x-jd" d="${f.d}"/>`; return; }
            const i = PROV.findIndex((p) => p.n === f.n);
            if (i < 0) { ip += `<path class="x-p x-p--x" d="${f.d}"/>`; return; }
            const t = (Math.sqrt(share(PROV[i])) - SLO) / (SHI - SLO);
            ip += `<path class="x-p" data-j="${i}" d="${f.d}" style="fill:${tint(t)}"/>`;
          });
          const { x, y, w, h } = INS;
          // 整组绕右下角缩到 INS_K；图名放在方框上沿外侧，避开框内的断续线
          const X1 = x + w, Y1 = y + h;
          ins = `<g id="m-ins" transform="translate(${X1} ${Y1}) scale(${INS_K}) translate(${-X1} ${-Y1})">`
            + `<clipPath id="m-clip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`
            + `<rect class="x-inset" x="${x}" y="${y}" width="${w}" height="${h}"/>`
            + `<g clip-path="url(#m-clip)">${ip}${ij}</g>`
            + `<text class="x-inset__t" id="m-ins-t" x="${X1}" y="${y - 6}" font-size="14">${INS.title || "南海诸岛"}</text></g>`;
        }
        MAP.p.forEach((f) => {
          if (f.n === "JD") { jd += `<path class="x-jd" d="${f.d}"/>`; return; }
          const i = PROV.findIndex((p) => p.n === f.n);
          if (i < 0) { gp += `<path class="x-p x-p--x" d="${f.d}"/>`; LAB.push({ n: f.n, ax: f.x, ay: f.y, grey: true }); return; }
          const v = share(PROV[i]), t = (Math.sqrt(v) - SLO) / (SHI - SLO);
          gp += `<path class="x-p" data-i="${i}" d="${f.d}" style="fill:${tint(t)}"/>`;
          LAB.push({ n: f.n, i, v, t, ax: f.x, ay: f.y });
        });
        const labs = LAB.map((l) => `<g class="x-lab${l.grey ? " x-lab--x" : ""}"><text class="x-lab__n">${l.n}</text>${l.grey ? "" : `<text class="x-lab__p">${labPct(l.v)}</text>`}</g>`).join("");
        // 层次：海色底 → 省份 → 高亮描边 → 南海诸岛附图 → 引线 → 标签 → 断续国界线（始终在最上，保证可见）
        svg.innerHTML = `<rect class="x-sea" x="0" y="0" width="${MW}" height="${MH}"/><g>${gp}</g><path class="x-hl" id="m-hl"/><path class="x-hl x-hl--pulse" id="m-pulse"/>${ins}<g class="x-lead" id="m-lead"></g><g id="m-lab">${labs}</g>${jd}`;
        const els = [...$("m-lab").children];
        LAB.forEach((l, k) => { l.el = els[k]; if (!l.grey) LABI[l.i] = l.el; });
        svg.querySelectorAll(".x-p[data-i]").forEach((el) => (PATH[+el.dataset.i] = el));
        svg.querySelectorAll(".x-p[data-j]").forEach((el) => (TWIN[+el.dataset.j] = el));
        const lo = Math.min(...PROV.map(share)), hi = Math.max(...PROV.map(share));
        $("m-key").innerHTML = `<span>新生儿占比</span><span>${labPct(lo)}</span><i></i><span>${labPct(hi)}</span>`;
        const top = [...PROV].sort((a, b) => b.b - a.b)[0];
        svg.setAttribute("aria-label", `中国地图：${PROV.length} 个省级行政区按 2024 年出生人口占比着色，${top.n}最高，约 ${(share(top) * 100).toFixed(1)}%`);
        if (window.ResizeObserver) new ResizeObserver(() => layout()).observe($("mapbox") || svg);
      }
      // 标签：字号按概率开平方，屏幕上 11–26px，换算成 viewBox 单位；互相推开，挪远了就画引线
      function layout() {
        const svg = $("map"), r = svg.getBoundingClientRect();
        if (!r.width || !r.height || !LAB.length) return;
        const u = 1 / Math.min(r.width / MW, r.height / MH), pad = 2 * u;
        // 附图图名：屏幕上 10px，写在缩放组里要除回 INS_K
        const capF = 10 * u, it_ = $("m-ins-t");
        if (it_) { it_.setAttribute("font-size", (capF / INS_K).toFixed(1)); it_.setAttribute("y", (INS.y - 3 * u / INS_K).toFixed(1)); it_.style.strokeWidth = 2.5 * u / INS_K; }
        // 缩放后附图的左上角（图名高度也算进去），标签不进这块
        const IX = INS ? INS.x + INS.w * (1 - INS_K) : 0, IY = INS ? INS.y + INS.h * (1 - INS_K) - capF * 1.3 : 0;
        const span = 1000 / u < 520 ? 9 : 15; // 手机上最大约 14px，宽屏 19px，免得东部挤成一团
        const B = LAB.map((l) => {
          const f = (l.grey ? 11 : 11 + span * l.t) * LAB_K * u, pf = Math.max(11 * LAB_K * u, f * 0.6);
          const pc = l.grey ? "" : labPct(l.v);
          const h = l.grey ? f * 1.15 : f * 0.98 + pf * 1.02, w = Math.max(l.n.length * f, pc.length * 0.6 * pf) + 2 * u;
          const [n, p] = l.el.children;
          n.setAttribute("font-size", f.toFixed(1)); n.setAttribute("y", (-h / 2 + f * 0.92).toFixed(1)); n.style.strokeWidth = 2.4 * u;
          if (p) { p.setAttribute("font-size", pf.toFixed(1)); p.setAttribute("y", (h / 2 - pf * 0.22).toFixed(1)); p.style.strokeWidth = 2.4 * u; }
          const o = OFF[l.n], tx = l.ax + (o ? o[0] * w : 0), ty = l.ay + (o ? o[1] * h : 0);
          return { l, w, h, tx, ty, x: tx, y: ty, off: !!o };
        });
        const fit = (b) => {
          b.x = Math.max(b.w / 2, Math.min(MW - b.w / 2, b.x)); b.y = Math.max(b.h / 2, Math.min(MH - b.h / 2, b.y));
          if (!INS) return; // 标签不进南海诸岛附图：从左边或上边推出去
          const ox = b.x + b.w / 2 + pad - IX, oy = b.y + b.h / 2 + pad - IY;
          if (ox > 0 && oy > 0) { if (ox < oy) b.x -= ox; else b.y -= oy; }
        };
        for (let it = 0; it < 280; it++) {
          for (let a = 0; a < B.length; a++) for (let c = a + 1; c < B.length; c++) {
            const A = B[a], C = B[c];
            const ox = (A.w + C.w) / 2 + pad - Math.abs(A.x - C.x), oy = (A.h + C.h) / 2 + pad - Math.abs(A.y - C.y);
            if (ox <= 0 || oy <= 0) continue;
            const wa = C.w * C.h / (A.w * A.h + C.w * C.h); // 大标签挪得少
            if (ox < oy) { const s = A.x < C.x ? -ox : ox; A.x += s * wa; C.x -= s * (1 - wa); }
            else { const s = A.y < C.y ? -oy : oy; A.y += s * wa; C.y -= s * (1 - wa); }
          }
          const k = it < 220 ? 0.05 : 0;
          B.forEach((b) => { b.x += (b.tx - b.x) * k; b.y += (b.ty - b.y) * k; fit(b); });
        }
        svg.classList.add("is-lay");
        let lead = "";
        B.forEach((b) => {
          b.l.el.style.setProperty("--x", b.x.toFixed(1) + "px"); b.l.el.style.setProperty("--y", b.y.toFixed(1) + "px");
          const px = Math.max(b.x - b.w / 2, Math.min(b.x + b.w / 2, b.l.ax)), py = Math.max(b.y - b.h / 2, Math.min(b.y + b.h / 2, b.l.ay));
          const far = Math.hypot(b.x - b.l.ax, b.y - b.l.ay) > b.h * 0.6;
          if ((b.off || far) && (px !== b.l.ax || py !== b.l.ay))
            lead += `<line x1="${b.l.ax}" y1="${b.l.ay}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}"/><circle cx="${b.l.ax}" cy="${b.l.ay}" r="${(1.6 * u).toFixed(1)}"/>`;
        });
        $("m-lead").innerHTML = lead;
        svg.getBoundingClientRect();
        requestAnimationFrame(() => svg.classList.remove("is-lay"));
      }
      // 地图高亮：省份填色、标签放大、描边；落点时描边脉冲
      function mapFx(el, state) {
        const lab = LABI[+el.dataset.i];
        lab.classList.toggle("is-on", state === "on"); lab.classList.toggle("is-hit", state === "hit");
        el.classList.toggle("is-hit", state === "hit");
        const tw = TWIN[+el.dataset.i]; // 南海诸岛附图里的同一省份跟着亮
        if (tw) { tw.classList.toggle("is-on", state === "on"); tw.classList.toggle("is-hit", state === "hit"); }
        const hl = $("m-hl"), pu = $("m-pulse");
        if (!state) return hl.removeAttribute("d");
        hl.setAttribute("d", el.getAttribute("d"));
        if (state === "hit") {
          lab.parentNode.appendChild(lab);
          pu.setAttribute("d", el.getAttribute("d")); pu.classList.remove("is-go"); pu.getBoundingClientRect(); pu.classList.add("is-go");
        }
      }
      function resetMap() {
        PATH.forEach((el) => el && el.classList.remove("is-on", "is-hit"));
        TWIN.forEach((el) => el && el.classList.remove("is-on", "is-hit"));
        LABI.forEach((el) => el && el.classList.remove("is-on", "is-hit"));
        if ($("m-hl")) { $("m-hl").removeAttribute("d"); $("m-pulse").removeAttribute("d"); $("m-pulse").classList.remove("is-go"); }
      }
      // 高亮按概率跳，越跳越慢，最后落到抽中的那一个；curve(x) 给出进度 x∈[0,1] 时每一跳的毫秒数
      const EASE_MAP = (x) => 45 + 650 * Math.pow(x, 2.2); // 共约 6 秒：先快，渐慢，最后 1.5 秒只跳三下
      function hop(els, pickNext, target, total, done, fx = () => {}, hold = 650, curve = (x) => 45 + 380 * x * x) {
        let cur = null, t = 0;
        const step = (last) => {
          if (cur) { cur.classList.remove("is-on"); fx(cur, null); }
          cur = last ? target : pickNext(cur);
          cur.classList.add(last ? "is-hit" : "is-on"); fx(cur, last ? "hit" : "on");
          if (last) return (drawT = setTimeout(done, hold));
          const d = curve(Math.min(1, t / total));
          t += d; drawT = setTimeout(() => step(t >= total), d);
        };
        if (REDUCED) { target.classList.add("is-hit"); fx(target, "hit"); return (drawT = setTimeout(done, 700)); }
        step(false);
      }
      let drawT = 0;
      // Gompertz: h(x) = a·e^(b·x)，二分求 a 使期望寿命 ≈ 目标
      const GB = 0.085;
      function lifeExp(a) { let s = 1, e = 0; for (let x = 0; x < 130; x++) { const q = Math.min(1, a * Math.exp(GB * x)); e += s * (1 - q / 2); s *= 1 - q; } return e; }
      function solveA(le) { let lo = 1e-7, hi = 1e-2; for (let i = 0; i < 50; i++) { const m = Math.sqrt(lo * hi); lifeExp(m) > le ? (lo = m) : (hi = m); } return Math.sqrt(lo * hi); }
      // 活到 age 岁的比例（同一 Gompertz 模型，按省预期寿命）
      function survive(a, age) { let s = 1; for (let x = 0; x < age; x++) s *= 1 - Math.min(1, a * Math.exp(GB * x)); return s; }
      const MILE = [5, 18, 30, 50, 65, 70, 80, 90];
      function milestone(age) {
        if (!MILE.includes(age)) return;
        const pa = S.pA || (S.pA = solveA(S.p.le)), v = survive(pa, age) * 100;
        const t = v >= 99.5 ? "超过 99%" : v < 1 ? "不到 1%" : Math.round(v) + "%";
        log(`和你同年出生在${S.p.n}的人，约 ${t} 还活着。`, "plain");
      }
      function odds(p, urban, male) {
        const X = share(p), c = birthCells(p).find((q) => !!q[0] === urban && !!q[1] === male), W = X * (c ? c[2] : 0), M = 14;
        const bar = (lbl, v, me) => `<div class="x-cmp__row${me ? " is-me" : ""}"><span>${lbl}</span><i><b style="width:${(v / M) * 100}%"></b></i><span>${v.toFixed(2)}‰</span></div>`;
        const who = (SAR(p) ? "" : urban ? "城镇" : "农村") + (male ? "男孩" : "女孩");
        const ur = (SAR(p) ? `${p.n}全部是城镇人口；出生性别比约 ${srb(p)}。`
          : `城镇化率 ${p.u}%；农村生得多些，城镇新生儿约占 ${Math.round(uOf(p) * 100)}%。出生性别比约 ${Math.round(srb(p) * 10) / 10}。`)
          + `生在${p.n}的${who}：每 100,000 个中国新生儿里${per1w(W)}。`;
        return `<h4>你出生在这里的机会</h4>
          <p>每 100,000 个中国新生儿里，${per1w(X)}出生在${p.n}。</p>
          <p>${p.n}出生率 <b>${p.br.toFixed(2)}‰</b>，全国 ${CN.br.toFixed(2)}‰ · 第 ${p.rank} / ${PROV.length}</p>
          <div class="x-cmp" role="img" aria-label="${p.n}出生率 ${p.br}‰，全国 ${CN.br}‰">${bar(p.n, p.br, 1)}${bar("全国", CN.br)}</div>
          <p>${ur}</p>${FLV[p.n] ? `
          <p>地方特色：<b>${FLV[p.n].tag}</b></p>` : ""}
          <p class="x-odds__src">数据：国家统计局、国家卫健委 2025（测算）</p>`;
        // 来源：各省 2024 年统计公报、《中国统计年鉴 2025》，台湾、香港、澳门见 SRC；全国含台湾、香港、澳门共 CN.births 万新生儿
      }

      document.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => show(b.dataset.go)));
      $("world").onclick = () => toast("地球 online（国际版）正在全力开发中，先来体验国服公测版吧");
      $("world").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") $("world").click(); };
      function drawScreen() {
        clearTimeout(drawT); clearInterval(hintT);
        buildMap(); resetMap();
        $("d-res").innerHTML = ""; $("d-title").textContent = "你会出生在哪里？"; $("b-draw").disabled = false; $("b-draw").classList.remove("is-busy", "is-pop");
        show("s-draw"); layout();
      }
      $("b-born").onclick = drawScreen;
      $("b-draw").onclick = birth;
      const mt = (typeof window !== "undefined" && window.xhs && window.xhs.miniTool) || null;
      if (mt || (typeof location !== "undefined" && /[?&]xhs=1/.test(location.search))) {
        try {
          const root = document.documentElement;
          root.classList.add("xhs-shell");
          // 真机（容器注入 miniTool）：圆角由原生容器裁切；仅 ?xhs=1 的本地模拟 shell 再加 xhs-mock，由页面自身圆角模拟
          if (!mt) root.classList.add("xhs-mock");
          // 以 JS 实测可视高度为准（真机 100dvh 可能含被状态栏遮挡的区域，导致页面可滑动）
          const setVh = () => document.documentElement.style.setProperty("--vhh", window.innerHeight + "px");
          setVh();
          window.addEventListener("resize", setVh);
          window.addEventListener("orientationchange", setVh);
        } catch (e) {}
      }
      $("b-share").onclick = () => {
        const t = (S && S.shareTxt) || "地球 online（国服公测版）：投一次胎，过完一次中国人生。", url = location.href.split("#")[0];
        if (mt && mt.postNote && S && S.dead) { shareCardsToRed(S, mt); return; }
        if (navigator.share) navigator.share({ title: "地球 online（国服公测版）", text: t, url }).catch(() => {});
        else toast(t + " " + url);
      };
      const bSave = $("b-save");
      if (bSave) {
        bSave.hidden = !(mt && mt.writeTempFile && mt.saveImageToPhotosAlbum);
        bSave.onclick = () => { if (S && S.dead && mt) saveCardsToAlbum(S, mt); };
      }
      $("b-again").onclick = () => { document.documentElement.classList.remove("is-ended"); S = null; setMood("温馨", 0); show("s-home"); };

      // 抽签提示：滚动时在格子下面轮换几行小字；返回的函数在落点时把它换成结果
      let hintT = 0;
      function rollHint(res, lines) {
        clearInterval(hintT);
        const h = document.createElement("span");
        h.className = "x-ur__hint"; h.textContent = lines[0]; h.setAttribute("aria-hidden", "true"); res.appendChild(h);
        let i = 0;
        if (lines.length > 1 && !REDUCED) hintT = setInterval(() => (h.textContent = lines[++i % lines.length]), 800);
        return (txt) => { clearInterval(hintT); h.textContent = txt; h.classList.add("is-done"); h.removeAttribute("aria-hidden"); };
      }
      function birth() {
        const bd = $("b-draw");
        bd.disabled = true; bd.classList.remove("is-pop"); bd.classList.add("is-busy"); $("bcard").hidden = true;
        // 落点：停止转圈，按钮轻轻一弹
        let endP = () => {};
        const land = (el, s) => { mapFx(el, s); if (s === "hit") { endP(`落定：${S.p.n}`); bd.classList.remove("is-busy"); bd.getBoundingClientRect(); bd.classList.add("is-pop"); } };
        // 省份按出生人数抽；城市按省内人口权重抽；性别和城乡一起抽（四格，唯一一次性别抽签）
        const p = weighted(), city = drawCity(p), { urban, male } = drawBirth(p);
        const name = rnd(SUR) + rnd(male ? MALE : FEM) + (Math.random() < 0.6 ? rnd(male ? MALE : FEM) : "");
        const le = +(p.le + (urban ? 2 : -2)).toFixed(1);
        S = { p, city, urban, male, name, le, a: solveA(le), age: 0, hp: 85, joy: 70, jb: 45 + Math.random() * 25, iq: 30, money: 0, inc: 0, track: "", edu: 1, job: 1, retake: false,
          sit: "work", loc: locOfCity(city, urban), lvl: Math.random(), cut: 1, kids: [], house: null, inv: "", peak: 0, low: 0, dy: null,
          chai: urban ? Math.random() < 0.12 : p.t <= 2 && Math.random() < 0.4, rel: 60, pick: "均衡", focus: "", fx: {}, wed: 0, date: 0, school: "", uni: "", tierK: 0, ky: 0, ez: 0,
          famPropDebt: 0, inhProp: 0, inhDebt: 0 };
        // 家庭背景：在省份、城乡之后抽（famDist）；学区房只在城镇，看家里的钱
        drawFam(S);
        S.pf = FLV[p.n] || {}; S.jb += S.pf.joy || 0;
        S.xq = urban && Math.random() < [0.01, 0.073, 0.26, 0.495, 0.571, 0.62, 0.66, 0.7, 0.7, 0.7][S.fam];
        // 天资：正态 1.0±0.1，截在 0.75–1.25；城镇、学区房各 +0.03；父母学历 高知 +0.04 · 大专本科 +0.02 · 初中及以下 −0.02
        const nz = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
        S.apt = Math.max(0.75, Math.min(1.25, 1 + 0.1 * nz)) + (urban ? 0.03 : 0) + [-0.02, 0, 0.02, 0.04][S.parEdu] + (S.xq ? 0.03 : 0) + (S.src === "pro" ? 0.03 : 0);
        S.Kb = S.Ka = S.KbPeak = S.iq;
        // 个人运气与本事：一辈子跟着你的收入乘数（对数正态，和家境无关），让寒门也有翻身的机会
        const nl = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
        S.luck = Math.exp(1.1 * Math.max(-2.5, Math.min(2.5, nl)));
        // 人情三圈：家人、朋友、同事社会（第一份工作前为 0）
        S.Rf = 50 + 15 * Math.random(); S.Rp = 40 + 15 * Math.random(); S.Rw = 0; S.G = 0; relSync();
        // 天生合群程度：正态 0.5±1，截在 −2–3；每年把家人、朋友圈往上或往下推一点
        const ns = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
        S.soc = Math.max(-2, Math.min(3, 0.5 + ns));
        STORY.init(S); S.soft = $("soft").checked;
        const r4 = () => Math.floor(Math.random() * 4);
        S.g = { face: r4(), skin: r4(), hair: r4(), mark: Math.random() < 0.45 ? (Math.random() < 0.5 ? 1 : 2) : 0 }; // mark: 1 痣, 2 酒窝
        // 第一步：省份。高亮按真实权重跳，落点就是已抽中的 p
        const pathOf = (q) => PATH[PROV.indexOf(q)];
        resetMap();
        $("d-res").innerHTML = "";
        endP = rollHint($("d-res"), ["正在随机出生地…", "按 2024 年各省出生人数掷骰子…"]);
        hop(PATH, (cur) => { let q; do q = pathOf(weighted()); while (q === cur); return q; }, pathOf(p), 6000, () => {
          // 第二步：性别 × 城乡，四格按真实比例跳（港澳没有城乡之分，只分男孩女孩）
          const res = $("d-res"), cs = birthCells(p);
          $("d-title").textContent = "男孩还是女孩？城镇还是农村？";
          $("d-title").style.marginTop = "calc(var(--xhs-top) * 0.3825)"; /* 性别城乡标题上移15%（0.45→0.3825） */
          res.innerHTML = `<span class="x-ur__cap">每 100,000 个${p.n}新生儿里约</span>` + cs.map(([cu, cm, w]) => `<span class="x-ur">${SAR(p) ? "" : cu ? "城镇" : "农村"}${cm ? "男孩" : "女孩"} ${per1wN(w)}</span>`).join("");
          const u = [...res.querySelectorAll(".x-ur")], me = u[cs.findIndex((c) => !!c[0] === urban && !!c[1] === male)];
          const who = (SAR(p) ? "" : urban ? "城镇" : "农村") + (male ? "男孩" : "女孩");
          const endC = rollHint(res, [SAR(p) ? "正在随机性别…" : "正在随机性别和城乡…"]);
          hop(u, (cur) => { let e; do e = u[wpick(cs.map((c) => c[2]))]; while (e === cur && u.length > 1); return e; }, me, 1600, famStep,
            (e, s) => { if (s === "hit") endC(`落定：${who}`); });
        }, land, 1900, EASE_MAP);
      }
      // 第三步：家庭。十格：第 1–10 级，按这个省 + 城乡的条件概率 P(级 | 省, 城乡) 跳，约 2.5 秒；落定的格子写上名称
      function famStep() {
        const res = $("d-res"), t = S.fam, w = famDist(S.p, S.urban);
        $("d-title").textContent = "你会出生在第几级的家庭？";
        $("d-title").style.marginTop = "calc(var(--xhs-top) * 0.315)"; /* 家庭标题再上移30%（0.45→0.315） */
        // 每格下面写全国占比，取自 FAM_NAT（各省按出生人数、城乡加权后的全国分布）
        const pct = (v) => { const x = v * 100; return (x >= 10 ? x.toFixed(1) : x >= 1 ? Math.round(x) : +x.toPrecision(1)) + "%"; };
        res.innerHTML = `<span class="x-fstrip">${w.map((_, i) => `<span class="x-ur" aria-label="第 ${i + 1} 级 · ${FAM_L[i]} · 全国家庭占比 ${pct(FAM_NAT[i])}"><span class="x-ur__n">${i + 1}</span><small class="x-ur__p" aria-hidden="true">${pct(FAM_NAT[i])}</small></span>`).join("")}</span><span class="x-ur__cap">全国家庭占比</span>`;
        const el = [...res.querySelectorAll(".x-ur")];
        const endF = rollHint(res, ["正在随机你的家庭背景…", "正在掷骰子：爸妈是做什么的？", "正在随机：家里一个月能挣多少？"]);
        // 动画只是走马灯：先 1→10、10→1 快扫两遍（6–10 级每格都亮过），再在十格里随机跳、渐慢；落点仍是 drawFam 抽中的 t
        const sweep = [...el, ...el.slice(0, 9).reverse()];
        const pick = (cur) => { if (sweep.length) return sweep.shift(); let e; do e = el[Math.floor(Math.random() * 10)]; while (e === cur); return e; };
        hop(el, pick, el[t], 3000, () => { show("s-fam"); famReveal(); },
          (e, s) => { if (s === "hit") endF(`落定：第 ${t + 1} 级 · ${FAM_L[t]}`); }, 650,
          (x) => (x < 0.28 ? 42 : 42 + 480 * Math.pow((x - 0.28) / 0.72, 2)));
      }
      function famReveal() {
        const t = S.fam, F = FAM[t];
        const yuan = (v) => (v < 1e4 ? v.toLocaleString("en-US") + " 元" : +(v / 1e4).toFixed(v < 1e5 ? 2 : 1) + " 万");
        $("f-label").textContent = `第 ${t + 1} 级 · ${famShow(S)}`;
        // 十级台阶：名称竖排，标出你家
        const steps = FAM.map((f, i) => `<li${i === t ? ' class="is-me" aria-current="true"' : ""}><i style="--h:${i}"></i><span>${f.s}</span></li>`).join("");
        // 在本省城/乡家庭里的排名（抽签时的城乡内百分位）
        const g = S.grpPct, grp = `${S.p.n}${SAR(S.p) ? "" : S.urban ? "城镇" : "农村"}家庭`;
        const gr = g >= 50 ? `前 <b>${Math.max(1, Math.ceil(100 - g))}%</b>` : `后 <b>${Math.max(1, Math.ceil(g))}%</b>`;
        $("f-lad").innerHTML = `<ol class="x-lad__bars x-lad__bars--named" aria-label="家庭十级，你家在第 ${t + 1} 级">${steps}</ol>
          <p class="x-lad__me"><b>${F.m}</b>${F.d ? " · " + F.d : ""}<br />在${grp}里排${gr}</p>`;
        const rows = [["父母学历", PED_L[S.parEdu] + (S.parEdu === 3 ? "（至少一方硕博或高校、医院骨干）" : "")],
          ["家庭收入", `月${hhMon(S)} · 人均年约 ${yuan(S.famInc)}`],
          S.src && ["家底", srcTxt(S)],
          t >= 5 && ["家庭资产", assetTxt(S.famAsset)], ["兄弟姐妹", S.sibs ? S.sibs + " 个" : "独生"]].filter(Boolean);
        $("f-facts").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
        // 这一级有多常见：全国份额（目标份额）vs 这个省 + 城乡的条件概率 P(级 | 省, 城乡)——抽签用的就是它
        const lo = famDist(S.p, S.urban)[t];
        const help = t === 0 ? "家里能帮你的不多：上学、买房、结婚，多半要靠自己。" : t === 1 ? "家里能帮一点，大事还得自己扛。" : t === 2 ? "家里能在关键时刻托你一把。" : t === 3 ? "补习、首付、找工作，家里都帮得上。" : t <= 6 ? "学区、首付、创业本钱、退路，家里都有。" : "家族集团、家族办公室、私人飞机，你的人生从起跑线之外开始。";
        $("f-odds").innerHTML = `<div class="x-odds__two"><p>全国：每 100,000 个家庭${per1w(F.sh)}</p><p>在${place(S)}：每 100,000 个新生儿${per1w(lo)}</p></div>
          <p>${S.src ? S.srcFlv : ""}${help}</p>
          <p class="x-odds__src">数据：国家统计局 2024、CHFS、胡润（测算）</p>`;
        // 方法：中间各级按国家统计局 2024 年居民收入（中位数 34,707 元/人）折算；顶部按 CHFS、胡润财富报告估算；家庭 = 人均 × 2.8
        $("b-fam").focus();
      }
      $("b-fam").onclick = () => { show("s-birth"); reveal(); };
      function reveal() {
        $("b-name").textContent = S.name;
        const rows = [["性别", S.male ? "男" : "女"], ["出生地", S.city ? `${S.p.n} · ${S.city.n}` : S.p.n], RES[S.p.n] ? ["户籍", huji(S)] : ["户口", S.urban ? "城镇" : "农村"], ["家庭", `第 ${S.fam + 1} 级 · ${famShow(S)}`], ["家境", `家庭月收入${hhMon(S)}`], S.src && ["家底", srcTxt(S)], ["预期寿命", S.le + " 岁"]].filter(Boolean);
        $("b-facts").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
        $("b-av").innerHTML = drawAvatar(S);
        $("b-odds").innerHTML = odds(S.p, S.urban, S.male);
        $("bcard").hidden = false;
      }

      // 头像：绘本风 SVG。阶段按真实年龄，白发与皱纹按“显老年龄”（农村 ×1.15）
      const STG = ["婴儿", "儿童", "少年", "青年", "中年", "老年"];
      const avStage = (a) => (a < 3 ? 0 : a < 12 ? 1 : a < 18 ? 2 : a < 35 ? 3 : a < 60 ? 4 : 5);
      function drawAvatar(s) {
        const g = s.g, st = avStage(s.age), va = s.age * (s.urban ? 1 : 1.15), K = "#3a2a1e";
        const sk = ["#f7dcc0", "#efc7a0", "#e2b086", "#cf9668"][g.skin];
        const hc = st === 5 || va >= 65 ? "#ebe6de" : va >= 45 ? "#9a948c" : "#2e2622";
        const j = s.juan || 0, wt = st ? s.wt || 0 : 0, V = looks(s), hf = V.thin ? ' fill-opacity=".72"' : "";
        const W = (st ? [33, 30, 32, 31][g.face] : 35) + wt * 3, H = st ? [33, 37, 34, 36][g.face] : 33, cx = 80, cy = st ? 70 : 76, T = cy - H;
        const P = (d, f = "none", x = "") => `<path d="${d}" fill="${f}"${x}/>`;
        const thin = ' stroke-width="1.8"';
        let o = `<svg viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="${s.name}，${STG[st]}" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">`;
        // 后发
        if (st && !s.male) {
          const L = cy + [26, 52, 10, 6][g.hair];
          o += P(`M${cx - W - 7},${cy} Q${cx - W - 8},${T - 12} ${cx},${T - 10} Q${cx + W + 8},${T - 12} ${cx + W + 7},${cy} L${cx + W + 6},${L} Q${cx},${L + 6} ${cx - W - 6},${L}Z`, hc, hf);
          if (g.hair === 2) o += P(`M${cx + W},${cy - 14} q22,4 16,40 q-12,-10 -16,-30Z`, hc);
          if (g.hair === 3) o += `<circle cx="${cx}" cy="${T - 8}" r="13" fill="${hc}"/>`;
        }
        // 衣服
        const C = V.dance ? "#b8475a" : st === 0 ? "#f2c4bc" : st === 1 ? "#f5f2ea" : st === 2 ? "#3f63a8" : s.urban ? (st === 5 ? "#cbbfae" : "#dbe6f0") : st === 5 ? "#7a6a55" : "#56708c";
        if (st === 0) o += P(`M${cx - 44},160 Q${cx - 48},${cy + 30} ${cx},${cy + 28} Q${cx + 48},${cy + 30} ${cx + 44},160Z`, C) + P(`M${cx - 40},${cy + 58} Q${cx},${cy + 68} ${cx + 40},${cy + 58}`);
        else {
          o += P(`M${cx - 10},${cy + H - 6}v16h20v-16`, sk) + P(`M${28 - wt * 5},160 Q${30 - wt * 5},${cy + 46} ${cx},${cy + 42} Q${130 + wt * 5},${cy + 46} ${132 + wt * 5},160Z`, C);
          if (st === 1) o += P(`M${cx - 16},112 L${cx},126 L${cx + 16},112Z`, "#d6392c") + P(`M${cx},126 l-9,22 l9,-5 l7,6Z`, "#d6392c");
          else if (st === 2 || V.dance) o += P("M40,128 L34,160", "none", ' stroke="#fff" stroke-width="4"') + P("M120,128 L126,160", "none", ' stroke="#fff" stroke-width="4"') + P("M68,111 L80,122 L92,111", "#fff") + P("M80,122V160");
          else if (s.urban) o += P(`M${cx - 15},110 L${cx},124 L${cx + 15},110`, "#fff") + `<circle cx="80" cy="134" r="1.6" fill="${K}"/><circle cx="80" cy="148" r="1.6" fill="${K}"/>`;
          else o += P("M80,114V160") + P("M44,134h18v12h-18Z") + P("M98,134h18v12h-18Z");
          // 有钱：金链子 / 手提包
          if (V.rich && s.male) o += P(`M${cx - 13},${cy + 44} Q${cx},${cy + 58} ${cx + 13},${cy + 44}`, "none", ' stroke="#d4a017" stroke-width="2.5"') + `<circle cx="${cx}" cy="${cy + 57}" r="2.6" fill="#d4a017" stroke-width="1.5"/>`;
          if (V.rich && !s.male) o += P("M112,135 q8,-13 16,0", "none", ' stroke-width="2.5"') + `<rect x="108" y="134" width="24" height="20" rx="4" fill="#a8613a" stroke-width="2.5"/><circle cx="120" cy="141" r="2" fill="#d4a017" stroke="none"/>`;
        }
        // 头
        o += `<circle cx="${cx - W}" cy="${cy + 4}" r="7" fill="${sk}"/><circle cx="${cx + W}" cy="${cy + 4}" r="7" fill="${sk}"/>`;
        const f = st ? g.face : 0;
        o += f === 2 ? `<rect x="${cx - W}" y="${T}" width="${2 * W}" height="${2 * H}" rx="${W * 0.6}" fill="${sk}"/>`
          : f === 3 ? P(`M${cx - W},${cy - 4} Q${cx - W},${T} ${cx},${T} Q${cx + W},${T} ${cx + W},${cy - 4} Q${cx + W - 2},${cy + H * 0.7} ${cx},${cy + H} Q${cx - W + 2},${cy + H * 0.7} ${cx - W},${cy - 4}Z`, sk)
          : `<ellipse cx="${cx}" cy="${cy}" rx="${W}" ry="${H}" fill="${sk}"/>`;
        // 前发
        if (!st) o += P(`M${cx - 4},${T + 3} q2,-10 10,-6`);
        else if (V.hair2) {
          // 卷：地中海 → 全秃，头顶反光
          if (!V.hair3) o += P(`M${cx - W - 3},${cy + 2} Q${cx - W - 4},${cy - 20} ${cx - W + 8},${cy - 24} Q${cx - W + 3},${cy - 12} ${cx - W + 3},${cy + 2}Z`, hc) + P(`M${cx + W + 3},${cy + 2} Q${cx + W + 4},${cy - 20} ${cx + W - 8},${cy - 24} Q${cx + W - 3},${cy - 12} ${cx + W - 3},${cy + 2}Z`, hc);
          o += P(`M${cx - 12},${T + 8} q6,-4 13,-3`, "none", ' stroke="#fff" stroke-width="2.5" opacity=".8"');
        } else {
          const cap = `M${cx - W - 3},${cy + 2} C${cx - W - 5},${T - 18} ${cx + W + 5},${T - 18} ${cx + W + 3},${cy + 2}`;
          let z = "";
          if (s.male) {
            if (g.hair === 2) { z = `L${cx + W},${cy - 10}`; for (let i = 1; i <= 6; i++) z += ` L${cx + W - (i * W) / 3},${i % 2 ? cy - 20 : cy - 10}`; }
            else z = [`L${cx + W},${cy - 10} Q${cx},${T + 6} ${cx - W},${cy - 10}`, `L${cx + W},${cy - 6} Q${cx + 6},${T + 4} ${cx - 8},${T + 16} Q${cx - W + 2},${T + 14} ${cx - W},${cy - 8}`, "", `L${cx + W},${cy - 16} Q${cx},${T - 2} ${cx - W},${cy - 16}`][g.hair];
          } else z = [`L${cx + W},${cy} L${cx + W - 2},${cy - 14} Q${cx},${cy - 10} ${cx - W + 2},${cy - 14} L${cx - W},${cy}`, `L${cx + W},${cy + 6} Q${cx + W - 6},${T + 10} ${cx},${T + 6} Q${cx - W + 6},${T + 10} ${cx - W},${cy + 6}`, `L${cx + W},${cy + 4} Q${cx + W - 8},${T + 10} ${cx - 6},${cy - 14} Q${cx - W + 4},${T + 14} ${cx - W},${cy + 2}`, `L${cx + W},${cy - 4} Q${cx + W - 4},${T + 8} ${cx},${T + 4} Q${cx - W + 4},${T + 8} ${cx - W},${cy - 4}`][g.hair];
          if (V.hair1) z = `L${cx + W},${cy - 12} Q${cx + W - 2},${T + 4} ${cx + W - 10},${T + 5} Q${cx + 6},${T + 14} ${cx},${T + 15} Q${cx - 6},${T + 14} ${cx - W + 10},${T + 5} Q${cx - W + 2},${T + 4} ${cx - W},${cy - 12}`;
          o += P(`${cap} ${z}Z`, hc, hf);
        }
        // 五官
        const er = st ? 2.8 : 3.6, ex = st ? 12 : 11;
        o += `<circle cx="${cx - ex}" cy="${cy + 2}" r="${er}" fill="${K}" stroke="none"/><circle cx="${cx + ex}" cy="${cy + 2}" r="${er}" fill="${K}" stroke="none"/>`;
        if (st) o += P(`M${cx - 17},${cy - 7} q5,-3 10,0 M${cx + 7},${cy - 7} q5,-3 10,0`, "none", thin);
        // 卷：黑眼圈（女）
        if (V.eye1) o += P(`M${cx - ex - 5},${cy + 7} q5,3 10,0 M${cx + ex - 5},${cy + 7} q5,3 10,0`, "none", ` stroke="#7d6680" stroke-width="${V.eye2 ? 3 : 1.8}" opacity="${V.eye2 ? 0.85 : 0.55}"`);
        if (V.eye2) o += P(`M${cx - ex - 4},${cy + 10} q4,2 8,0 M${cx + ex - 4},${cy + 10} q4,2 8,0`, "none", ' stroke="#7d6680" stroke-width="1.5" opacity=".6"');
        // 眼镜：读书 2 年，5 年镜片变厚
        if (V.glass) {
          const gw = V.thick ? 3.6 : 2;
          o += `<g stroke-width="${gw}"><circle cx="${cx - 12}" cy="${cy + 2}" r="8" fill="#fff" fill-opacity=".25"/><circle cx="${cx + 12}" cy="${cy + 2}" r="8" fill="#fff" fill-opacity=".25"/>` + P(`M${cx - 4},${cy + 1} q4,-3 8,0 M${cx - 20},${cy} L${cx - W},${cy - 2} M${cx + 20},${cy} L${cx + W},${cy - 2}`) + "</g>";
          if (V.thick) o += `<g stroke-width="1" opacity=".5" fill="none"><circle cx="${cx - 12}" cy="${cy + 2}" r="5"/><circle cx="${cx + 12}" cy="${cy + 2}" r="5"/></g>`;
        }
        // 心情：<35 乱发、嘴角下垂；>70 笑开、脸红
        const sad = st && V.sad, glad = st && V.happy;
        o += P(`M${cx},${cy + 8} q2,3 -1,4`, "none", ' stroke-width="2"');
        o += sad ? P(`M${cx - 6},${cy + 19} Q${cx},${cy + 14} ${cx + 6},${cy + 19}`) : glad ? P(`M${cx - 8},${cy + 15} Q${cx},${cy + 25} ${cx + 8},${cy + 15}Z`, "#c4574c") : P(`M${cx - 6},${cy + 16} Q${cx},${cy + 21} ${cx + 6},${cy + 16}`);
        const bo = glad ? 0.8 : sad ? 0.2 : 0.45, br = glad ? 6.5 : 5;
        o += `<circle cx="${cx - 19}" cy="${cy + 12}" r="${br}" fill="#ef8f7f" opacity="${bo}" stroke="none"/><circle cx="${cx + 19}" cy="${cy + 12}" r="${br}" fill="#ef8f7f" opacity="${bo}" stroke="none"/>`;
        if (sad) o += P(`M${cx - 10},${T - 2} q-6,-8 1,-13 M${cx + 2},${T - 4} q7,-6 0,-13 M${cx + 14},${T} q9,-4 6,-11 M${cx - 20},${T + 4} q-8,-3 -6,-10`, "none", thin);
        // 胖：双下巴
        if (wt >= 2) o += P(`M${cx - 10},${cy + H + 2} Q${cx},${cy + H + 7} ${cx + 10},${cy + H + 2}`, "none", thin);
        if (g.mark === 1) o += `<circle cx="${cx + 14}" cy="${cy + 18}" r="1.6" fill="${K}" stroke="none"/>`;
        if (g.mark === 2) o += P(`M${cx + 12},${cy + 17} q2,2 0,4`, "none", ' stroke-width="2"');
        // 皱纹：显老 40 / 55 / 70
        if (va >= 40) o += P(`M${cx - W + 3},${cy} l-4,-2 M${cx - W + 3},${cy + 3} l-4,1 M${cx + W - 3},${cy} l4,-2 M${cx + W - 3},${cy + 3} l4,1`, "none", thin);
        if (va >= 55) o += P(`M${cx - 9},${cy + 10} q-4,5 -2,10 M${cx + 9},${cy + 10} q4,5 2,10`, "none", thin);
        if (va >= 70) o += P(`M${cx - 10},${cy - 13} q10,-3 20,0 M${cx - 16},${cy + 6} q4,2 8,0 M${cx + 8},${cy + 6} q4,2 8,0`, "none", thin);
        // 广场舞：红扇子
        if (V.dance) o += `<g stroke-width="2"><path d="M140,140 L127,117.5 A26,26 0 0 1 153,117.5Z" fill="#e0352b"/><path d="M140,140 L135.5,114.4 M140,140 L144.5,114.4" stroke="#f3c64a"/></g>`;
        // 很有钱：一只柯基
        if (V.corgi) o += `<g stroke-width="2"><path d="M8,160v-6 M15,160v-6 M27,160v-6 M34,160v-6 M5,147 q-3,-3 -1,-6"/><ellipse cx="21" cy="150" rx="17" ry="8" fill="#e39a4a"/><path d="M12,154 q9,5 18,0" fill="#fff"/><path d="M34,137 l1,-9 l6,7 M41,135 l5,-7 l1,9" fill="#e39a4a"/><circle cx="40" cy="141" r="7.5" fill="#e39a4a"/><path d="M37,145 q5,4 10,0" fill="#fff"/><circle cx="42" cy="140" r="1.3" fill="${K}" stroke="none"/><circle cx="47" cy="143" r="1.3" fill="${K}" stroke="none"/></g>`;
        return o + "</svg>";
      }
      // 状态叠加：每年在 tick 里累计，首次出现时记一行
      const RICH = 100, VRICH = 250;
      function looks(s) {
        const j = s.juan || 0, d = s.study || 0, w = s.wt || 0, V = {};
        if (j >= 3) V[s.male ? "hair1" : "eye1"] = 1;
        if (j >= 5) V[s.male ? "hair2" : "eye2"] = 1;
        if (j >= 8) V[s.male ? "hair3" : "thin"] = 1;
        if (d >= 2) V.glass = 1;
        if (d >= 5) V.thick = 1;
        if (w >= 1) V.wt1 = 1;
        if (w >= 2) V.wt2 = 1;
        if (s.money >= RICH) V.rich = 1;
        if (s.money >= VRICH) V.corgi = 1;
        if (s.age >= 3 && s.joy < 35) V.sad = 1;
        if (s.age >= 3 && s.joy > 70) V.happy = 1;
        if (s.age >= 60 && s.hp > 60) V.dance = 1;
        return V;
      }
      const OVMSG = {
        hair1: "照镜子时发现发际线又往后退了一点。", hair2: "头顶成了“地中海”，出门开始戴帽子。", hair3: "头发彻底掉光了，洗头只要十秒。",
        eye1: "熬出了黑眼圈，遮瑕越用越快。", eye2: "黑眼圈深得像烟熏妆。", thin: "梳头时掉的头发，一把比一把多。",
        glass: "第一次戴上眼镜，世界清楚了。", thick: "眼镜片又厚了一圈。",
        wt1: "腰带往外松了一格。", wt2: "体检单上写着“超重”。",
        corgi: "养了一只柯基，取名“旺财”。", sad: "好久没打理自己，头发乱糟糟的。", happy: "最近总是笑着，脸上有了气色。", dance: "跳广场舞，站上了C位。",
      };
      function overlays(line) {
        const a = S.age, f = S.focus;
        if (a >= 16 && a < 60 && (f === "拼事业" || f === "搞副业" || S.job === 1.6 || (S.track === "work" && S.job === 1) || line === "加班到深夜。")) S.juan++;
        if (f === "学习" || f === "自我提升" || line === "熬夜刷题。" || line === "写作业写到深夜。" || (S.track === "high" && (a === 18 || (a >= 19 && a <= 22 && S.edu > 1)))) S.study++;
        if (f === "养生" || line === "开始注意养生。") S.wt = Math.max(0, S.wt - 1);
        else if (S.juan >= 4 && S.hp < 50) S.wt = Math.min(2, S.wt + 1);
        const V = looks(S);
        Object.keys(V).forEach((k) => {
          if (S.seen[k]) return;
          S.seen[k] = 1;
          log(k === "rich" ? (S.male ? "脖子上多了一条小金链子。" : "拎上了第一只名牌包。") : OVMSG[k]);
        });
      }
      function showAv() {
        const el = $("l-av"), st = String(avStage(S.age));
        if (el.classList.contains("is-fade")) return;
        if (el.dataset.st && el.dataset.st !== st && !REDUCED) {
          el.classList.add("is-fade");
          return setTimeout(() => { if (S) { el.innerHTML = drawAvatar(S); el.dataset.st = avStage(S.age); } el.classList.remove("is-fade"); }, 300);
        }
        el.innerHTML = drawAvatar(S); el.dataset.st = st;
      }
      $("b-start").onclick = () => {
        document.documentElement.classList.remove("is-ended");
        show("s-life"); $("feed").innerHTML = ""; $("today").innerHTML = ""; delete $("l-av").dataset.st; delete $("focus").dataset.k;
        S.y0 = new Date().getFullYear(); S.tags = new Set(); S.dead = false; S.lt = null;
        S.juan = 0; S.study = 0; S.wt = 0; S.seen = {}; S.snaps = []; S.yinc = 0;
        paused = false; blocked = false; skipping = false; mult = 1; Q = []; keys();
        newYear(); log(SAR(S.p) ? `${S.name}出生在${S.p.n}的一个${famShow(S)}。` : `${S.name}出生在${S.p.n}${S.city ? S.city.n : ""}的一个${S.urban ? "城镇" : "农村"}家庭 · ${famShow(S)}。`, "big"); render(); setMood("温馨", 0); run();
      };
      const ICO = {
        pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
        play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
      };
      const pop = (open) => { $("spd-pop").hidden = !open; $("b-spd").setAttribute("aria-expanded", open); };
      $("b-pause").onclick = () => { paused = !paused; skipping = false; pop(false); keys(); paused ? stop() : run(); };
      $("b-spd").onclick = (e) => { e.stopPropagation(); pop($("spd-pop").hidden); };
      document.addEventListener("click", (e) => { if (!e.target.closest("#spd-pop")) pop(false); });
      document.querySelectorAll("[data-speed]").forEach((b) => (b.onclick = () => { mult = +b.dataset.speed; paused = false; skipping = false; pop(false); keys(); run(); }));
      $("b-skip").onclick = () => { skipping = true; paused = false; keys(); run(); };
      function hist(open) {
        $("hist").classList.toggle("is-open", open); $("scrim").hidden = !open;
        $("b-hist").setAttribute("aria-expanded", open);
        if (open) { $("hist").querySelector(".x-log").scrollTop = 0; $("b-hclose").focus(); }
      }
      $("b-hist").onclick = () => hist(true);
      $("b-hclose").onclick = $("scrim").onclick = () => { hist(false); $("b-hist").focus(); };
      function help(open) {
        $("help").hidden = !open;
        $("h-k").textContent = S && S.Kb != null ? `你现在：底子 ${Math.round(S.Kb)} / 活知识 ${Math.round(S.Ka)}` : "";
        $("h-r").textContent = S && S.Rf != null ? `家人 ${Math.round(S.Rf)} / 朋友 ${Math.round(S.Rp)} / 同事 ${Math.round(S.Rw)}` : "";
        if (open) { stop(); $("b-hok").focus(); } else { $("b-help").focus(); run(); }
      }
      $("b-help").onclick = () => help(true);
      $("b-hok").onclick = () => help(false);
      $("help").onclick = (e) => { if (e.target === $("help")) help(false); };
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") { pop(false); if (!$("help").hidden) help(false); if ($("hist").classList.contains("is-open")) hist(false); } });
      function keys() {
        const pb = $("b-pause");
        pb.innerHTML = paused ? ICO.play : ICO.pause;
        pb.setAttribute("aria-label", paused ? "继续" : "暂停"); pb.title = paused ? "继续" : "暂停";
        pb.setAttribute("aria-pressed", paused);
        $("b-spd").textContent = mult + "×"; $("b-spd").setAttribute("aria-label", "速度 " + mult + "×");
        document.querySelectorAll("[data-speed]").forEach((b) => b.setAttribute("aria-pressed", !paused && +b.dataset.speed === mult));
        const none = !S || S.dead || S.age >= 23, sk = $("b-skip");
        sk.disabled = none || skipping;
        const t = none ? "已没有抉择" : skipping ? "快进中……" : "跳到下一个抉择";
        sk.setAttribute("aria-label", t); sk.title = t;
      }
      // 1× 每年 1.6 秒，当年新文字超过 40 字后每字 +30ms，上限 6 秒
      const yearMs = () => Math.min(6000, YEAR_MS + 30 * Math.max(0, (S.yc || 0) - 40)) / mult;
      const momentOpen = () => !$("moment").hidden;
      function run() {
        stop(); if (paused || blocked || momentOpen() || !S || S.dead) return;
        timer = setTimeout(() => { timer = null; tick(); if (!timer) run(); }, skipping ? SKIP_MS : yearMs());
      }
      function stop() { clearTimeout(timer); timer = null; }
      // 抉择与回望：逐个出现，从不重叠，任何速度下都暂停
      // 队列是活的：抉择回调里新排进的弹窗（如 moment）也会接着出现
      let Q = [];
      function flow() {
        if (momentOpen()) return; // 时刻还开着：等玩家点按钮，它关上时会自己接着走
        if (!Q.length) { blocked = false; keys(); return run(); }
        blocked = true; stop(); keys();
        const first = Q.shift();
        resume = () => flow(); if (first() === false) flow(); // 返回 false：这件事已不成立，直接看下一件
      }
      function reflect(age) {
        skipping = false; keys();
        $("r-age").textContent = age + " 岁 · 停一停";
        $("r-q").textContent = REFLECT[age];
        $("reflect").hidden = false; $("r-go").focus();
      }
      $("r-go").onclick = () => { $("reflect").hidden = true; resume(); };

      // 今年重心：按阶段的选项 [名称, 效果说明, 效果]
      const FOCUS = {
        kid: [["学习", "知识+4 幸福−1", { iq: 4, joy: -1 }], ["玩耍", "幸福+4 朋友+3", { joy: 4, Rp: 3 }], ["运动", "健康+4 · 健康衰退放慢", { hp: 4 }], ["帮家里", "家人+2 知识−1", { Rf: 2, iq: -1 }], ["兴趣", "幸福+3 知识+1 · 坚持三年养成读书习惯", { joy: 3, iq: 1 }]],
        adult: [["拼事业", "收入+15% 同事+2 健康−3 幸福−2 · 算“卷”", { mul: 1.15, hp: -3, joy: -2, Rw: 2 }], ["恋爱", "恋爱事件概率×3", { love: 3 }], ["家人朋友", "家人+3 朋友+3 幸福+3", { Rf: 3, Rp: 3, joy: 3 }], ["养生", "健康+5 花费+3千 · 减重", { hp: 5, cost: 0.3 }], ["自我提升", "知识+4 升职/跳槽概率↑", { iq: 4, up: 2.5 }], ["搞副业", "收入+5千–3万 健康−2 · 算“卷”", { side: 1, hp: -2 }], ["躺平", "幸福+3 收入−20%", { joy: 3, mul: 0.8 }], ["均衡", "健康幸福+1 知识+0.5 人情各+0.3", { hp: 1, joy: 1, iq: 0.5, Rf: 0.3, Rp: 0.3, Rw: 0.3 }]],
        old: [["带孙子", "家人+3 幸福+2 健康−1", { Rf: 3, joy: 2, hp: -1 }], ["广场舞", "健康+3 幸福+3 朋友+2", { hp: 3, joy: 3, Rp: 2 }], ["老年大学", "知识+3 朋友+2", { iq: 3, Rp: 2 }], ["养生", "健康+5 花费+3千 · 减重", { hp: 5, cost: 0.3 }], ["陪老伴", "幸福+3 家人+3", { joy: 3, Rf: 3 }]],
      };
      const fStage = (a) => (a < 6 ? null : a < 18 ? "kid" : a < 60 ? "adult" : "old");
      function autoFocus() {
        const a = S.age;
        if (a < 18) return S.hp < 50 ? "运动" : a < 12 ? "玩耍" : "学习";
        if (a < 60) return student() ? "自我提升" : S.hp < 45 ? "养生" : S.joy < 35 || S.rel < 30 ? "家人朋友" : S.money < 0 ? "搞副业" : !S.wed && !(S.F && S.F.noMarry) && a <= 32 ? "恋爱" : a < 35 ? "拼事业" : "均衡";
        return S.hp < 50 ? "养生" : S.kids.length && a < 75 ? "带孙子" : S.wed ? "陪老伴" : "广场舞";
      }
      function focusNow() {
        const k = fStage(S.age); if (!k) return null;
        const L = FOCUS[k];
        return L.find((o) => o[0] === S.pick) || L.find((o) => o[0] === autoFocus());
      }
      function renderFocus() {
        const k = fStage(S.age), box = $("focus");
        $("f-box").hidden = !k; if (!k) { if ($("f-note")) $("f-note").textContent = ""; return; }
        if (box.dataset.k !== k) {
          box.dataset.k = k;
          box.innerHTML = FOCUS[k].map(([n, t]) => `<button class="x-fchip" data-f="${n}" title="${t}" aria-label="${n}：${t}">${n}</button>`).join("") + `<button class="x-fchip" data-f="自动" title="按阶段自动选择" aria-label="自动：按阶段自动选择">自动</button>`;
        }
        const fo = focusNow(), auto = !FOCUS[k].some((o) => o[0] === S.pick);
        box.querySelectorAll(".x-fchip").forEach((b) => {
          const n = b.dataset.f;
          b.setAttribute("aria-pressed", n === "自动" ? auto : n === S.pick);
          b.classList.toggle("is-auto", auto && n === fo[0]);
        });
        const fn = $("f-note"); if (fn) fn.textContent = `重心 · ${auto ? "自动：" : ""}${fo[0]} · ${fo[1]}`;
      }
      $("focus").onclick = (e) => {
        const b = e.target.closest(".x-fchip"); if (!b || !S || S.dead) return;
        S.pick = b.dataset.f; renderFocus();
      };

      function render() {
        $("l-age").textContent = S.age;
        const who = `${S.name} · ${place(S)} · ${famShort(S)}${eduTag() ? " · " + eduTag() : ""}`;
        $("l-who").textContent = who; $("l-who").title = who;
        $("l-year").textContent = "· " + (S.y0 + S.age);
        const m = S.money, d = S.dy, lm = $("l-money"), wv = worthOf(S);
        const wp = worthParts(S), wbits = [`现金 <b>${wf(wp.cash)}</b>`];
        const props = [];
        if (wp.house) props.push(`自购房 ${wf(wp.house)}`);
        if (wp.gift) props.push(`赠予房 ${wf(wp.gift)}`);
        if (wp.inherit) props.push(`继承房 ${wf(wp.inherit)}`);
        if (props.length) wbits.push(`不动产 ${props.join(" · ")}`);
        if (wp.trust) wbits.push(`信托 ${wf(wp.trust)}`);
        lm.innerHTML = `${m < 0 ? "负债" : "存款"} <b>${Math.abs(m).toFixed(1)}</b> 万${d != null ? `（${d >= 0 ? "+" : "−"}${Math.abs(d).toFixed(1)}）` : ""} · 年收入 <b>${(S.yinc || 0).toFixed(1)}</b> 万<span class="x-money__w">财富总额 ${worthTxt(wv)}</span><span class="x-money__w x-money__b">构成：${wbits.join(" · ")}</span>`;
        lm.classList.toggle("is-debt", m < 0);
        renderFocus();
        $("bars").innerHTML = [["健康", S.hp], ["幸福", S.joy], ["知识", S.iq], ["人情", S.rel]]
          .map(([k, v]) => `<div class="x-bar"><span>${k}</span><i><b style="width:${v}%"></b></i><span>${v}</span></div>`).join("");
        // 年份标题：今年知识、人情的净变化
        if (S.iq0 != null) {
          const dl = [["知识", S.iq - S.iq0], ["人情", S.rel - S.rel0]].filter(([, d]) => d).map(([k, d]) => k + (d > 0 ? "+" : "−") + Math.abs(d)).join(" ");
          document.querySelectorAll(`[data-age="${S.age}"] .x-dl`).forEach((e) => (e.textContent = dl));
        }
        const sn = avStage(S.age);
        if (S.snaps && !S.snaps[sn]) S.snaps[sn] = { age: S.age, svg: drawAvatar(S) };
        showAv(); keys();
      }
      function log(t, type) {
        const tag = TAG[t] || {};
        type = type || S.lt || tag.t || "plain";
        if (tag.m) S.tags.add(tag.m);
        const feed = $("feed"); let g = feed.firstElementChild;
        if (!g || +g.dataset.age !== S.age) {
          g = document.createElement("li"); g.className = "x-yr"; g.dataset.age = S.age;
          g.innerHTML = `<h4>${S.age} 岁<small> · ${S.y0 + S.age}</small><small class="x-dl"></small></h4><ul></ul>`;
          feed.prepend(g); S.yc = 0;
        }
        S.yc = (S.yc || 0) + t.length; S.last = t;
        const li = document.createElement("li"); li.className = "x-ln x-ln--" + type; li.textContent = t;
        g.querySelector("ul").appendChild(li);
        // 滚动时间线：最新一行在最上，逐行错开出现，出现时卡内滚回顶部
        const r = roll();
        let c = r.firstElementChild;
        if (!c || +c.dataset.age !== S.age) { newYear(); c = r.firstElementChild; }
        const now = performance.now(), gap = skipping || REDUCED ? 0 : Math.min(250, yearMs() / 6);
        const delay = Math.max(0, rollNext - now); rollNext = now + delay + gap;
        const cl = li.cloneNode(true); if (delay) cl.style.animationDelay = delay + "ms";
        c.querySelector("ul").prepend(cl);
        const top = () => r.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
        delay ? setTimeout(top, delay) : top();
      }
      let rollNext = 0;
      function roll() {
        const box = $("today"); let r = box.firstElementChild;
        if (!r) { r = document.createElement("div"); r.className = "x-roll"; box.appendChild(r); }
        return r;
      }
      // 新的一年：新年份块从顶部滑入，把旧年份往下推
      function newYear() {
        const r = roll(), old = r.firstElementChild;
        if (old && +old.dataset.age === S.age) return;
        const fn = $("f-note"); if (fn) fn.remove();
        const c = document.createElement("section"); c.className = "x-yb"; c.dataset.age = S.age;
        c.innerHTML = `<div><h4>${S.age} 岁 · ${S.y0 + S.age}<small id="f-note"></small><small class="x-dl"></small></h4><ul></ul></div>`;
        r.prepend(c);
        while (r.children.length > 40) r.lastElementChild.remove();
        rollNext = performance.now() + (skipping || REDUCED ? 0 : 180);
        r.scrollTo({ top: 0 });
      }

      const LINES = {
        baby: ["学会了走路。", "第一次叫了“妈妈”。", "在院子里追着鸡跑。", "发了一场高烧，家人一夜没睡。", "上了幼儿园，哭了一整天。"],
        kid: ["期末考试拿了奖状。", "被老师叫了家长。", "迷上了动画片。", "暑假去了外婆家。", "交到了最好的朋友。", "写作业写到深夜。"],
        teen: ["第一次喜欢上一个人。", "熬夜刷题。", "和父母大吵一架。", "参加了运动会。", "成绩起起伏伏。"],
        adult: ["加班到深夜。", "过年回家被催婚。", "换了一份工作。", "攒钱买了辆车。", "和朋友去旅行。", "体检查出小毛病。", "升职加薪了。", "房贷压得喘不过气。"],
        mid: ["孩子上学了，开销变大。", "父母身体变差，常跑医院。", "开始注意养生。", "和老同学聚会。", "在单位熬成了老资格。"],
        old: ["退休了，每天去公园。", "带孙辈。", "跳广场舞。", "老朋友一个个离开。", "腿脚不如从前了。", "学会了用手机视频通话。"],
      };
      // 钱（单位：万元）。参考：2024 城镇人均可支配收入 54,188，农村 23,119
      // SIT 是高中学历的基准，学历溢价由 eduMul() 乘上去
      const SIT = { work: [4.5, 7], white: [8.5, 20], gov: [7.5, 11], farm: [2, 3] };
      const R = Math.random, f1 = (v) => v.toFixed(1);
      const student = () => S.track === "high" && S.age <= 22;
      // 学历档 S.tierK（唯一一处）：高中毕业/落榜 0 · 职校 1 · 专科 2 · 普通本科 3 · 211 4 · 985 5 · C9 6；考研上岸再 +1
      const TIERK = { 高中毕业: 0, 职校: 1, 专科: 2, 普通本科: 3, "211": 4, "985": 5, C9: 6 };
      const tk = () => Math.max(0, Math.min(7, S.tierK || 0));
      // 学历溢价（测算，参照毕业生薪酬调查的相对倍数），按档取值
      const EDUM = [1, 1.05, 1.15, 1.45, 1.7, 1.9, 2.1, 2.25];
      const eduMul = () => EDUM[tk()];
      const govMul = () => 1 + (eduMul() - 1) * 0.4; // 公务员按工资表走，溢价更平
      const PF = () => [0, 1.1, 1, 0.92][S.p.t];
      // 家庭背景对钱的影响（测算，按出生的级）：人脉乘数 = 长期部分 NETP + 早年加成（35 岁后五年内淡出到 NETP）；创业存活；18 岁家里给的钱；创业启动资金；首付资助
      // 每个数组 10 格 = 第 1–10 级（由旧十档折过来：第 1 级≈旧 D1，第 2 级≈D2–D5，第 3 级≈D6–D8，第 4 级≈D9–D10 前段，第 5 级≈D10 后段，第 6 级≈前 1%，第 7 级≈高净值，第 8–10 级≈豪门）
      const NET = [0.76, 0.915, 1.15, 1.3, 1.45, 1.65, 1.75, 1.85, 1.85, 1.85], NETP = [0.73, 0.885, 1.1, 1.42, 1.75, 2.2, 2.45, 2.6, 2.6, 2.6];
      const BOSS_S = [-0.07, -0.028, 0.03, 0.08, 0.099, 0.12, 0.14, 0.16, 0.16, 0.16];
      const START = [0, 0.5, 3.3, 13, 20, 30, 60, 200, 400, 800], SEED = [0, 1.8, 13, 48, 72, 100, 150, 300, 600, 1200];
      const HELP_P = [0.05, 0.24, 0.65, 0.915, 0.965, 1, 1, 1, 1, 1], HELP_F = [0.1, 0.267, 0.65, 0.975, 1, 1, 1, 1, 1, 1];
      // 家里给房（婚房 / 投资房，25–34 岁）：一生的总概率与房值（万）；继承按级折算房产增值
      const GIFT_P = [0, 0.007, 0.187, 0.6, 0.745, 0.85, 0.9, 0.95, 0.95, 0.95], GIFT_V = [0, 7.5, 63, 240, 330, 400, 800, 2000, 4000, 8000], INHM = [0.6, 0.85, 1.2, 1.42, 1.41, 1.3, 1.3, 1.3, 1.3, 1.3];
      // 兜底：钱上出了大窟窿（创业失败、负债），家里拿钱接住的概率（五年一次）；失业时能回家啃老的概率
      const RESC = [0.02, 0.088, 0.273, 0.5, 0.61, 0.75, 0.85, 0.95, 0.95, 0.95], KEN = [0, 0.087, 0.41, 0.775, 0.895, 1, 1, 1, 1, 1];
      // 退学打工的压力（16–17 岁，第 1–2 级）、补习、学区之外的重点中学加分、高考资源、学习底子、回老家托关系
      const DROP = [0.14, 0.06], TUTOR = [0, 0.04, 0.2, 0.33, 0.359, 0.38, 0.38, 0.38, 0.38, 0.38];
      const KEYB = [0, 0.041, 0.11, 0.167, 0.186, 0.2, 0.2, 0.2, 0.2, 0.2], GKB = [-0.1, -0.048, 0.025, 0.085, 0.106, 0.12, 0.12, 0.12, 0.12, 0.12];
      const KNOWB = [0.8, 0.9, 1.04, 1.15, 1.18, 1.2, 1.2, 1.2, 1.2, 1.2], NW = [0.6, 0.8, 1.1, 1.39, 1.5, 1.6, 1.6, 1.6, 1.6, 1.6];
      const HOMEW = [0, 0.04, 0.15, 0.31, 0.38, 0.45, 0.45, 0.45, 0.45, 0.45], HOMEJ = [0, 0.167, 0.5, 0.75, 0.83, 0.9, 0.9, 0.9, 0.9, 0.9];
      // 家底来源的效果：创业本钱 seed、兜底 resc、创业存活 boss、找工作的人脉 nw、每年房租 rent（万，按 srcG 档）
      const SRCX = {
        biz: { seed: 1.6, resc: 1.25, boss: 0.04, nw: 1.05 }, exec: { seed: 0.9, resc: 1, boss: 0.01, nw: 1.15 }, fang: { seed: 1.1, resc: 1.1, boss: 0, nw: 1 },
        cadre: { seed: 0.7, resc: 0.9, boss: 0, nw: 1.1 }, pro: { seed: 0.8, resc: 1, boss: 0, nw: 1.05 }, inv: { seed: 1.1, resc: 0.9, boss: 0.01, nw: 1 }, dual: { seed: 0.8, resc: 0.9, boss: 0, nw: 1 },
      };
      const sx = (k) => (S.src ? SRCX[S.src][k] : k === "boss" ? 0 : 1);
      const seedOf = () => SEED[S.fam] * sx("seed");
      const RENT = [1.2, 2, 3, 4.5, 8, 12, 24];
      // 越往上越能接住，但不是无限：企业主家庭兜底最强
      const rescP = () => Math.min(0.97, RESC[S.fam0] * sx("resc"));
      const netMul = () => { const a = S.age, k = a <= 35 ? 1 : a >= 40 ? 0 : (40 - a) / 5, b = NETP[S.fam0]; return b + (NET[S.fam0] - b) * k; };
      // 家里给的房子、继承的房和家底，每年带来租金、理财收益（约 2.5%）；欠着贷款的房子收益打折
      const assetInc = () => (Math.max(0, (S.famProp || 0) - (S.famPropDebt || 0)) + Math.max(0, (S.inhProp || 0) - (S.inhDebt || 0)) + (S.famCap || 0)) * 0.025 * (0.85 + 0.3 * R());
      const MEDC = [0, 0.075, 0.307, 0.625, 0.745, 0.85, 0.9, 0.95, 0.95, 0.95]; // 大病自付里家里能出的份额
      const potUse = (v) => { v = Math.max(0, Math.min(v, S.famPot)); S.famPot -= v; return v; };
      function income() {
        if (S.age >= 60) return S.urban ? (S.sit === "gov" ? 7 : 3.5) : 0.25 + 0.6 * S.kids.length;
        if (S.heir) return (R() < 0.1 ? -30 : 40 + 120 * R()) * S.cut * (S.heirM || 1);
        if (S.sit === "boss") { const r = R() + BOSS_S[S.fam] + pf("boss", 0) + sx("boss"); return r < 0.55 ? -10 + 15 * R() : ((r < 0.9 ? 5 + 15 * R() : 20 + 30 * R()) + Math.min(20, (S.seed || 0) * 0.1)) * NETP[S.fam0]; } // 家里的人脉和客户
        const [lo, hi] = SIT[S.sit], m = S.sit === "farm" ? 1 : S.sit === "gov" ? govMul() : eduMul();
        return (lo + (hi - lo) * S.lvl) * m * S.cut * PF() * (0.7 + 0.6 * R()) * (S.sit === "farm" ? Math.pow(S.luck || 1, 0.7) : netMul() * (S.luck || 1)); // 务农也有种养大户
      }
      function famStart() {
        // 豪车生日礼物：前 5% 起才有
        if (S.top >= 1 && S.fam >= 4 && R() < [0, 0.15, 0.35, 0.55][S.top] + (S.src === "biz" ? 0.1 : 0)) {
          const car = S.top >= 3 ? rnd(["一辆保时捷 911", "一辆迈巴赫"]) : S.top === 2 ? rnd(["一辆保时捷 Macan", "一辆奔驰 G 级"]) : rnd(["一辆宝马 3 系", "一辆特斯拉 Model Y"]);
          S.famPot = Math.max(0, S.famPot - (S.top >= 2 ? 100 : 30)); S.joy = clamp(S.joy + 4); S.car = 1;
          log(`十八岁生日，车库里停着${car}，方向盘上系着一个蝴蝶结。`, "warm");
        }
        const v = potUse(START[S.fam] * (0.6 + 0.8 * R()));
        if (v < 0.1) return log("十八岁生日，家里没什么钱，妈妈煮了一碗长寿面，卧了两个鸡蛋。");
        S.money += v;
        log(S.fam >= 5 ? `十八岁生日，家里给你开了一张卡，里面有 ${Math.round(v)} 万。` : v >= 1 ? `十八岁生日，爸妈给你存了 ${f1(v)} 万：“以后用得着。”` : `十八岁生日，爸妈塞给你一个红包，${Math.round(v * 10000)} 块。`, "warm");
      }
      // 父亲走后分家产：父母剩下的钱和房子，兄弟姐妹平分；房子可能带着没还完的贷款
      function inherit() {
        S.inh = 1; let v = (Math.max(0, S.famPot) * INHM[S.fam0]) / (1 + (S.sibs || 0)); S.famPot = 0;
        if (v < 1) return log("父亲没留下什么钱，只留下一屋子旧物。");
        // 继承纠纷：家底越厚越容易打官司
        if (S.fam0 >= 4 && v >= 100 && R() < 0.12 + 0.05 * Math.max(0, S.top) + (S.sibs ? 0.1 : 0)) {
          const k = 0.6 + 0.25 * R(); v *= k; relAdd("Rf", -6); S.joy = clamp(S.joy - 6);
          log(rnd([S.sibs ? "分家产时兄弟姐妹闹上了法庭，官司打了两年。" : "葬礼刚过，叔伯就拿着一份“补充协议”找上门，官司打了两年。", "一个从没见过的“同父异母”的兄弟出现了，带着律师。"]) + `律师费和让出去的份额，吃掉了约 ${Math.round((1 - k) * 100)}%。`, "bad");
        }
        // 接手的生意欠着债：厂子在你名下，债也一起接
        if (S.heir && R() < 0.4) { const d = Math.min(v * 0.5, 20 + 60 * R()); v -= d; S.joy = clamp(S.joy - 4); log(`你接手的生意还欠着 ${Math.round(d)} 万，先从家产里抵了。`, "bad"); }
        // 一部分家底是房子：可能带着没还完的贷款，价跌得狠时是负资产
        const rp = S.fam0 >= 2 && v >= 8 ? 0.35 + 0.3 * R() : 0, vH = v * rp, vC = v - vH;
        if (vH > 0) {
          S.inhProp = (S.inhProp || 0) + vH;
          if (R() < 0.22) { const d = vH * (0.25 + 0.5 * R()); S.inhDebt = (S.inhDebt || 0) + d; log(d < vH * 0.9 ? `分到的房子还欠着银行 ${Math.round(d)} 万贷款。` : `分到的房子买在了高点，现在跌得比贷款还低，倒欠着银行 ${Math.round(d - vH)} 万。`, "bad"); }
        }
        S.money += vC; S.famCap = (S.famCap || 0) + vC;
        const sumTxt = `${v >= 100 ? Math.round(v) : f1(v)} 万${vH > 0 ? `（其中房子约 ${Math.round(vH)} 万${S.inhDebt ? "，还带着贷款" : ""}）` : ""}`;
        log(`料理完后事，${S.sibs ? `兄弟姐妹 ${S.sibs + 1} 人分了家里的积蓄和房子，` : ""}你继承了 ${sumTxt}。`, v >= 100 ? "big" : "plain");
        // 大额遗产用“人生时刻”弹窗单独呈现，避免在快进日志里一闪而过
        if (v >= 5) Q.push(() => moment("note", "继承遗产", [`料理完后事，${S.sibs ? `兄弟姐妹 ${S.sibs + 1} 人分了家里的积蓄和房子。` : "亲戚们陆续离开，你一个人整理父亲的遗物。"}`, `你继承了 ${sumTxt}。`, v >= 100 ? "这笔钱沉甸甸的，像父亲一生的重量。" : "钱不多，但每一张都带着他的体温。"].join("\n")));
      }
      // 出国留学：主要是第 4 级及以上；学历按 985 档算收入
      const abroadCost = () => (S.fam >= 6 ? 250 : S.fam === 5 ? 150 : 80);
      function abroad() {
        const c = potUse(abroadCost()); S.money -= 5;
        S.uni = "海外名校"; S.tierK = TIERK["985"]; S.edu = 1.8; S.abroad = 1; S.retake = false; S.joy += 6; leave();
        log(`拿到了海外一所名校的录取。家里为你准备了约 ${Math.round(c)} 万的学费和生活费。`, "big");
      }
      function expense() {
        const a = S.age;
        let e = (S.loc === "rural" ? 1.5 : 3.5) * (a >= 60 ? 0.8 : 1) * pf("cost");
        if (S.loc === "big" && !S.house) e += 2.4;
        return e + 2 * S.kids.filter((k) => a - k < 18).length + (S.fx.cost || 0);
      }
      function money(q) {
        const a = S.age;
        S.yinc = 0;
        if (a < 18 || student()) return;
        let laid = false, ev = 0;
        if (a < 60 && (S.sit === "work" || S.sit === "white")) {
          const p = S.sit === "white" ? (a >= 35 && a <= 45 ? 0.06 * (1.3 - 0.08 * tk()) : 0.03) : 0.05;
          if (R() < p) { laid = true; S.tags.add("layoff"); log(S.sit === "white" ? "公司“优化”，你被裁了，一年没有收入。" : "厂里裁员，你丢了工作，一年没有收入。", "bad"); q.push(chooseJob); }
        }
        // 白领、公务员每年慢慢往上走，学历越高爬得越快
        if (!laid && a < 50 && (S.sit === "white" || S.sit === "gov")) S.lvl = Math.min(1, S.lvl + 0.01 * (0.8 + 0.1 * tk()));
        let inc = laid ? 0 : income();
        if (!laid && a < 60) {
          if (inc > 0) inc *= S.fx.mul || 1;
          if (S.fx.side) { const sd = 0.5 + 2.5 * R(); inc += sd; if (R() < 0.3) log(`副业今年进账 ${f1(sd)} 万。`, "warm"); }
        }
        // 房二代：家里的房租一辈子分你一份；家族信托：每年分红
        if (S.rent && a >= 22) { const ri = S.rent * (0.85 + 0.3 * R()); inc += ri; if (!S.seen.rentF) { S.seen.rentF = 1; log(`每月初，家里几套房的租金分你一份，一年约 ${f1(ri)} 万。`, "warm"); } }
        if (S.trust) inc += S.trust;
        if (S.famProp || S.famCap) { const ai = assetInc(); inc += ai; if (ai >= 0.5 && !S.seen.rentI) { S.seen.rentI = 1; log(`家里给的房子和家底，今年带来 ${f1(ai)} 万租金和理财收益。`, "warm"); } }
        S.inc += inc; S.yinc = inc;
        if (S.sit === "white" && !laid && a < 60 && R() < 0.7) { const b = inc * (0.1 + 0.3 * R()); ev += b; S.inc += b; S.yinc += b; log(`年终奖到账 ${f1(b)} 万。`, "warm"); }
        let mort = 0;
        if (S.house && S.house.left > 0) { mort = S.house.pay; if (--S.house.left === 0) log("房贷还清了，放了一挂鞭炮。", "warm"); }
        if (S.money > 0 && R() < 0.015 * (S.iq > 70 ? 0.4 : 1)) {
          const l = S.money * (0.2 + 0.4 * R()); ev -= l; S.joy -= 10; relAdd("Rw", -3);
          log(a >= 60 ? `买了一堆保健品，被骗走 ${f1(l)} 万。` : rnd([`接到“公检法”电话，被电信诈骗 ${f1(l)} 万。`, `网恋遇上杀猪盘，被骗 ${f1(l)} 万。`]), "bad");
        }
        if (S.money > 0 && S.inv === "stock") {
          const r = R(), g = S.money * 0.2 * 0.25;
          if (r < 0.3) { ev += g; log(`牛市来了，股票赚了 ${f1(g)} 万。`, "warm"); }
          else if (r < 0.6) { ev -= g; log(`熊市，股票亏了 ${f1(g)} 万。`, "bad"); }
        } else if (S.money > 0 && S.inv === "p2p") {
          if (R() < 0.03) { const l = S.money * 0.2; ev -= l; S.inv = ""; S.joy -= 8; log(`P2P 平台暴雷，${f1(l)} 万血本无归。`, "bad"); }
          else ev += S.money * 0.2 * 0.08;
        }
        if (R() < 0.0005) { ev += 500; S.joy += 20; q.push(() => moment("note", "意外之财", `你随手买的一张彩票中了头奖。\n税后到手约 500 万。\n这是十万分之五的运气，别指望下一次。`)); }
        if (S.chai && R() < 0.006) { const c = (100 + 200 * R()) * cityHouseMul(S); S.chai = false; ev += c; S.joy += 15; q.push(() => moment("note", "老家拆迁", `老家的房子划进了拆迁范围，补偿款加安置房，分到约 ${Math.round(c)} 万。`)); }
        if (a > 40 && R() < 0.012) {
          const c = 20 + 40 * R(), own = Math.round(c * (S.urban ? 0.3 : 0.45) * (S.fam0 >= 5 ? 0.4 : 1)), fh = potUse(own * (S.src === "pro" ? Math.max(0.85, MEDC[S.fam0]) : MEDC[S.fam0])), self = own - fh;
          let msg = `查出大病，花了 ${f1(c)} 万，医保报销后自付 ${f1(own)} 万${fh >= 0.5 ? `，家里替你出了 ${f1(fh)} 万` : ""}`;
          // 大病扛不住时：先卖自购房凑钱（拿回净值约九成），不够就背债（月供逻辑自动让 money 变负）
          if (S.house && self >= 15 && S.money < self * 0.5) { const hv = S.house.P - S.house.P * 0.7 * S.house.left / 30; S.money += hv * 0.9; S.house = null; msg += `，卖掉房子凑了 ${Math.round(hv * 0.9)} 万`; S.joy = clamp(S.joy - 8); }
          ev -= self; S.hp -= 20 - S.Rf / 50 - (S.src === "pro" ? 4 : 0); // 专业人士家庭：找对医生、少走弯路 S.tags.add("ill"); // 家人照料，恢复快一点；家底厚的，家里替你出一部分
          log(msg + `${self >= 15 && S.money < -5 ? "，还欠下了一笔债" : ""}。`, "bad");
        }
        S.dy = inc - expense() - mort + ev; S.money += S.dy;
        // 兜底：钱上出了大窟窿，家底厚的家里会接住（五年一次）；创业失败的第一次，有钱人家几乎一定兜底
        if (S.money < -15 && S.famPot > 2 && !(S.rescCd > a) && R() < (S.sit === "boss" && !S.bailed ? Math.min(1, rescP() * 1.3) : rescP())) {
          const h = potUse(Math.min(-S.money, S.famPot * 0.4));
          if (h >= 1) {
            S.money += h; S.dy += h; S.rescCd = a + 5;
            if (S.sit === "boss" && !S.bailed) { S.bailed = 1; log(S.fam0 >= 5 ? `公司的窟窿 ${Math.round(h)} 万，家里一句话就填上了：“交学费了，再来。”` : `创业亏空，爸妈拿出 ${f1(h)} 万帮你堵上：“就这一次。”`, "warm"); }
            else log(`欠下的钱，爸妈拿出 ${f1(h)} 万先替你还上了。`, "warm");
          }
        }
        S.peak = Math.max(S.peak, S.money); S.low = Math.min(S.low, S.money);
        if (S.money < -20) {
          S.tags.add("debt"); S.hp -= 2; S.joy -= 4;
          if (!S.inDebt) { S.inDebt = 1; relAdd("Rw", -3); } // 欠债：每次陷进去，社会关系−3
          if (!S.seen.debt) { S.seen.debt = 1; log("负债超过 20 万，夜里睡不着。", "bad"); }
        } else S.inDebt = 0;
        S.hp = clamp(S.hp); S.joy = clamp(S.joy);
        // 买房时机：家里能帮首付的，存款没到 15 万也会早早被催着看房
        const aid = S.famPot > 0.5 ? Math.min(S.famPot * 0.5, 100) * HELP_P[S.fam] : 0;
        if (!S.house && !S.askH && a >= (aid >= 15 ? 24 : 26) && a <= 35 && S.money + aid >= 15) { S.askH = 1; q.push(chooseHouse); }
        if (!S.askI && a >= 28 && S.money >= 10) { S.askI = 1; q.push(chooseInvest); }
      }
      function chooseJob() {
        modal(`${S.age} 岁 · 失业之后`, "存款 " + f1(S.money) + " 万，日子还得过。", [
          ["降薪再就业", "收入打七折 · 同事圈子广，可能少降一些", () => { if (R() < 0.6 * (0.6 + S.Rw / 100) * (0.7 + 0.06 * tk())) { S.cut *= 0.85; S.joy -= 2; log("老同事帮忙引荐，降薪不多就再就业了。", "warm"); } else { S.cut *= 0.7; S.joy -= 4; log("降薪再就业，从头再来。"); } }],
          ["送外卖、跑网约车", "来钱快，风里雨里", () => { S.sit = "work"; S.dlv = 1; S.lvl = 0.6; S.cut = 1; S.hp -= 4; log("送起了外卖，晚上跑网约车。"); }],
          ["回老家", "花销小，收入也小", () => { S.sit = S.urban ? "work" : "farm"; S.dlv = 0; S.loc = S.urban ? "county" : "rural"; S.lvl = R() * 0.5; S.cut = 1; S.joy += 6; log("回了老家，重新开始。"); }],
          // 啃老：家底越厚越可能有这条退路
          S.age < 45 && S.famPot > 3 && R() < KEN[S.fam0] && ["回家啃老一年", "爸妈养着 · 面子挂不住 · 之后托关系再就业", () => {
            const c = potUse(Math.min(S.famPot * 0.3, expense() + (S.house ? S.house.pay : 0))); S.money += c; S.dlv = 0; S.cut = 1; S.joy -= 2; relAdd("Rf", -2);
            S.lvl = Math.min(1, S.lvl * 0.8 + NETP[S.fam0] * 0.1);
            log(S.fam0 >= 5 ? `在家歇了一年，爸妈替你付了 ${f1(c)} 万的开销，又托朋友给你安排了新位置。` : `搬回家住了一年，爸妈贴了 ${f1(c)} 万，饭桌上没人提工作的事。后来托亲戚找了份新工作。`);
          }],
        ].filter(Boolean));
      }
      function buy(P, t) {
        S.money -= P * 0.3; S.house = { P, pay: P * 0.065, left: 30 }; S.joy += 6;
        // 首付父母资助：概率与份额按家境（出身档位 + 现在的家底）
        if (S.famPot > 0.5 && R() < HELP_P[S.fam]) {
          const h = potUse(P * 0.3 * HELP_F[S.fam] * (0.7 + 0.6 * R()));
          if (h >= 0.5) { S.money += h; t += S.fam >= 5 ? `首付家里直接出了 ${Math.round(h)} 万。` : `爸妈拿出 ${f1(h)} 万帮你凑首付。`; }
        }
        if (S.money >= 0) return log(t);
        // 首付不够：家人朋友越亲，越借得到
        if (STORY.borrowOK(S)) log(t + "首付不够，向亲戚借了钱。");
        else { S.money -= 3; log(t + "亲戚手头都紧，没借到，只好办了高息贷款。", "bad"); }
      }
      function chooseHouse() {
        // 房价按所在城市房价均值（城市档 × 京沪系数）× 本人收入水平推算；回县城单独按县城均价
        const hm = pf("house"), at = S.loc, P = housePrice(S);
        const nm = at === "big" ? (hm > 1 ? "城区" : "大城市") : at === "county" ? "县城" : at === "rural" ? "老家乡镇" : S.city ? S.city.n : "城区";
        const cP = Math.round(HP_BASE[5] * (0.75 + 0.4 * R()));
        const homeName = S.city ? S.city.n : "老家";
        modal(`${S.age} 岁 · 买房`, `存款 ${f1(S.money)} 万 · ${nm}房价约 ${P} 万${hm > 1 && at === "big" ? ` · ${S.p.n}的房价，全国最难够得着` : ""}`, [
          ["买", `首付三成 ${Math.round(P * 0.3)} 万，30 年房贷，每年还 ${f1(P * 0.065)} 万`, () => buy(P, `在${nm}买了房，背上 30 年房贷。`)],
          ["继续租", at === "big" ? "每年房租 2.4 万" : "手里留着现金", () => log("决定继续租房。")],
          ["回县城买", `${homeName}下辖县城房价约 ${cP} 万，首付 ${Math.round(cP * 0.3)} 万，每年还 ${f1(cP * 0.065)} 万`, () => { if (S.sit === "farm" || (S.sit === "white" && S.loc === "big")) S.sit = "work"; S.loc = "county"; buy(cP, "回县城买了房。"); }],
        ]);
      }
      function chooseInvest() {
        modal(`${S.age} 岁 · 闲钱怎么放`, `存款 ${f1(S.money)} 万`, [
          ["炒股", "两成存款进股市，牛熊各 ±25%", () => { S.inv = "stock"; log("开了股票账户。"); }],
          ["买 P2P 理财", "年化 8%，偶尔暴雷", () => { S.inv = "p2p"; log("把两成存款放进了 P2P。"); }],
          ["存银行", "稳稳当当", () => log("钱都存在银行。")],
        ]);
      }
      // 半点累计，避免取整吞掉小数；up() 让正向增益走同一套边际递减
      function add(k, v) { const r = k + "r"; S[r] = (S[r] || 0) + v; const w = Math.trunc(S[r]); S[r] -= w; S[k] = clamp(S[k] + w); }
      const up = (k, v) => add(k, STORY.gain(k, v, S[k]));
      const FAMF = (f) => f === "家人朋友" || f === "陪老伴";
      // 离乡：一生只算一次，老朋友圈子散了
      function leave() { if (!S.seen.away) { S.seen.away = 1; relAdd("Rp", -10); log("离开家乡，和老朋友慢慢断了联系。"); } }
      // 人情 = 家人 Rf + 朋友 Rp + 同事社会 Rw 加权；三圈存小数，显示取整
      const RBASE = { Rf: 55, Rp: 45, Rw: 40 }, SOC_F = 1.5, SOC_P = 1.8, SOC_W = 0.8;
      function relW(a) {
        if (a < 18) return [0.6, 0.4, 0];
        if (a >= 60) return [0.5, 0.4, 0.1];
        return S.jobNow ? [0.35, 0.35, 0.3] : [0.5, 0.5, 0]; // 没工作的年份：同事那份平分给家人和朋友
      }
      function relSync() { const [wf, wp, ww] = relW(S.age); S.rel = clamp(wf * S.Rf + wp * S.Rp + ww * S.Rw); }
      // 正向增益越高越难涨：× max(0.15, (100 − 当前)/60)
      const gainR = (k, v) => (v > 0 ? v * Math.max(0.15, (100 - S[k]) / 60) : v);
      function relAdd(k, v) {
        if (!v || (k === "Rw" && !S.hasJob)) return;
        S[k] = Math.max(0, Math.min(100, S[k] + gainR(k, v))); relSync();
      }
      const inSchool = (a) => a >= 6 && (a <= 15 || (a <= 18 && (S.track === "high" || S.track === "voc")) || student());
      // 人情与丧亲：每年在故事和钱之后结算
      function grow(a, f, x) {
        const t = S.tags, job = a >= 16 && a < 60 && !student() && (a >= 18 || S.track === "work");
        if (job && !S.hasJob) { S.hasJob = 1; S.Rw = 35; }
        S.jobNow = job && !t.has("layoff");
        // 回落到基线 7%/年；退休后同事圈每年 ×0.75，失业减半
        S.Rf += (RBASE.Rf - S.Rf) * 0.07; S.Rp += (RBASE.Rp - S.Rp) * 0.07;
        if (S.hasJob) S.Rw = a >= 60 ? S.Rw * 0.75 : S.Rw + (RBASE.Rw - S.Rw) * 0.07;
        if (t.has("layoff")) S.Rw *= 0.5;
        // 天生合群程度 + 重心
        relAdd("Rf", SOC_F * S.soc); relAdd("Rp", SOC_P * S.soc); relAdd("Rw", SOC_W * S.soc);
        relAdd("Rf", x.Rf); relAdd("Rp", x.Rp); relAdd("Rw", x.Rw);
        // 家人：常年在外
        if (a >= 18 && a < 60 && (S.loc === "big" || (S.seen.away && S.loc === "prov"))) {
          relAdd("Rf", -1);
          if (!S.seen.farR) { S.seen.farR = 1; log("常年在外，和家里的电话越来越短。"); }
        }
        // 朋友：毕业、带娃、年老、太卷
        const sch = inSchool(a);
        if (S.wasSch && !sch) { relAdd("Rp", -8); log("毕业了，同学们各奔东西。"); }
        S.wasSch = sch;
        if (S.wed && S.kids.length && a - S.kids[0] < 5) relAdd("Rp", -0.8);
        if (a >= 70) relAdd("Rp", -1);
        if (S.juan >= 4) { relAdd("Rp", -1); if (!S.seen.juanR) { S.seen.juanR = 1; log("忙得顾不上朋友，聚会一推再推。"); } }
        // 丧亲之痛 G：每年 ×0.65，朋友多、陪家人时消得更快
        if (S.G) { S.G *= 0.65 * (S.Rp >= 55 ? 0.75 : 1) * (FAMF(f) ? 0.8 : 1); if (S.G < 0.5) S.G = 0; }
        if (S.loss) {
          const care = S.F.caredParent || S.F.momCare;
          const base = { 祖辈: S.F.lb ? 20 : 8, 父亲: care ? 18 : 15, 母亲: care ? 18 : 15, 配偶: 25, 子女: 35 }[S.loss] || 15;
          S.G = (S.G || 0) + base * (0.6 + S.Rf / 100);
          relSync();
          if (S.rel >= 60) log("老同学们轮流来看你。", "warm");
          else if (S.rel < 30) { S.joy = clamp(S.joy - 5); log("葬礼上来的人不多。", "bad"); }
        }
        if (S.G > 5) { S.joy = clamp(S.joy - 0.6 * S.G); add("hp", -0.1 * S.G); }
        // 抑郁：悲痛深、身边人少
        if (S.G > 15 && S.rel < 30 && !(S.depUntil > a) && R() < 0.25) {
          S.depUntil = a + 2; S.dep = (S.dep || 0) + 1;
          log(S.soft ? "这一年，心里很沉。" : "你整夜睡不着，白天什么都提不起劲。医生说，这可能是抑郁。全国心理援助热线 12356。", "bad");
          Q.push(() => modal(`${a} 岁 · 心里的雾`, S.soft ? "要不要找人帮帮忙？" : "幸福最多到 40，要持续两年。", [
            ["去看医生", "低落的时间缩短一半", () => { S.depUntil = S.age + 1; log(S.soft ? "你去看了医生。" : "你去了医院，开始按时吃药、每周复诊。", "warm"); }],
            ["自己扛着", "幸福上限 40，持续两年", () => log("你告诉自己，熬一熬就过去了。")],
          ]));
        }
        // 心情差：三个圈子都变淡，除非老朋友来电
        const md = moodOf();
        if (md === "沮丧" || md === "悲伤") {
          if (S.Rp >= 55 && R() < 0.4) { S.joy = clamp(S.joy + 3); log("老朋友突然打来电话，说就想听听你的声音。", "warm"); }
          else { S.Rf = Math.max(0, S.Rf - 1); S.Rp = Math.max(0, S.Rp - 1); if (S.hasJob) S.Rw = Math.max(0, S.Rw - 1); }
        }
        ["Rf", "Rp", "Rw"].forEach((k) => (S[k] = Math.max(0, Math.min(100, S[k]))));
        relSync();
        if (S.rel < 30) { S.joy = clamp(S.joy - 2); add("hp", -0.5); }
        if (S.depUntil > a) S.joy = Math.min(S.joy, 40);
      }
      // 知识 = 底子 Kb（上学攒下的）+ 活知识 Ka（在用、在学的）；S.iq = 0.45·Kb + 0.55·Ka
      const AGEL = (a) => (a <= 12 ? 1.2 : a <= 18 ? 1.1 : a <= 25 ? 1 : a <= 40 ? 0.85 : a <= 55 ? 0.7 : a <= 70 ? 0.55 : 0.4);
      const MOODL = { 温馨: 1.1, 浪漫: 1, 平淡: 1, 沮丧: 0.7, 悲伤: 0.5 };
      const STUDY = (f) => f === "学习" || f === "自我提升" || f === "老年大学";
      function gainK(part, base) {
        if (!(base > 0)) return base || 0;
        const fl = S.apt >= 1.15 ? 0.35 : 0.15;
        // 丧亲之痛 G>5 时心情系数取 0.5（只算一次）
        return base * Math.pow(S.apt, 4.5) * AGEL(S.age) * (S.G > 5 ? 0.5 : MOODL[moodOf()] || 1) * (S.hp < 40 ? 0.7 : 1) * Math.max(fl, (100 - S[part]) / 70);
      }
      function kSync() { S.iq = Math.round(0.45 * S.Kb + 0.55 * S.Ka); }
      // 小数部分直接留在 Kb/Ka 里，不会被取整吞掉
      function kAdd(part, v) { S[part] = Math.max(0, Math.min(100, S[part] + v)); if (part === "Kb") S.KbPeak = Math.max(S.KbPeak, S.Kb); kSync(); }
      const kUp = (part, base) => kAdd(part, gainK(part, base));
      // 故事里的知识：正向走边际递减（上学年纪进底子），负向直接扣活知识
      const kfx = (v) => (v > 0 ? kUp(S.age < 23 ? "Kb" : "Ka", v) : kAdd("Ka", v));
      function brainU(a) {
        if (a < 18 || a >= 60 || student() || S.tags.has("layoff")) return 0;
        return { boss: 0.7, white: 0.6, gov: 0.4, work: S.dlv ? 0.1 : 0.2, farm: 0.15 }[S.sit] || 0;
      }
      function know(a, f) {
        const t = S.tags, key = S.school === "key" ? 1.2 : 1;
        // 上学：七成进底子，三成进活知识
        let sc = 0;
        if (a >= 6 && a <= 12) sc = 2;
        else if (a >= 13 && a <= 15) sc = 2 * key;
        else if (a >= 16 && a <= 18) sc = S.track === "high" ? 3 * key : S.track === "voc" ? 2 : 0;
        else if (a >= 19 && a <= 22 && student() && S.edu > 1 && !(S.uni === "专科" && a > 21)) sc = 3.5 * (S.uni === "C9" || S.uni === "985" ? 1.3 : S.uni === "专科" ? 0.8 : 1);
        // 家庭的底子系数（18 岁前）：困难 0.9 … 高知 1.15
        if (sc && a <= 18) sc *= Math.max(S.parEdu === 3 ? 1.15 : 0, KNOWB[S.fam]) * pf("iq");
        if (sc) { kUp("Kb", sc * 0.7 * 1.3); kUp("Ka", sc * 0.3); }
        // 毕业那年的底子加成：名校底子更厚；职校没有底子加成，但多一门手艺（活知识）
        const KB0 = { C9: 8, "985": 6, "211": 4, 普通本科: 2 };
        if (a === 22 && S.track === "high" && KB0[S.uni]) kAdd("Kb", KB0[S.uni]);
        if (a === 18 && S.track === "voc") kAdd("Ka", 3);
        // 重心
        if (f === "兴趣") { S.hobbyY = (S.hobbyY || 0) + 1; if (a <= 17 && S.hobbyY >= 3) S.reader = 1; }
        if (f === "老年大学") S.oldUni = 1;
        if (f === "自我提升") S.selfUp = a;
        const fk = { 学习: 4, 自我提升: 4, 老年大学: 3, 兴趣: 1, 均衡: 0.5, 帮家里: -1 }[f] || 0;
        // 上学年纪的“学习”一半进底子（和课堂同属学校的事）
        if (f === "学习" && a < 18) { kUp("Kb", fk / 2); kUp("Ka", fk / 2); }
        else fk > 0 ? kUp("Ka", fk) : fk < 0 && kAdd("Ka", fk);
        if (S.reader) kUp("Ka", 0.5);
        // 工作用脑
        const u = brainU(a);
        if (u) kUp("Ka", u);
        // 遗忘：只忘活知识；底子成年后慢慢褪，但不低于巅峰的六成
        const fb = a < 25 ? 0 : a <= 35 ? 0.5 : a <= 50 ? 1 : a <= 65 ? 1.5 : 2.2;
        // 剩得越少忘得越慢（Ka 50 以下按比例减缓），晚年不会一下忘光
        if (fb) kAdd("Ka", -fb * Math.max(0, 1 - u - (STUDY(f) ? 0.5 : 0)) * Math.min(1, S.Ka / 50));
        if (a >= 23) { S.Kb = Math.max(0.6 * S.KbPeak, S.Kb - (0.1 + 0.2 * R())); kSync(); }
        // 冲击
        if (S.sit === "white" && a >= 35 && a < 60 && !t.has("layoff")) {
          const p = 0.06 * (S.selfUp === a ? 0.3 : S.selfUp != null && a - S.selfUp <= 3 ? 1 : 2);
          if (R() < p) { kAdd("Ka", -(8 + 7 * R())); log("新来的实习生用 AI 十分钟做完你一天的活。", "bad"); }
        }
        if (S.kids.some((k) => a - k >= 10 && a - k <= 15)) {
          if (R() < 0.25 * (1 - S.Kb / 100) * 1.5) { kAdd("Ka", -3); S.joy = clamp(S.joy - 2); log("孩子的一道数学题，你看了二十分钟。", "bad"); }
          else if (S.Kb >= 70 && R() < 0.15) { relAdd("Rf", 2); log("你给孩子讲明白了那道题。", "warm"); }
        }
        if (t.has("ill")) kAdd("Ka", -2);
        if (S.loss) kAdd("Ka", -(1 + 2 * R()));
        if (a === 65 && !S.oldUni && R() < 0.3) { kAdd("Ka", -4); log("挂号要扫码，你在医院门口站了半小时。", "bad"); }
        if (a >= 75) {
          if (S.cog) kAdd("Ka", -3);
          if (R() < 0.03 * (S.hp < 50 ? 2 : 1) * (S.iq < 40 ? 1.5 : 1) * (S.rel < 30 ? 2 : 1)) {
            S.cog = (S.cog || 0) + 1;
            if (S.cog === 1) log("你开始记不住刚说过的话，钥匙一天要找三回。", "bad");
            else if (S.cog === 3) { S.tags.add("ill"); log("医生看了片子，说是阿尔茨海默病。你点点头，转身又问了一遍医生姓什么。", "bad"); }
          }
        }
        kSync();
      }
      const tr3 = () => (S.track === "high" ? 3 : S.track === "voc" ? 1.5 : 0);
      // 家庭背景带来的年度事件：都只是概率
      function famYear(a) {
        const t = S.fam;
        // 家道中落：做生意的家庭每十年约 5%；第 5 级及以上掉两级，第 2–4 级掉一级
        if (S.biz && a < 60 && t >= 1 && R() < 0.005) {
          S.fam = t >= 4 ? t - 2 : t - 1; S.dec = decOf(S.fam); S.famPot *= 0.35; S.joy = clamp(S.joy - 8); S.tags.add("sad");
          if (S.heir) S.cut *= 0.5;
          log(`家里的生意出了大窟窿，${a < 18 ? "爸妈卖了车，搬进了小一点的房子" : S.heir ? "你接手的厂子一夜之间背上了债" : "父母一夜之间背上了债"}。家境从「${famLabel(S, t)}」掉到了「${famLabel(S)}」。`, "bad");
        }
        // 高知家庭鸡娃：知识+ 幸福−
        if (S.parEdu === 3 && a >= 6 && a <= 15 && !(S.jwCd > a) && R() < 0.3) {
          S.jwCd = a + 3; S.joy = clamp(S.joy - 4); kUp("Kb", 2);
          log(rnd(["周末排满了奥数、英语和钢琴，你在去补习班的车上睡着了。", "爸妈拿着别人家孩子的竞赛证书，一页页翻给你看。", "期末考了第三名，妈妈问：“第一名是谁？”"]), "bad");
        }
        // 困难、拮据家庭懂事早：家人+ 幸福−
        if (t <= 1 && a >= 8 && a <= 16 && !(S.dsCd > a) && R() < [0.3, 0.08][t]) {
          S.dsCd = a + 4; relAdd("Rf", 3); S.joy = clamp(S.joy - 3);
          log(rnd(["放学先去菜市场捡剩菜叶，再回家写作业。", "春游要交五十块，你没跟家里说，那天说自己肚子疼。", "你学会了做饭，踩着小板凳给下地回来的爸妈热饭。", "新鞋穿到第三年，脚趾顶破了也没说。"]));
        }
        // 补课：家里出钱请一对一、报辅导班（底子+）
        if (a >= 8 && a <= 17 && S.track !== "work" && !(S.tuCd > a) && R() < TUTOR[t]) {
          S.tuCd = a + 3; kUp("Kb", t >= 3 ? 2 : 1.5); S.famPot = Math.max(0, S.famPot - (t >= 5 ? 5 : t >= 3 ? 2 : 0.6));
          if (!S.seen.tutor) { S.seen.tutor = 1; log(t >= 5 ? "家里请了名校出身的家教，每周三次一对一。" : t >= 3 ? "爸妈给你报了两个辅导班，周末排得满满的，一节课好几百。" : "爸妈咬牙给你报了一个暑假辅导班。"); }
        }
        // 困难、拮据家庭的窟窿：修房、看病、欠账，隔几年就来一次（18–50 岁）
        if (S.fam0 <= 1 && a >= 18 && a <= 50 && !(S.crCd > a) && R() < [0.07, 0.012][S.fam0]) {
          const c = 1 + 2 * R(); S.money -= c; S.crCd = a + 3; S.joy = clamp(S.joy - 2);
          log(rnd([`老家的房子漏雨塌了半面墙，你寄回去 ${f1(c)} 万。`, `爸爸干活摔伤了腿，没有保险，医药费你出了 ${f1(c)} 万。`, `家里早年欠的账有人上门来要，你替爸妈还了 ${f1(c)} 万。`]), "bad");
        }
        // 早早打工的压力：第 1–2 级家庭读高中 / 职校时，家里可能供不起
        if (t <= 1 && (a === 16 || a === 17) && (S.track === "high" || S.track === "voc") && !S.seen.dropAsk && R() < DROP[t]) {
          S.seen.dropAsk = 1;
          Q.push(() => modal(`${a} 岁 · 家里的难处`, t === 0 ? "爸爸在工地上伤了腰，家里断了收入。妈妈在灶台前叹气：“要不……你先出去挣两年？”" : "弟弟妹妹也要上学，家里的钱实在转不开了。", [
            ["退学打工", "早点挣钱养家 · 学历停在初中", () => { S.track = "work"; S.edu = 0.85; S.tierK = 0; S.school = ""; S.loc = "prov"; S.joy -= 6; relAdd("Rf", 3); leave(); goOut(); log(S.migr ? "你把课本留给了表弟，跟着老乡去了南方的电子厂。" : "你把课本留给了表弟，进了城边的电子厂。"); }],
            ["咬牙读下去", "幸福− 健康− · 寒暑假都去打零工", () => { S.joy -= 6; S.hp -= 3; kAdd("Kb", -2); log("你白天上课，周末去饭馆洗碗，学费总算一点点凑齐了。"); }],
          ]));
        }
        // 赡养：困难、偏下家庭的父母没什么积蓄，每月要往家里寄钱
        if (S.fam0 <= 1 && a >= 30 && a < 60 && !S.inh && R() < [0.55, 0.21][S.fam0]) {
          const c = 0.6 + 0.9 * R(); S.money -= c;
          if (!S.seen.supp) { S.seen.supp = 1; log("爸妈没有退休金，你每个月往家里寄钱，一年下来一万多。"); }
        }
        // 家里给房：婚房或投资房，租金归你（可能带着没还完的贷款）
        if (GIFT_P[S.fam0] && a >= 25 && a <= 34 && !S.famProp && S.famPot > 30 && R() < 1 - Math.pow(1 - GIFT_P[S.fam0], 0.1)) {
          const v = Math.min(S.famPot * 0.6, GIFT_V[S.fam0] * (0.7 + 0.6 * R()) * cityHouseMul(S)); S.famPot -= v; S.famProp = v;
          if (R() < 0.18) { const d = v * (0.2 + 0.4 * R()); S.famPropDebt = d; log(`爸妈把房子过户给你时，还剩 ${Math.round(d)} 万贷款没还完，得你接着还。`, "plain"); }
          log(S.fam0 >= 5 ? `家里在市中心给你全款买了一套房，约 ${Math.round(v)} 万，租出去，租金归你。` : `爸妈拿出大半辈子的积蓄，给你全款买了一套约 ${Math.round(v)} 万的小房子，先租出去。`, "warm");
        }
        // 爸妈帮忙带娃：家境不差的，孩子小的时候父母搭把手，省下保姆钱（一生一次）
        if (S.fam0 >= 3 && !S.inh && !S.seen.grandHelp && S.kids.length && a >= 26 && a <= 50 && S.kids.some((k) => a - k <= 6) && R() < 0.5) {
          S.seen.grandHelp = 1; const sv = S.fam0 >= 5 ? 1.5 : 0.8; S.money += sv;
          S.joy = clamp(S.joy + 4); relAdd("Rf", 5); S.hp = clamp(S.hp + 2);
          log(S.fam0 >= 5 ? `孩子刚断奶，爸妈就从老家过来了。白天他们带，晚上你带，省下了一年 ${Math.round(sv)} 万的保姆钱。` : `孩子小，爸妈常来搭把手。你加班的日子，他们把孩子接去住了两天，你心里踏实了很多。`, "warm");
        }
        // 父母退休金：中上家庭的父母退休金不错，逢年过节还补贴你们；高档位给得多
        if (S.fam0 >= 4 && !S.inh && a >= 35 && a < 60 && !(S.rtCd > a) && R() < 0.3) {
          S.rtCd = a + 4;
          const g = S.fam0 >= 6 ? 1.5 + 2 * R() : 0.4 + R();
          S.money += g;
          log(S.fam0 >= 6 ? `爸妈退休金高，年节红包从来不少。这一年，他们又补贴了你们 ${f1(g)} 万。` : `爸妈都有退休金，不用你养。逢年过节，他们还总往你卡里打钱，一年下来也有 ${f1(g)} 万。`, "warm");
        }
        // 富二代挥霍
        if (t >= 5 && a >= 18 && a <= 30 && !S.seen.splurge && R() < 0.12) {
          S.seen.splurge = 1;
          Q.push(() => modal(`${a} 岁 · 富二代的圈子`, "朋友约你去澳门玩几天，顺便看看新出的跑车。", [
            ["去，人生得意须尽欢", "幸福+ 健康− · 钱会花得很快", () => { const l = 20 + 0.4 * Math.max(0, S.money); S.money -= l; S.joy += 8; S.hp -= 3; log(`跑车、夜店、包机，一年花掉 ${Math.round(l)} 万。`, "bad"); }],
            ["收心，做点正事", "知识+ · 那群朋友会疏远", () => { kUp("Ka", 3); relAdd("Rp", -3); log("你推掉了邀约，把那周拿来读完了一摞行业报告。"); }],
          ]));
        }
        srcYear(a, t);
      }
      // ===== 家底来源与顶层的人生质感（D8 及以上）=====
      const HEIR_M = [0.1, 0.15, 0.25, 0.4, 0.6, 0.8, 1];
      function fallFam(why) {
        const t = S.fam; if (t < 1) return;
        S.fam = t >= 4 ? t - 2 : t - 1; S.dec = decOf(S.fam); S.famPot *= 0.35; S.joy = clamp(S.joy - 8); S.tags.add("sad");
        if (S.heir) S.cut *= 0.5;
        log(`${why}家境从「${famLabel(S, t)}」掉到了「${famLabel(S)}」。`, "bad");
      }
      function srcYear(a, t) {
        const s = S.src, g = S.srcG, adult = a >= 18 && !student();
        if (!s && S.fam0 < 3) return;
        // 企业主：生意有周期，扩张、债务危机，危机里有四分之一会家道中落
        if (s === "biz" && S.biz && a < 65 && !(S.bcCd > a) && S.fam >= S.fam0 - 1 && R() < 0.05) {
          S.bcCd = a + 4; const what = S.srcSub.replace(/^.*·/, "");
          if (R() < 0.6) { S.famPot *= 1.5; if (S.heir) S.cut *= 1.15; log(rnd([`家里的${what}又开了一家分店，爸爸请全家吃了顿大餐。`, `家里的${what}接了个大单，扩了一倍的人。`, `家里的${what}拿到了一笔融资，爸妈的朋友圈里全是剪彩照片。`]), "warm"); }
          else if (R() < 0.9) { S.famPot *= 0.65; S.joy = clamp(S.joy - 4); if (S.heir) S.cut *= 0.85; log(rnd(["下游客户拖款半年，家里的生意资金链绷得很紧，爸爸抵押了房子。", "银行抽贷，家里的厂子差点发不出工资。", "一笔担保出了事，爸妈替别人背了一身债。"]), "bad"); }
          else fallFam(rnd(["债务危机没扛过去，厂子停产、房子查封。", "生意的窟窿越补越大，最后宣告破产。"]));
        }
        // 职业投资：家里的钱跟着行情大起大落
        if (s === "inv" && a < 70 && !(S.ivCd > a) && R() < 0.08) {
          S.ivCd = a + 3;
          if (R() < 0.5) { S.famPot *= 1.5; log(rnd(["牛市里爸爸重仓的股票翻了倍，家里换了车。", "家里早年买的几套房涨了一倍。"]), "warm"); }
          else if (R() < 0.9) { S.famPot *= 0.55; S.joy = clamp(S.joy - 3); log(rnd(["股灾，爸爸加了杠杆，家里的钱一个月缩水一半。", "房价下跌，家里的几套房怎么也卖不掉。"]), "bad"); }
          else fallFam("爸爸爆仓了，家里多年的积蓄一夜清零。");
        }
        // 房二代：拆迁暴富、婚房现成、容易躺平
        if (s === "fang") {
          if (!S.seen.cq && a >= 3 && a <= 50 && R() < 0.01) {
            S.seen.cq = 1; const v = [100, 150, 300, 500, 800, 1500, 3000][g] * (0.6 + 0.8 * R());
            if (adult) { S.money += v * 0.4; S.famPot += v * 0.6; } else S.famPot += v;
            S.joy = clamp(S.joy + 10);
            Q.push(() => moment("note", "家里拆迁", `家里的楼划进了拆迁范围，补偿款加安置房约 ${Math.round(v)} 万。${adult ? `爸妈分给你 ${Math.round(v * 0.4)} 万。` : "爸妈说，这是给你攒的。"}`));
          }
          if (!S.house && !S.seen.fh && a >= 22 && a <= 30 && R() < 0.35) {
            S.seen.fh = 1; S.askH = 1; const P = [80, 120, 200, 300, 500, 800, 1500][g] * (0.8 + 0.4 * R()) * cityHouseMul(S);
            S.house = { P, pay: 0, left: 0 }; S.famPot = Math.max(0, S.famPot - P * 0.3);
            log(`爸妈把家里一套约 ${Math.round(P)} 万的房子过户给你：“以后结婚就住这儿。”`, "warm");
          }
          if (adult && a >= 22 && a <= 35 && !S.seen.tp && S.sit !== "boss" && R() < 0.08) {
            S.seen.tp = 1;
            Q.push(() => modal(`${a} 岁 · 收租也够花`, `家里每年的房租分你约 ${f1(S.rent)} 万，上班的钱还不如房租。`, [
              ["躺平", "收入−40% · 幸福+ · 斗志会慢慢没了", () => { S.cut *= 0.6; S.joy += 8; S.lvl *= 0.8; log("你辞了工作，每天睡到中午，下午去收租、喝茶。"); }],
              ["接着上班", "房租当零花 · 人生自己挣", () => { kUp("Ka", 2); log("你还是每天去上班：“总不能一辈子靠爸妈的楼。”"); }],
            ]));
          }
        }
        // 高管家庭：国际学校、鸡娃、大厂实习
        if (a === 6 && (s === "exec" && g >= 1 || s === "biz" && g >= 3 || t >= 5) && R() < (s === "exec" ? 0.55 : 0.3)) {
          S.intl = 1; S.famPot = Math.max(0, S.famPot - (t >= 5 ? 30 : 15)); kUp("Ka", 2);
          log(rnd(["你上了一所国际学校，一年学费二十多万，同学的爸妈不是高管就是老板。", "你进了双语国际学校，三年级就开始上 AP 预备课。"]));
        }
        if (s === "exec" && S.parEdu !== 3 && a >= 6 && a <= 15 && !(S.jwCd > a) && R() < 0.3) {
          S.jwCd = a + 3; S.joy = clamp(S.joy - 4); kUp("Kb", 2);
          log(rnd(["妈妈的日程表比公司的还满：周一英语、周三编程、周六马术。", "爸爸在饭桌上问你的“年度目标”，像在开季度会。", "同学都在考 KET、PET，妈妈给你报了三个班。"]), "bad");
        }
        if (s === "exec" && a === 21 && S.track === "high" && !S.seen.intern) {
          S.seen.intern = 1; S.lvl = Math.min(1, S.lvl + 0.08); relAdd("Rp", 2);
          log(rnd(["爸爸的老同事帮你安排了一份投行的暑期实习。", "妈妈推了一份外企的实习内推，简历上多了一行亮眼的经历。"]), "warm");
        }
        // 干部家庭：单位里都认识你爸
        if (s === "cadre" && a === 24 && !S.seen.cadreRw) { S.seen.cadreRw = 1; relAdd("Rw", 5); log("单位里不少叔叔阿姨认识你爸，饭局上总有人照应你。", "warm"); }
        // 专业人士家庭：学习底子
        if (s === "pro" && a >= 8 && a <= 16 && !(S.proCd > a) && R() < 0.25) { S.proCd = a + 4; kUp("Kb", 1.5); log(rnd(["爸爸书房里的书，你一本本翻过去。", "妈妈带你去医院实验室参观，你第一次看见显微镜下的细胞。", "饭桌上的辩论，你从小就插得上嘴。"])); }
        // —— 顶层的稀有经历 ——
        const top = S.top;
        // 出国读硕士（毕业那年）
        if (a === 22 && S.track === "high" && tk() >= 3 && !S.abroad && !S.ky && (S.fam >= 4 || (S.fam === 3 && g === 2)) && R() < [0.08, 0.18, 0.3, 0.35, 0.45][Math.min(4, Math.max(0, top) + (s === "exec" ? 1 : 0))]) {
          const c = potUse(t >= 5 ? 80 : 50); S.ky = 1; S.tierK = Math.min(7, (S.tierK || 0) + 1); S.edu = Math.max(S.edu, 1.6); S.abroadM = 1; leave();
          log(`家里出了约 ${Math.round(c)} 万，送你去${rnd(["伦敦", "香港", "新加坡", "纽约"])}读了一年硕士。`, "big");
        }
        // 家族信托：第 6 级及以上，一部分家底锁进信托，每年分红，家道中落也动不了
        if (t >= 5 && a >= 25 && a <= 50 && !S.trust && R() < 0.03 * Math.min(4, t - 4)) {
          const v = Math.min(S.famPot * 0.3, [300, 1000, 5000, 20000, 50000][t - 5]); S.famPot -= v; S.trust = v * 0.04;
          log(`爸妈请律师设了家族信托，你每年能领约 ${Math.round(S.trust)} 万分红，不管家里生意怎样。`, "big");
        }
        // 联姻相亲
        if (t >= 5 && a >= 24 && a <= 32 && !S.wed && !S.seen.ly && R() < 0.06) {
          S.seen.ly = 1; const who = rnd(["做地产的", "开上市公司的", "做外贸起家的", "家里有矿的"]);
          Q.push(() => modal(`${a} 岁 · 门当户对`, `妈妈安排了一顿饭，对方家里是${who}，“两家知根知底。”`, [
            ["去见见", "家人+ · 未必有感情", () => { relAdd("Rf", 3); S.joy -= 2; log(rnd(["饭吃得很客气，双方父母聊得比你们俩多。后来没了下文。", "你们加了微信，聊了几次股票和高尔夫，然后都不说话了。"])); }],
            ["不去", "家人− · 自己的人自己找", () => { relAdd("Rf", -3); S.joy += 2; log("你说不想被安排。妈妈在电话里叹了好长一口气。"); }],
          ]));
        }
        // 被骗投资：有钱人更容易被盯上
        if ((S.fam0 >= 4 || (S.fam0 === 3 && g === 2)) && adult && a >= 28 && a <= 65 && !S.seen.scamI && R() < 0.012 * (1 + top)) {
          S.seen.scamI = 1; const l = Math.max(5, 0.3 * Math.max(0, S.money) + 0.1 * (S.famCap || 0)); S.money -= l; S.joy = clamp(S.joy - 8);
          log(rnd([`朋友拉你投了一个“稳赚”的私募项目，${Math.round(l)} 万打了水漂，老板跑路了。`, `一个饭局上认识的“大师”带你投区块链，${Math.round(l)} 万再也没回来。`]), "bad");
        }
        // 企业主：接班 / 自己闯 / 卖掉（22–28 岁，生意还在）
        if (s === "biz" && !S.heir && !S.seen.heirAsk && a >= 23 && a <= 28 && S.fam >= S.fam0 - 1 && R() < 0.25) {
          S.seen.heirAsk = 1; const what = S.srcSub.replace(/^.*·/, ""), big = g >= 2;
          Q.push(() => modal(`${a} 岁 · 家里的${what}`, big ? `父亲把你叫进书房：“${what}做了三十年，总要有人接。”` : `爸爸腰不好了：“这摊生意，你接不接？”`, [
            ["接班", big ? "年入几十万到上百万 · 很累 · 人生和企业绑在一起" : "收入跟着生意走 · 起早贪黑", () => { S.heir = 1; S.heirM = HEIR_M[g]; S.sit = "white"; S.loc = "prov"; S.cut = 1; S.dlv = 0; S.hp -= 3; S.juan = (S.juan || 0) + 1; log(big ? "你搬进了父亲隔壁的办公室。第一次在董事会上发言，手心全是汗。" : `你接下了家里的${what}，每天第一个开门、最后一个关灯。`, "big"); }],
            ["自己闯", "家里会失望 · 你会更自在", () => { relAdd("Rf", -4); S.joy += 4; log("你说想走自己的路。父亲沉默了很久，最后说：“也好，别后悔。”"); }],
            ["卖掉", "落袋为安 · 一大笔钱 · 家业就此结束", () => { const v = potUse(S.famPot * 0.5); S.money += v; S.famCap = (S.famCap || 0) + v; S.biz = false; relAdd("Rf", -2); log(`家里把${what}卖了，你分到 ${v >= 100 ? Math.round(v) : f1(v)} 万。爸爸签完字，一个人在车里坐了很久。`, "big"); }],
          ]));
        }
      }
      // ===== 地方特色：风物小事 + 几件看省份的事 =====
      // 外出务工：离开本省去打工（广东、北京、上海本身就是打工目的地，在本省打工不算）
      const goOut = () => { if (!pf("dest", 0) && !S.migr) S.migr = S.age; };
      const OUT_TO = { 河南: "北京的工地", 四川: "东莞的电子厂", 重庆: "东莞的电子厂", 安徽: "上海的工地", 江西: "广东的鞋厂", 湖南: "深圳的工厂", 贵州: "广东的工厂", 广西: "广东的工厂", 辽宁: "深圳", 吉林: "海南和深圳", 黑龙江: "海南和深圳" };
      const NE_T = [[6, 14, "爷爷总说起九十年代厂子“下岗”那年，说完就不吭声了。"], [16, 45, "冬天去澡堂子搓澡，出来撸串，铁签子在炭火上滋滋响。"], [22, 40, "同学群里的人一个个去了南方，老家的街上越来越冷清。"]];
      const WEST_T = [[16, 17, "高考报名时，老师提醒你：边疆地区有加分政策，别忘了填。"], [20, 60, "这里物价不高，一碗面十来块，日子过得不紧巴。"]];
      const COAL_T = [[8, 16, "爸爸那一辈好多人在矿上干过，说起井下就摇头。"]];
      const PTXT = {
        山东: [[6, 14, "过年走亲戚，磕头、坐席都有规矩，长辈不动筷子，小孩不能先吃。"], [10, 17, "学校组织去曲阜三孔研学，你在孔庙门口背了一遍《论语》。"], [24, 35, "同学群里，一半的人在晒“上岸”的公示截图。"]],
        浙江: [[8, 16, "放学后去家里的小作坊帮忙贴标签，妈妈说这叫“从小学做生意”。"], [20, 45, "同学聚会，一半的人在谈生意：义乌的小商品、温州的鞋、直播带货的流量。"]],
        江苏: [[12, 17, "一模、二模、三模，再加上周练，江苏的卷子做不完。"], [18, 40, "镇上的民营厂一家挨一家，做纺织的、做电机的，招工广告贴满了公交站。"]],
        广东: [[5, 14, "周末跟着阿公阿嫲去饮早茶，一笼虾饺、一笼凤爪，一坐就是一上午。"], [8, 40, "清明回乡拜山，祠堂里摆满了宗亲，族谱上有你的名字。"], [20, 50, "妈妈又煲了一锅老火汤，在电话里叮嘱你：“饮多碗汤啊。”"]],
        福建: [[6, 14, "祖厝里挂着下南洋的太公的照片，阿嬷说他当年是坐船去的马来亚。"], [10, 40, "元宵游神，整个宗族的人都回来了，鞭炮从早响到晚。"]],
        河南: [[12, 17, "班主任说：“咱河南考生多，你们得比别人多考二十分。”"], [6, 14, "过年时村里的年轻人都回来了，初六一过，村口又只剩老人和孩子。"]],
        安徽: [[6, 14, "村里的大人们大多在江浙沪打工，过年才回来几天。"]],
        江西: [[18, 30, "同村的哥哥结婚，彩礼的数目在村里传了好几个月。"], [6, 14, "村里不少大人在广东打工，过年带回一箱箱腊肠。"]],
        四川: [[8, 16, "楼下的茶馆里，麻将声从早响到晚。"], [18, 50, "周末和朋友去吃火锅，牛油锅底红彤彤，一顿能吃三个小时。"]],
        重庆: [[8, 16, "楼下的茶馆里，麻将声从早响到晚。"], [18, 50, "周末和朋友去吃火锅，牛油锅底红彤彤，一顿能吃三个小时。"]],
        湖南: [[8, 16, "外婆做的剁椒鱼头，一辣辣到耳朵根。"]],
        辽宁: NE_T, 吉林: NE_T, 黑龙江: NE_T,
        北京: [[16, 17, "你听说同样的分数，在北京能上的大学比外省多好几所。"], [24, 40, "同事是外地来的，为了积分落户熬了七年。你第一次觉得户口这张纸挺沉。"]],
        上海: [[16, 17, "高考前，班里不少同学已经有了保底的本地大学。"], [24, 40, "相亲时对方阿姨先问：“侬屋里厢有房子伐？户口是上海的伐？”"]],
        天津: [[8, 40, "周末跟着爸爸去茶馆听相声，台下笑成一片。"]],
        山西: COAL_T, 内蒙古: COAL_T,
        陕西: [...COAL_T, [18, 22, "西安的大学一所挨一所，周末去别的学校蹭课都方便。"]],
        湖北: [[18, 22, "武汉的大学多得数不过来，光是江边就有好几所。"]],
        海南: [[18, 60, "下午三点，街边的老爸茶馆坐满了人，一壶茶能喝到天黑。"]],
        西藏: WEST_T, 新疆: WEST_T, 青海: WEST_T, 宁夏: WEST_T, 甘肃: WEST_T,
      };
      function provYear(a) {
        const n = S.p.n, T = PTXT[n] || [];
        // 风物：每年最多一句
        for (let i = 0; i < T.length; i++) { const [lo, hi, t] = T[i]; if (a >= lo && a <= hi && !S.seen["pt" + i] && R() < 0.2) { S.seen["pt" + i] = 1; log(t); break; } }
        const work = a >= 17 && a < 60 && !student() && !(S.track === "high" && a <= 18);
        // 劳务输出：老乡带你出去打工（17–35 岁，在老家打工、务农的人）
        if (work && a <= 35 && !S.migr && !S.seen.outAsk && !pf("dest", 0) && (S.sit === "work" || S.sit === "farm") && S.loc !== "big"
          && R() < 0.035 * pf("out") * (S.urban ? 0.6 : 1.2) * (S.fam0 <= 1 ? 1.2 : 0.6)) {
          S.seen.outAsk = 1; const to = OUT_TO[n] || "沿海的工厂";
          Q.push(() => modal(`${a} 岁 · 老乡来叫你`, `同村的人从${to}回来过年，说那边一个月能挣七八千，年后还缺人。`, [
            ["跟着出去", "收入多一些 · 离家远 · 家人−", () => { S.migr = S.age; S.sit = "work"; S.dlv = 0; S.loc = "prov"; S.lvl = Math.max(S.lvl, 0.45); S.cut = 1; relAdd("Rf", -3); leave(); log(`年初八，你背着蛇皮袋上了去${to}的大巴。`); }],
            ["留在家里", "守着父母 · 收入少一些", () => { relAdd("Rf", 2); log("你想了一夜，还是留了下来。"); }],
          ]));
        }
        // 经商氛围：浙江、广东、福建的老乡拉你做生意（24–42 岁）
        if (pf("biz") >= 1.25 && work && a >= 24 && a <= 42 && !S.seen.bizAsk && !["boss", "gov"].includes(S.sit) && !S.heir && R() < 0.035 * pf("biz")) {
          S.seen.bizAsk = 1;
          const what = n === "浙江" ? rnd(["义乌小商品城空出一个摊位，表哥说一起做外贸小商品", "温州的老乡在做鞋，缺一个管销售的合伙人"]) : n === "福建" ? rnd(["晋江的老乡开鞋服厂，问你要不要入股", "莆田的亲戚做生意，宗亲里凑了一笔钱拉你一起干"]) : rnd(["老乡在佛山做家具，档口缺人打理", "表叔在东莞开厂，问你要不要出来自己干"]);
          Q.push(() => modal(`${a} 岁 · 一起做生意`, `${what}。`, [
            ["下海", "收入大起大落 · 家里或许能出点本钱", () => { S.sit = "boss"; S.job = 1.3; S.dlv = 0; S.hp -= 3; const sd = potUse(Math.min(S.famPot * 0.4, seedOf() * 0.6)); if (sd >= 0.5) { S.money += sd; S.seed = sd; } log(`你辞了工作，跟着做起了生意${sd >= 0.5 ? `，家里拿了 ${f1(sd)} 万本钱` : ""}。`); }],
            ["安安稳稳上班", "一切照旧", () => log("你笑着推了：“我不是做生意的料。”")],
          ]));
        }
        // 煤炭、能源大省：行情起落
        if (pf("coal", 0) && work && a >= 20 && a <= 55 && !(S.coalCd > a) && ["work", "white", "boss"].includes(S.sit) && R() < 0.05) {
          S.coalCd = a + 8;
          if (R() < 0.55) { const b = 1 + 3 * R(); S.money += b; S.joy = clamp(S.joy + 3); log(`煤价涨了，${n}的${S.sit === "boss" ? "生意" : "单位"}跟着沾光，年底多拿了 ${f1(b)} 万。`, "warm"); }
          else { S.cut *= 0.92; S.joy = clamp(S.joy - 3); log("煤矿限产、电厂减负荷，工资跟着降了一截。", "bad"); }
        }
        // 西部计划：边疆省份的大学毕业生
        if (pf("west", 0) && a === 22 && S.track === "high" && tk() >= 2 && !S.seen.xb && R() < 0.35) {
          S.seen.xb = 1;
          Q.push(() => modal("22 岁 · 西部计划", "学校在招西部计划志愿者：去县里服务两年，以后考公有加分。", [
            ["报名", "考公把握↑ · 朋友+", () => { S.xb = 1; relAdd("Rp", 2); S.joy += 3; log("你报了名，去县里的乡镇服务了两年。"); }],
            ["不去", "按原计划走", () => log("你把报名表塞进了抽屉。")],
          ]));
        }
        // 河北：环京通勤
        if (n === "河北" && work && a >= 24 && a <= 45 && !S.seen.hb && S.sit !== "farm" && R() < 0.06) { S.seen.hb = 1; add("hp", -2); log("你在燕郊买了房，每天五点半起床，坐两个小时的车去北京上班。"); }
        // 云南：旅游大省
        if (n === "云南" && work && a >= 25 && a <= 55 && !S.seen.yn && R() < 0.04) { S.seen.yn = 1; const b = 1 + 2 * R(); S.money += b; S.joy = clamp(S.joy + 3); log(`旅游旺季，你把家里的空房改成民宿，一个夏天挣了 ${f1(b)} 万。`, "warm"); }
      }
      function tick() {
        if (S.dead || blocked || momentOpen()) return stop();
        S.age++; S.tags = new Set(); S.loss = ""; S.iq0 = S.iq; S.rel0 = S.rel; newYear();
        const a = S.age, st = a < 6 ? "baby" : a < 12 ? "kid" : a < 18 ? "teen" : a < 40 ? "adult" : a < 60 ? "mid" : "old";
        const fo = focusNow(), x = (S.fx = fo ? fo[2] : {}); S.focus = fo ? fo[0] : "";
        const f = S.focus, tr = S.track;
        // 健康：年龄曲线，务农/打工或卷得多更快，养生/运动更慢
        let dec = a < 30 ? 0 : a < 45 ? 0.4 : a < 60 ? 1 : 1.8;
        if ((a >= 16 && !S.urban && (S.sit === "farm" || S.sit === "work")) || tr === "work" || S.juan >= 4) dec *= 1.3;
        if (f === "养生" || f === "运动") dec *= 0.8;
        S.hp += -dec + (Math.random() * 2 - 1);
        // 幸福：回归天生底色 20%，小幅波动
        S.joy += (S.jb - S.joy) * 0.2 + (Math.random() * 4 - 2);
        S.hp += x.hp || 0; S.joy += x.joy || 0;
        S.hp = clamp(S.hp); S.joy = clamp(S.joy);
        if (S.hp <= 0) { log(`病入膏肓，${S.age} 岁这年没能撑过去。`, "bad"); return die(); } // 健康归零立即去世
        const q = (Q = []);
        STORY.year(S, { log, modal, moment, kfx, rel: relAdd, q: (f) => Q.push(f) });
        const line = S.last;
        if (S.loss === "父亲" && !S.inh) inherit();
        if (a === 18) famStart();
        famYear(a); provYear(a);
        money(q); grow(a, f, x); know(a, f); milestone(a); overlays(line); render();
        const h = Math.min(1, S.a * Math.exp(GB * a) * (1 + (60 - S.hp) / 100));
        if (Math.random() < h) return die();
        if (REFLECT[a]) q.push(() => reflect(a));
        if (a === 6 && S.xq) log(S.fam >= 3 ? "家里早早备好了学区房，你就近上了一所好小学。" : "家里咬牙买了学区房，你就近上了一所好小学。");
        if (a === 12) q.push(choose12); else if (a === 15) q.push(choose15); else if (a === 18 && S.track === "high") q.push(choose18); else if (a === 19 && S.retake) gaokao("复读"); else if (a === 23) q.push(choose23);
        if (S.ez && S.ez === a) q.push(() => { S.ez = 0; if (govTry(govP() * 1.15, true)) return false; choose23(2); });
        evalMood();
        if (Q.length) flow();
      }
      function modal(title, sub, opts) {
        stop(); skipping = false; keys();
        $("m-title").textContent = title; $("m-sub").textContent = sub;
        const box = $("m-opts"); box.innerHTML = "";
        opts.forEach(([label, note, fn]) => {
          const b = document.createElement("button"); b.className = "x-opt";
          b.innerHTML = `${label}<small>${note}</small>`;
          b.onclick = () => {
            $("modal").hidden = true; S.lt = "choice"; fn(); S.lt = null;
            S.hp = clamp(S.hp); S.joy = clamp(S.joy); S.iq = clamp(S.iq); render(); evalMood(); resume();
          };
          box.appendChild(b);
        });
        $("modal").hidden = false; box.firstChild.focus();
      }
      // 人生时刻：一直开着，等玩家点按钮；只有快进（自动模式）时 8 秒后自己收起 / 选第一项
      const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const FOOT = '<svg class="x-mo__foot" viewBox="0 0 44 56" aria-hidden="true"><ellipse cx="22" cy="36" rx="11" ry="17"/><circle cx="10" cy="15" r="3.6"/><circle cx="17" cy="9" r="3.4"/><circle cx="24.5" cy="7" r="3.2"/><circle cx="31" cy="9.5" r="2.8"/><circle cx="35.5" cy="15" r="2.4"/></svg>';
      const PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
      let moT = [], moResume = null, moAt = 0, moFinish = null;
      const autoMode = () => skipping;
      function moment(kind, title, body, opts) {
        stop(); blocked = true; keys();
        moResume = resume || flow; moAt = performance.now(); moFinish = null;
        const lines = String(body || "").split("\n"), ps = lines.map((l) => `<p>${esc(l)}</p>`).join("");
        const b = `<div class="x-mo__b">${ps}</div>`, t = esc(title);
        const html = {
          letter: `<p class="x-mo__t">${t}</p><div class="x-mo__b">${lines.map(() => "<p></p>").join("")}</div><span class="x-mo__seal" aria-hidden="true">缄</span>`,
          cert: `<div class="x-mo__cover"><span class="x-mo__emb" aria-hidden="true">囍</span><p class="x-mo__t">${t}</p><div class="x-mo__page">${b}</div></div>`,
          baby: `${FOOT}<p class="x-mo__t">${t}</p>${b}`,
          note: `<span class="x-mo__tape" aria-hidden="true"></span><div class="x-mo__paper"><p class="x-mo__t">${t}</p>${b}</div>`,
          call: `<p class="x-mo__lbl">来电</p><p class="x-mo__t">${t}</p><div class="x-mo__ring" aria-hidden="true">${PHONE}</div>${b}`,
        }[kind] || `<span class="x-mo__tape" aria-hidden="true"></span><div class="x-mo__paper"><p class="x-mo__t">${t}</p>${b}</div>`;
        const box = $("moment"), card = $("mo-card");
        box.className = "x-mo x-mo--" + (kind in { letter: 1, cert: 1, baby: 1, note: 1, call: 1 } ? kind : "note");
        card.innerHTML = html; card.setAttribute("aria-label", `${title}：${lines.join(" ")}`);
        moT.forEach(clearTimeout); moT = [];
        // 按钮：给了 opts 就是选项（同抉择弹窗），否则是“收好”
        const ob = $("mo-opts"), go = $("mo-go"), has = Array.isArray(opts) && opts.length;
        ob.innerHTML = ""; ob.hidden = !has; go.hidden = !!has;
        if (has) opts.forEach(([label, note, fn]) => {
          const b = document.createElement("button"); b.className = "x-opt";
          b.innerHTML = `${esc(label)}${note ? `<small>${esc(note)}</small>` : ""}`;
          b.onclick = () => pickMoment(fn);
          ob.appendChild(b);
        });
        box.hidden = false; (has ? ob.firstChild : go).focus();
        if (kind === "letter") {
          const out = card.querySelectorAll(".x-mo__b p");
          const all = () => { moT.forEach(clearTimeout); lines.forEach((l, i) => out[i] && (out[i].textContent = l)); moFinish = null; };
          if (REDUCED) all();
          else {
            let i = 0, j = 0;
            const type = () => {
              while (i < lines.length && j >= lines[i].length) { i++; j = 0; }
              if (i >= lines.length || !out[i]) return (moFinish = null);
              out[i].textContent = lines[i].slice(0, ++j);
              moT.push(setTimeout(type, 40));
            };
            moFinish = all; type();
          }
        }
        if (kind === "call") {
          const q = card.querySelector(".x-mo__b");
          REDUCED ? q.classList.add("is-in") : moT.push(setTimeout(() => q.classList.add("is-in"), 1400));
        }
        // 只有自动模式才自己收：无选项 8 秒后收起；有选项时按 opts.auto 替你选（情书等 10 秒，绝不立刻）
        if (autoMode()) moAuto = setTimeout(() => {
          if (!has) return closeMoment(true);
          const ai = typeof opts.auto === "function" ? opts.auto() : 0;
          pickMoment((opts[ai] || opts[0])[2], true);
        }, kind === "letter" && has ? 10000 : 8000);
      }
      let moAuto = 0;
      function hideMoment(byAuto) {
        const box = $("moment"); if (box.hidden) return false;
        if (!byAuto && performance.now() - moAt < 350) return false; // 挡住打开它那一下的余波
        moT.forEach(clearTimeout); moT = []; clearTimeout(moAuto); moFinish = null;
        box.hidden = true; $("mo-opts").innerHTML = "";
        return true;
      }
      function closeMoment(byAuto) {
        if (!hideMoment(byAuto === true)) return;
        const r = moResume; moResume = null; (r || flow)();
      }
      function pickMoment(fn, byAuto) {
        if (!hideMoment(byAuto === true)) return;
        S.lt = "choice"; fn(); S.lt = null;
        S.hp = clamp(S.hp); S.joy = clamp(S.joy); S.iq = clamp(S.iq); render(); evalMood();
        const r = moResume; moResume = null; (r || flow)();
      }
      $("mo-go").onclick = () => closeMoment();
      // 打字机还在写时，点信纸直接写完
      $("mo-card").onclick = () => { if (moFinish) moFinish(); };
      // 状态栏上的学历：中学阶段显示学校，高考后显示录取层次
      function eduTag() {
        if (S.uni) return S.uni + (S.ky ? " · 研究生" : "");
        if (S.track === "voc") return "职校";
        if (S.track === "work") return "";
        return S.school === "key" ? "重点中学" : S.school === "normal" ? "普通中学" : "";
      }
      const P = (v) => (v > 0 && v < 0.005 ? "不到 1%" : Math.round(v * 100) + "%");
      const cl01 = (v, lo = 0.03, hi = 0.9) => Math.max(lo, Math.min(hi, v));
      // 12 岁 · 小升初：重点中学的把握来自知识、城乡、家境和学区房
      function keyChance() { return cl01(0.1 + (S.iq - 20) * 0.008 + (S.urban ? 0.12 : 0) + KEYB[S.fam] + (S.xq ? 0.15 : 0) - 0.03 * (S.p.t - 1), 0.05, 0.85); }
      function choose12() {
        const p = keyChance();
        modal("12 岁 · 小升初", `重点中学名额有限。你的把握约 ${P(p)}（知识 ${S.iq} · ${S.urban ? "城镇" : "农村"} · ${famLabel(S)}${S.xq ? " · 学区房加分" : ""}）`, [
          ["考重点中学", `把握约 ${P(p)}，没考上就读普通中学`, () => {
            if (R() < p) { S.school = "key"; S.joy += 6; kUp("Kb", 2); log("考进了重点中学。", "big"); }
            else if (S.fam >= 5 || (S.fam >= 3 && S.famPot >= 8)) {
              // 没考上但家里出得起：择校彩蛋
              Q.unshift(() => modal("12 岁 · 差几分", `重点中学的线差了几分。${S.fam >= 5 ? "爸妈早就留了择校这条路。" : "爸妈咬了咬牙，说要给你想想办法。"}`, [
                ["家里交择校费，上重点", S.fam >= 5 ? "花 5 万 · 爸妈出" : `花 ${Math.min(8, Math.floor(S.famPot)).toFixed(0)} 万 · 家里的积蓄`, () => {
                  const c = potUse(S.fam >= 5 ? 5 : Math.min(8, S.famPot));
                  S.school = "key"; S.joy += 4; kUp("Kb", 2);
                  log(`爸妈托人交了 ${Math.round(c)} 万择校费，你进了重点中学。开学第一天，班主任念名单时，你坐在最后一排。`, "warm");
                }],
                ["认命，去片区普通中学", "路是自己走出来的", () => { S.school = "normal"; S.joy -= 4; log("差了几分，没考上重点中学，去了片区的普通中学。", "bad"); }],
              ]));
            }
            else { S.school = "normal"; S.joy -= 4; log("差了几分，没考上重点中学，去了片区的普通中学。", "bad"); }
          }],
          ["就近读普通中学", "压力小，幸福+4", () => { S.school = "normal"; S.joy += 4; log("就近上了普通中学，离家走路十分钟。"); }],
        ]);
      }
      // 15 岁 · 中考：重点中学高中部给高考加成
      function choose15() {
        const k = S.school === "key", p = cl01((k ? 0.45 : 0.15) + (S.iq - 40) / 120 + (S.urban ? 0.05 : 0), 0.05, 0.9);
        modal("15 岁 · 中考之后", `人生第一个岔路口。你在${k ? "重点" : "普通"}中学读完了初中。`, [
          ["冲重点中学高中部", `把握约 ${P(p)} · 高考加成 · 压力大`, () => {
            S.track = "high"; S.joy -= 5; kUp("Kb", 5);
            if (R() < p) { S.school = "key"; log(k ? "中考过线，留在了重点中学高中部。" : "中考逆袭，考进了重点中学高中部。", "big"); }
            else if (S.fam >= 5 || (S.fam >= 3 && S.famPot >= 12)) {
              // 没冲上但家里出得起：择校彩蛋
              Q.unshift(() => modal("15 岁 · 差几分", `重点中学高中部的线差了几分。${S.fam >= 5 ? "爸妈早把择校费备好了。" : "爸妈商量了一晚上，说去求人。"}`, [
                ["家里交择校费，借读重点", S.fam >= 5 ? "花 8 万 · 爸妈出" : `花 ${Math.min(12, Math.floor(S.famPot)).toFixed(0)} 万 · 家里的积蓄`, () => {
                  const c = potUse(S.fam >= 5 ? 8 : Math.min(12, S.famPot));
                  S.school = "key"; kUp("Kb", 3);
                  log(`爸妈托关系交了 ${Math.round(c)} 万择校费，你以借读生的身份进了重点中学高中部。课间没人认识你，你就趴在桌上做题。`, "warm");
                }],
                ["认命，读普通中学高中部", "冲高考，压力小一些", () => { S.school = "normal"; log("差了几分，没冲上重点中学，读了普通中学高中部。", "bad"); }],
              ]));
            }
            else { S.school = "normal"; log("差了几分，没冲上重点中学，读了普通中学高中部。", "bad"); }
          }],
          ["读普通中学高中部", "冲高考，压力小一些", () => { S.track = "high"; S.school = "normal"; S.joy -= 2; kUp("Kb", 3); log("上了普通中学的高中部。"); }],
          // 家境好的，家里不会让你这么早出去打工；第 5 级及以上连职校也不在考虑里
          S.fam <= 3 && ["读职校", "学一门手艺，三年后工作", () => { S.track = "voc"; S.edu = 1.05; S.tierK = TIERK.职校; S.loc = "prov"; log("进了职业学校。"); }],
          S.fam <= 2 && ["打工", S.fam === 0 ? "早点挣钱养家 · 家里确实缺钱" : "早点挣钱养家", () => { S.track = "work"; S.edu = 0.85; S.loc = "prov"; S.joy -= 5; leave(); goOut(); log(S.migr ? `背上行李，去${OUT_TO[S.p.n] || "外省"}打工。` : "背上行李出门打工。"); }],
        ].filter(Boolean));
      }
      // 高考：本科把握 b 来自知识、省份难度档、城乡和重点中学；策略改变名校比例和落榜风险
      const TIERS = [["C9", 2.0], ["985", 1.8], ["211", 1.6], ["普通本科", 1.3], ["专科", 1.05], ["落榜", 1]];
      const STRAT = { 冲名校: { top: 1.6, b: 0.85, fail: 0.45, s: 0 }, 稳妥: { top: 0.6, b: 1.05, fail: 0.12, s: 0 }, 复读: { top: 1, b: 1, fail: 0.25, s: 0.08 } };
      function strength(st) { return [0, 0.65, 0.45, 0.35][S.p.t] * (S.urban ? 1 : 0.55) + (S.iq - 50) / 200 + (S.school === "key" ? 0.1 : 0) + st.s
        + GKB[S.fam] + (S.parEdu === 3 ? 0.02 : 0) + pf("gk", 0) + (!S.urban && S.famPct < 30 ? 0.04 : 0); } // 国家专项计划：农村困难家庭的孩子有专门的名额 // 补习、学区、资源：加减；省份：京沪友好、边疆加分、江苏河南更难
      // 各层“至少考到”的累计概率：C9、985、211、本科、专科
      function odds18(name) {
        const st = STRAT[name], s = Math.max(0.03, Math.min(1.1, strength(st)));
        const b = cl01(cl01(s, 0.03, 0.95) * st.b + pf("uni", 0), 0.03, 0.97); // 湖北、陕西高校多：本科把握略高
        const c211 = Math.min(b * 0.9, b * 0.58 * Math.pow(s, 1.15) * st.top);
        const c985 = Math.min(c211 * 0.85, b * 0.37 * Math.pow(s, 1.9) * st.top);
        const c9 = Math.min(c985 * 0.6, b * 0.16 * Math.pow(s, 2.4) * st.top);
        return [c9, c985, c211, b, b + (1 - b) * (1 - st.fail)];
      }
      const UNI = {
        C9: ["顶尖综合大学", "老牌名校"], "985": ["重点大学", "综合性大学"], "211": ["理工大学", "财经大学", "师范大学"],
        普通本科: ["师范学院", "理工学院", "财经学院"], 专科: ["职业技术学院", "高等专科学校"],
      };
      const AREA = ["华北", "华东", "华南", "华中", "西南", "西北", "东北"];
      function gaokao(name) {
        S.retake = false;
        const c = odds18(name), u = R();
        let i = c.findIndex((v) => u < v); if (i < 0) i = 5;
        const [tier, edu] = TIERS[i];
        S.edu = edu; S.tierK = TIERK[tier] || 0;
        if (tier === "落榜") {
          // 家境好的家庭：落榜也有退路——出国读预科 / 复读 / 认命打工
          const affA = (S.fam >= 4 || (S.fam === 3 && S.famPot >= 150)) && S.famPot >= abroadCost();
          if (affA) {
            Q.unshift(() => modal("18 岁 · 落榜之后", "分数线差了一截，你没考上。", [
              ["家里安排出国读预科", `家里出约 ${Math.round(abroadCost())} 万 · 学历按 985 档算`, () => abroad()],
              ["复读一年", "再拼一次", () => { S.retake = true; S.joy -= 10; log("决定复读一年。"); }],
              ["认了，开始找工作", "拿着高中毕业证", () => { S.track = "grad"; S.uni = "高中毕业"; S.joy -= 12; log("高考落榜，分数线差了一截。拿着高中毕业证，开始找工作。", "bad"); }],
            ]));
          } else {
            S.track = "grad"; S.uni = "高中毕业"; S.joy -= 12; log("高考落榜，分数线差了一截。拿着高中毕业证，开始找工作。", "bad");
          }
          return;
        }
        S.uni = tier;
        const where = tier === "普通本科" || tier === "专科" ? rnd(["本省", "省内", "邻省"]) : rnd(AREA);
        log(`录取通知书来了：${where}某${rnd(UNI[tier])}（${tier}）`, i <= 3 ? "big" : "plain");
        if (i <= 1) { S.joy += 14; log("全家放鞭炮，亲戚的电话一个接一个。", "warm"); }
        else if (i <= 3) S.joy += 8;
        else { S.joy -= 4; log("没够上本科线，读了专科，也算上了大学。"); }
      }
      function choose18() {
        const o = (n) => odds18(n), note = (c) => `985 以上约 ${P(c[1])} · 本科约 ${P(c[3])} · 落榜约 ${P(1 - c[4])}`;
        const mid = o("稳妥");
        const gn = pf("gk", 0) > 0 ? (pf("west", 0) ? " · 边疆加分" : " · 本地录取率高") : pf("gk", 0) < 0 ? (S.p.n === "河南" ? " · 考生多竞争激烈" : " · 教育强省分数线高") : pf("uni", 0) ? " · 本省高校多" : "";
        modal("18 岁 · 高考", `难度档 ${S.p.t}${gn} · ${S.urban ? "城镇" : "农村"} · ${S.school === "key" ? "重点" : "普通"}中学 · 本科把握约 ${P(mid[3])}`, [
          ["冲名校", note(o("冲名校")), () => gaokao("冲名校")],
          ["稳妥", note(mid), () => gaokao("稳妥")],
          ["复读", "再拼一年，把握略高", () => { S.retake = true; S.joy -= 10; log("决定复读一年。"); }],
          (S.fam >= 4 || (S.fam === 3 && S.famPot >= 150) || ((S.src === "exec" || S.intl) && S.fam >= 2 && S.famPot >= 80)) && ["出国留学", `家里出约 ${abroadCost()} 万 · 学历按 985 档算`, abroad],
        ].filter(Boolean));
      }
      // 学历名：身份栏、23 岁抉择、结局共用
      const tierName = () => (S.uni || (S.track === "voc" ? "职校" : S.track === "work" ? "初中毕业" : "高中毕业")) + (S.ky ? " · 研究生" : "");
      // 23 岁去处的把握，按学历档 0–7 取值
      const GOVP = [0.03, 0.05, 0.08, 0.25, 0.32, 0.38, 0.42, 0.45], WHP = [0, 0, 0.2, 0.55, 0.75, 0.88, 0.95, 0.97];
      const LVL0 = [0, 0, 0.08, 0.18, 0.3, 0.4, 0.45, 0.5], CTYP = [0, 0, 0, 0.3, 0.37, 0.43, 0.5, 0.5];
      const govP = () => cl01(GOVP[tk()] * (0.6 + S.iq / 100) * pf("govP") * (S.xb ? 1.15 : 1) * (S.src === "cadre" ? 1.12 : 1), 0.01, 0.75);
      // 家里只认编制：考公大省、东北更常见；干部家庭几乎一定会催
      const bzP = () => (S.src === "cadre" ? 0.75 : pf("gov") > 1 ? 0.35 * (pf("gov") / 1.3) : 0.08);
      const BZ_T = { 山东: "饭桌上，二姨说：“考个公务员，在咱山东才算有出息。”爸妈跟着点头：“别的都不算正经工作。”", 辽宁: "爸说：“当年厂子说没就没了，还是体制内稳当。”", 吉林: "爸说：“当年厂子说没就没了，还是体制内稳当。”", 黑龙江: "爸说：“当年厂子说没就没了，还是体制内稳当。”" };
      const wr = (v) => (v >= 10 ? String(Math.round(v)) : f1(v));
      const yr = (s, m) => { const [lo, hi] = SIT[s], pf = PF(); return `${wr(lo * m * pf)}–${wr(hi * m * pf)} 万`; };
      function govTry(p, second) {
        S.gkTry = (S.gkTry || 0) + 1;
        if (R() < p) { S.gkPass = 1; S.job = 1.1; S.sit = "gov"; S.cut = 1; S.loc = S.urban ? "prov" : "county"; S.joy += 8; log(second ? "二战上岸，考上了公务员。" : "考上了公务员，端上铁饭碗。", "big"); return true; }
        S.joy -= 6; log(`差了 ${f1(0.5 + 2.5 * R())} 分，进面失败。`, "bad"); return false;
      }
      // again：1 = 第一次考公没过，可以二战；2 = 二战也没过
      function choose23(again) {
        // 家里的人脉：白领岗、县城事业单位的把握随出身档位小幅浮动（考公只看考试，不加）
        const nw = NW[S.fam0] * sx("nw");
        const k = tk(), m = eduMul(), gp = govP(), wp = Math.min(0.97, WHP[k] * nw), cp = S.urban ? Math.min(0.6, CTYP[k] * nw) : 0;
        if (!again && !S.seen.bz && S.sit !== "gov" && R() < bzP()) {
          S.seen.bz = 1;
          return modal(`${S.age} 岁 · 家里只认编制`, (S.src === "cadre" ? "爸爸放下茶杯：“考编。我在单位干了半辈子，这条路我门儿清，面试前给你找人辅导。”" : 0) || BZ_T[S.p.n] || "过年回家，爸妈翻来覆去就一句话：“考个编制吧，稳当。”", [
            ["听家里的，先考公", `上岸把握约 ${P(gp)} · 年入 ${yr("gov", govMul())}`, () => { relAdd("Rf", 2); if (!govTry(gp)) Q.unshift(() => choose23(1)); }],
            ["我想自己选", "家人−2 · 照常选择去处", () => { relAdd("Rf", -2); log("你说想自己选。爸妈叹了口气，没再说什么。"); Q.unshift(() => choose23()); }],
          ]);
        }
        if (!again && k >= 5 && !S.seen.alum) { S.seen.alum = 1; S.Rp = Math.min(100, S.Rp + 4); S.Rw = Math.min(100, S.Rw + 5); relSync(); log("校友群里，师兄师姐常转来内推机会。", "warm"); }
        const work = `打工年入 ${yr("work", m)}`;
        const gov = again === 1
          ? ["明年二战", `脱产备考一年，边打零工 · 把握约 ${P(Math.min(0.75, gp * 1.15))}，年入 ${yr("gov", govMul())}`, () => { S.ez = S.age + 1; S.sit = "work"; S.lvl = 0.05; S.cut = 1; S.loc = S.urban ? "prov" : "county"; S.joy -= 4; kUp("Ka", 2); log("决定二战。白天打零工，晚上刷申论。"); }]
          : !again && ["考公", `上岸把握约 ${P(gp)} · 年入 ${yr("gov", govMul())}，稳定、体面`, () => { if (!govTry(gp)) Q.unshift(() => choose23(1)); }];
        modal(`${S.age} 岁 · ${again ? "再选一次" : "选择去处"}`, `${tierName()} · 知识 ${S.iq} · ${again ? "公务员这条路没走通。" : "这一步决定了往后几十年的节奏。"}`, [
          gov,
          ["去大城市", (k >= 2 ? `${k === 2 ? "技术岗" : "大厂白领"}把握约 ${P(wp)}，年入 ${yr("white", m)}；否则${work}` : work) + " · 房租 2.4 万，伤身", () => {
            S.job = 1.6; S.loc = "big"; S.hp -= 8; S.joy -= 6; S.cut = 1; leave();
            if (R() < wp) { S.sit = "white"; S.lvl = Math.min(1, S.lvl * (k === 2 ? 0.3 : 0.6) + LVL0[k]); log(k === 2 ? "在一线城市找到一份技术岗。" : "进了一线城市的大厂。"); }
            else { S.sit = "work"; goOut(); log(k >= 2 ? "简历投了上百份，没等来白领岗，先在一线城市打工。" : "去了一线城市闯荡。"); }
          }],
          ["回老家", S.urban ? (cp ? `县城事业单位或教师把握约 ${P(cp)}，年入 ${yr("gov", govMul() * 0.85)}；否则${work}` : work) + " · 花销小" : "务农年入 2–3 万，花销小", () => {
            S.job = 0.8; S.loc = S.urban ? "county" : "rural"; S.joy += 12; S.cut = 1;
            if (R() < cp) { S.sit = "gov"; S.cut = 0.85; S.lvl *= 0.4; log(rnd(["回到老家，考进了县城的事业单位。", "回到老家，在县城中学当了老师。"])); }
            else if (S.urban && k >= 2 && R() < HOMEW[S.fam]) { S.sit = "white"; S.lvl *= 0.5; log(rnd(["托家里的关系，进了本地一家银行。", "爸妈托了老同学，你进了本地一家国企。"])); }
            else { S.sit = S.urban || R() < HOMEJ[S.fam] ? "work" : "farm"; log(S.sit === "work" && !S.urban ? "回到老家，在亲戚介绍的厂里上班，守在父母身边。" : "回到老家，守在父母身边。"); }
          }],
          ["创业", `一年 −10 万到 +50 万，大起大落${SEED[S.fam] && S.famPot >= 1 ? ` · 家里能拿出约 ${Math.round(Math.min(seedOf(), S.famPot * 0.5))} 万启动资金` : ""}`, () => {
            S.job = 1.3; S.sit = "boss"; S.loc = "prov"; S.hp -= 4;
            const sd = potUse(Math.min(S.famPot * 0.5, seedOf() * (0.7 + 0.6 * R())));
            if (sd >= 0.5) { S.money += sd; S.seed = sd; log(`揣着全部积蓄和家里给的 ${f1(sd)} 万，开始创业。`); } else log("揣着全部积蓄，开始创业。");
          }],
        ].filter(Boolean));
      }
      function die() {
        // 时间轴最后一段快照刷新为最终去世年龄：确保高光卡卡通人像以「终局年龄」收尾（而非首次进老年的年龄）
        if (S.snaps) { const ls = avStage(S.age); S.snaps[ls] = { age: S.age, svg: drawAvatar(S) }; }
        S.dead = true; skipping = false; stop(); log("走完了这一生。", "big"); keys(); hist(false); pop(false);
        document.documentElement.classList.add("is-ended");
        setTimeout(() => {
          $("e-title").textContent = S.age >= S.le ? `${S.name}走完了比预期更长的一生。` : `${S.name}的一生，在 ${S.age} 岁画上句号。`;
          $("e-age").textContent = S.age + " 岁";
          $("e-inc").textContent = Math.round(S.inc) + " 万";
          const wan = (v) => (v < 0 ? "−" : "") + Math.abs(Math.round(v)) + " 万", hs = S.house;
          const net = worthOf(S);
          $("e-peak").textContent = wan(S.peak); $("e-low").textContent = wan(S.low); $("e-net").textContent = wan(net);
          $("e-net").style.color = net < 0 ? "var(--fill-system-red)" : "";
          $("e-low").style.color = S.low < 0 ? "var(--fill-system-red)" : "";
          $("e-av").innerHTML = drawAvatar(S);
          $("e-snaps").innerHTML = S.snaps.map((v, i) => (v ? `<figure data-year="${S.y0 + v.age}">${v.svg}<figcaption>${STG[i]} · ${v.age} 岁</figcaption></figure>` : "")).join("");
          $("e-where").textContent = `${S.p.n}${S.city ? " · " + S.city.n : ""} · ${huji(S)}${S.age >= 18 ? " · " + tierName() : eduTag() ? " · " + eduTag() : ""} · 预期寿命 ${S.le} 岁`;
          // 出身对比：最终净资产（万）折成同一把十级尺子：分界 6 · 50 · 185 · 420 · 600 · 1000 · 1 亿 · 5 亿 · 20 亿
          const myT = [6, 50, 185, 420, 600, 1000, 10000, 50000, 200000].filter((v) => net >= v).length, dT = myT - S.fam0, cn = ["", "一", "两", "三", "四", "五", "六", "七", "八", "九"][Math.abs(dT)];
          S.netEnd = net;
          // 出身 → 终局：十级阶梯（上升暖色 / 守住墨色 / 下落冷色）
          const climb = $("e-ladder");
          climb.style.setProperty("--climb-c", dT > 0 ? "var(--warm)" : dT < 0 ? "var(--bad)" : "var(--ink)");
          let seg = "";
          for (let i = 0; i < 10; i++) {
            const inSeg = dT !== 0 && ((dT > 0 && i > S.fam0 && i <= myT) || (dT < 0 && i < S.fam0 && i >= myT));
            const mark = i === S.fam0 && i === myT ? "守" : i === S.fam0 ? "出" : i === myT ? "终" : i + 1;
            seg += `<i class="${i === S.fam0 ? "is-from" : ""}${i === myT ? " is-to" : ""}${inSeg ? " is-seg" : ""}"><em>${mark}</em></i>`;
          }
          climb.innerHTML = seg;
          $("e-fam").innerHTML = `出身第 <b>${S.fam0 + 1}</b> 级 · ${famShow(S, S.fam0)}${S.src ? ` · 家底：${srcTxt(S)}` : ""} · 最终净资产约相当于第 <b>${myT + 1}</b> 级 · ${famLabel(S, myT)}，${dT > 0 ? `比父母那一代<b>往上走了${cn}级</b>` : dT === 0 ? "<b>守住了</b>" : `比父母那一代<b>往下走了${cn}级</b>`}。`;
          const E = STORY.ending(S), hl = E.highlights || [], end = $("s-end");
          S.shareTxt = `我在「地球 online（国服公测版）」投胎到${place(S)}的${famShow(S, S.fam0)}（第 ${decOf(S.fam0)} 级${S.src && S.src !== "dual" ? " · " + srcTag(S) : ""}），活到 ${S.age} 岁，一生收入 ${Math.round(S.inc)} 万。墓志铭：${E.epitaph}`;
          $("e-epi").textContent = E.epitaph;
          $("e-epiq").textContent = E.epiLine || ""; $("e-epiq").hidden = !E.epiLine;
          $("e-sign").textContent = `「${E.sign}」`;
          $("e-verse").textContent = E.verse;
          const ul = $("e-hl"), hlBox = ul.parentNode;
          ul.innerHTML = hl.map((h) => `<li>${h}</li>`).join("");
          ul.hidden = hlBox.firstElementChild.hidden = !hl.length;
          $("e-stories").textContent = `经历了 ${E.stories || 0} 段故事`;
          (window._endT || []).forEach(clearTimeout);
          const rv = end.querySelectorAll(".x-rv"), gap = 1200;
          rv.forEach((el) => el.classList.remove("is-in"));
          show("s-end");
          // 跑马灯：必须在结局页显示、布局有效后再初始化（隐藏态 scrollWidth 恒为 0 会漏判）；并绑定手动拖动
          setTimeout(() => {
            const snapsEl = $("e-snaps"), marq = snapsEl && snapsEl.closest(".x-film__marq");
            if (!snapsEl || !marq) return;
            if (snapsEl.scrollWidth > marq.clientWidth) {
              [...snapsEl.querySelectorAll("figure")].forEach((f) => { const d = f.cloneNode(true); d.setAttribute("aria-hidden", "true"); snapsEl.appendChild(d); });
              snapsEl.classList.add("is-marquee");
            }
            if (!window._filmDragBound) { window._filmDragBound = true; bindFilmDrag(marq, snapsEl); }
          }, 80);
          window._endT = [0, 1, 2, 3].map((i) => setTimeout(() => rv.forEach((el) => { if (+el.dataset.step === i) el.classList.add("is-in"); }), 150 + i * gap));
        }, 900);
      }
      // 这一生 · 阶段卡跑马灯：手动拖动（拖动时暂停自动滚动，松手恢复）
      function parseTranslateX(el) {
        const m = getComputedStyle(el).transform;
        const a = (m && m !== "none") ? m.match(/[\d.\-]+/g) : null;
        return (a && a.length >= 5) ? (parseFloat(a[4]) || 0) : 0;
      }
      function bindFilmDrag(marq, snaps) {
        let drag = null;
        marq.style.touchAction = "pan-y";
        marq.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return;
          drag = { startX: e.clientX, base: parseTranslateX(snaps) };
          snaps.style.animationPlayState = "paused";
          try { marq.setPointerCapture(e.pointerId); } catch (err) {}
        });
        marq.addEventListener("pointermove", (e) => {
          if (!drag) return;
          snaps.style.transform = `translateX(${drag.base + (e.clientX - drag.startX)}px)`;
        });
        const end = () => {
          if (!drag) return;
          drag = null;
          snaps.style.transform = "";
          snaps.style.animationPlayState = "running";
        };
        marq.addEventListener("pointerup", end);
        marq.addEventListener("pointercancel", end);
      }
      // ===== 小红书分享卡片：墓志铭 / 人生档案 / 高光时刻（canvas 绘制，容器可存相册 / 发笔记）=====
      const NO_LEAD = "，。、；：！？）”》】·";
      function wrapText(ctx, text, x, y, maxW, lh) {
        const out = []; let line = "";
        for (const ch of String(text)) {
          const t = line + ch;
          if (ctx.measureText(t).width > maxW && line) {
            if (NO_LEAD.includes(ch)) { out.push(t); line = ""; } // 行首禁则：标点挤在上一行尾
            else { out.push(line); line = ch; }
          } else line = t;
        }
        if (line) out.push(line);
        for (let i = 0; i < out.length; i++) ctx.fillText(out[i], x, y + i * lh);
        return out.length * lh;
      }
      function shareCardBase(w, h) {
        const cv = document.createElement("canvas");
        if (!cv || typeof cv.getContext !== "function") return null;
        const ctx = cv.getContext("2d");
        if (!ctx) return null;
        cv.width = w; cv.height = h;
        return { cv, ctx };
      }
      function shareRounded(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      }
      function countLines(ctx, text, maxW) {
        let n = 0, line = "";
        for (const ch of String(text)) {
          const t = line + ch;
          if (ctx.measureText(t).width > maxW && line) {
            if (NO_LEAD.includes(ch)) { n++; line = ""; } else { n++; line = ch; }
          } else line = t;
        }
        if (line) n++;
        return n;
      }
      // 分享卡统一 9:16（1080×1920）
      function cardEpitaph(S, E) {
        const c = shareCardBase(1080, 1920); if (!c) return "";
        const { cv, ctx } = c, W = 1080, H = 1920, CX = 540;
        ctx.fillStyle = "#fcf5e8"; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        // 页眉
        ctx.fillStyle = "#ad4536"; ctx.font = "600 32px serif";
        ctx.fillText("地 球 o n l i n e · 墓 志 铭", CX, 100);
        ctx.strokeStyle = "rgba(173,69,54,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(120, 150); ctx.lineTo(960, 150); ctx.stroke();
        // 年份
        ctx.fillStyle = "#8c8578"; ctx.font = "32px serif";
        ctx.fillText(`${S.y0} 年 — ${S.y0 + S.age} 年`, CX, 230);
        // 寿命总结句（与网页版结局页 e-title 完全一致）
        const title = S.age >= S.le ? `${S.name}走完了比预期更长的一生。` : `${S.name}的一生，在 ${S.age} 岁画上句号。`;
        ctx.fillStyle = "#5a4632"; ctx.font = "36px serif";
        const tRows = countLines(ctx, title, 840);
        wrapText(ctx, title, CX, 300, 840, 54);
        // 大名
        ctx.fillStyle = "#4a3626"; ctx.font = "bold 92px serif";
        const nameY = 270 + tRows * 54 + 130;
        ctx.fillText(S.name, CX, nameY);
        ctx.strokeStyle = "rgba(173,69,54,.3)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(390, nameY + 44); ctx.lineTo(690, nameY + 44); ctx.stroke();
        // 墓志铭正文
        ctx.fillStyle = "#5a4632"; ctx.font = "52px serif";
        let cur = nameY + 150;
        cur += wrapText(ctx, E.epitaph, CX, cur, 840, 88);
        // 配偶信句（epiLine，有则画）
        if (E.epiLine) {
          ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
          cur += 44;
          cur += wrapText(ctx, E.epiLine, CX, cur, 760, 48);
        }
        // ===== 竖长人生签卡：1:1 复刻网页版 .x-slip（4px double 双线、竖排角引号标签、横排签诗）=====
        const signDisp = E.sign, signN = signDisp.length;
        ctx.font = "30px serif";
        const vRows = countLines(ctx, E.verse, 320);
        const SIGN_SIZE = 78, SIGN_STEP = 86;
        const signArea = Math.max(380, signN * SIGN_STEP + 110);
        const cardW = 420, cardX = (W - cardW) / 2;
        const cardH = 207 + signArea + vRows * 50;
        const yT = Math.max(900, Math.min(cur + 64, 1660 - cardH));
        // 4px double 双线框（外粗 3px + 内细 1px）
        ctx.strokeStyle = "rgba(74,54,38,.9)"; ctx.lineWidth = 3;
        ctx.strokeRect(cardX + 2, yT + 2, cardW - 4, cardH - 4);
        ctx.strokeStyle = "rgba(74,54,38,.55)"; ctx.lineWidth = 1;
        ctx.strokeRect(cardX + 9, yT + 9, cardW - 18, cardH - 18);
        // 人生签小标签
        ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
        ctx.fillText("人 生 签", CX, yT + 60);
        // 竖排标签（含角引号的整块在卡内垂直居中）
        const signTop = yT + 96;
        const blockH = signN * SIGN_STEP + 54;
        const blockStart = signTop + (signArea - blockH) / 2;
        ctx.fillStyle = "#4a3626"; ctx.font = `bold ${SIGN_SIZE}px serif`;
        const firstBase = blockStart + 84;
        for (let i = 0; i < signN; i++) ctx.fillText(signDisp[i], CX, firstBase + i * SIGN_STEP);
        // 竖排角引号：顶 ﹁（┐）底 ﹂（└），竖线在文字列右侧外移、与文字留明显间隙
        const botBase = firstBase + (signN - 1) * SIGN_STEP;
        const topY = firstBase - 111, botY = botBase + 33, bx = CX + 54;
        ctx.strokeStyle = "#4a3626"; ctx.lineWidth = 4; ctx.lineCap = "square";
        ctx.beginPath();
        ctx.moveTo(CX - 16, topY); ctx.lineTo(bx, topY); ctx.lineTo(bx, topY + 26);
        ctx.moveTo(CX - 16, botY); ctx.lineTo(bx, botY); ctx.lineTo(bx, botY - 26);
        ctx.stroke();
        // 分隔线 + 横排签诗
        const verseTop = signTop + signArea + 24;
        const lineY = verseTop - 14;
        ctx.strokeStyle = "rgba(74,54,38,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cardX + 56, lineY); ctx.lineTo(cardX + cardW - 56, lineY); ctx.stroke();
        ctx.fillStyle = "#5a4632"; ctx.font = "30px serif";
        wrapText(ctx, E.verse, CX, verseTop + 26, 320, 50);
        // 落款
        ctx.fillStyle = "#8c8578"; ctx.font = "26px serif";
        ctx.fillText("地球 online（国服公测版）· 一生结束", CX, 1820);
        return cv.toDataURL("image/png");
      }
      function cardArchive(S) {
        const c = shareCardBase(1080, 1920); if (!c) return "";
        const { cv, ctx } = c, W = 1080, H = 1920;
        ctx.fillStyle = "#fcf5e8"; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "#ad4536"; ctx.lineWidth = 3;
        ctx.strokeRect(60, 60, W - 120, H - 120);
        ctx.textAlign = "center";
        ctx.fillStyle = "#ad4536"; ctx.font = "bold 42px serif";
        ctx.fillText("人 生 档 案", 540, 150);
        ctx.fillStyle = "#4a3626"; ctx.font = "bold 64px serif";
        ctx.fillText(S.name, 540, 270);
        ctx.strokeStyle = "rgba(74,54,38,.25)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(340, 310); ctx.lineTo(740, 310); ctx.stroke();
        const where = S.city ? `${S.p.n} · ${S.city.n} · ${huji(S)}` : `${S.p.n} · ${huji(S)}`;
        const rows = [
          ["性别", S.male ? "男" : "女"], ["出生地", where],
          ["家庭出身", `第 ${S.fam0 + 1} 级 · ${famShow(S, S.fam0)}${S.src ? " · " + srcTxt(S) : ""}`],
          ["学历", eduTag() || "—"], ["寿命", `${S.age} 岁`],
          ["一生总收入", `${Math.round(S.inc)} 万`], ["巅峰资产", `${Math.round(S.peak)} 万`], ["低谷", `${Math.round(S.low)} 万`],
        ];
        ctx.textAlign = "left";
        let y = 392;
        for (const [k, v] of rows) {
          ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
          ctx.fillText(k, 150, y);
          ctx.fillStyle = "#4a3626"; ctx.font = "36px serif";
          wrapText(ctx, v, 340, y + 2, W - 480, 50);
          y += 96;
        }
        const net = worthOf(S);
        ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
        ctx.fillText("最终净资产", 150, y);
        ctx.fillStyle = net < 0 ? "#ad4536" : "#4a3626"; ctx.font = "bold 44px serif";
        ctx.fillText((net < 0 ? "−" : "") + Math.abs(Math.round(net)) + " 万", 340, y + 6);
        // ===== 与父母那一代：十级阶梯（1:1 复刻网页版 e-ladder）=====
        const myT = [6, 50, 185, 420, 600, 1000, 10000, 50000, 200000].filter((v) => net >= v).length;
        const dT = myT - S.fam0;
        const cn = ["", "一", "两", "三", "四", "五", "六", "七", "八", "九"][Math.abs(dT)];
        const climbC = dT > 0 ? "#c97b3c" : dT < 0 ? "#687b90" : "#4a3626";
        ctx.textAlign = "center";
        ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
        ctx.fillText("与 父 母 那 一 代", 540, 1290);
        const N = 10, cw = 74, gap = 8, gx = (W - (N * cw + (N - 1) * gap)) / 2, gy = 1324, ch = 100;
        const segFill = dT > 0 ? "rgba(201,123,60,.26)" : "rgba(104,123,144,.26)";
        const segEdge = dT > 0 ? "rgba(201,123,60,.55)" : "rgba(104,123,144,.55)";
        for (let i = 0; i < N; i++) {
          const x = gx + i * (cw + gap);
          const inSeg = dT !== 0 && ((dT > 0 && i > S.fam0 && i <= myT) || (dT < 0 && i < S.fam0 && i >= myT));
          const isFrom = i === S.fam0, isTo = i === myT, isHold = isFrom && isTo;
          // 底色（与网页版同口径：普通纸底 / 区间 26% 色 / 终 32% 色 / 守：实色深底白字）
          if (isHold) { ctx.fillStyle = climbC; }
          else if (isTo) { ctx.fillStyle = dT > 0 ? "rgba(201,123,60,.32)" : "rgba(104,123,144,.32)"; }
          else if (isFrom) { ctx.fillStyle = "#fcf5e8"; }
          else if (inSeg) { ctx.fillStyle = segFill; }
          else { ctx.fillStyle = "#fcf5e8"; }
          shareRounded(ctx, x, gy, cw, ch, 6); ctx.fill();
          // 描边
          if (isHold) { ctx.strokeStyle = climbC; ctx.lineWidth = 3; }
          else if (isFrom) { ctx.strokeStyle = "#4a3626"; ctx.lineWidth = 3; }
          else if (isTo) { ctx.strokeStyle = climbC; ctx.lineWidth = 3; }
          else if (inSeg) { ctx.strokeStyle = segEdge; ctx.lineWidth = 1.5; }
          else { ctx.strokeStyle = "rgba(74,54,38,.16)"; ctx.lineWidth = 1; }
          ctx.stroke();
          // 标记
          const mark = isHold ? "守" : isFrom ? "出" : isTo ? "终" : String(i + 1);
          ctx.fillStyle = isHold ? "#fcf5e8" : isTo ? climbC : isFrom ? "#4a3626" : "#8c8578";
          ctx.font = isHold || isFrom || isTo ? "bold 38px serif" : "26px serif";
          ctx.fillText(mark, x + cw / 2, gy + 62);
        }
        // 结论句（与网页版 e-fam 同口径）
        const concl = `出身第 ${S.fam0 + 1} 级 · ${famShow(S, S.fam0)}，最终净资产约相当于第 ${myT + 1} 级 · ${famLabel(S, myT)}，${dT > 0 ? `比父母那一代往上走了${cn}级` : dT === 0 ? "守住了" : `比父母那一代往下走了${cn}级`}。`;
        ctx.fillStyle = "#5a4632"; ctx.font = "30px serif";
        wrapText(ctx, concl, 540, 1488, 840, 48);
        ctx.fillStyle = "#8c8578"; ctx.font = "26px serif";
        ctx.fillText("地球 online（国服公测版）· 人生档案", 540, 1820);
        return cv.toDataURL("image/png");
      }
      // SVG 头像转 canvas 图像（六阶段胶片帧要用）；内联 SVG 没有 xmlns，data URL 下必须补
      function loadSvg(svg) {
        return new Promise((resolve) => {
          try {
            const svg2 = svg.includes("xmlns") ? svg : svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
            const img = new Image();
            img.onload = () => resolve(img); img.onerror = () => resolve(null);
            img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg2);
          } catch (e) { resolve(null); }
        });
      }
      async function loadSnaps(S) {
        const snaps = (S.snaps || []).filter(Boolean);
        const imgs = await Promise.all(snaps.map((v) => loadSvg(v.svg)));
        return snaps.map((v, i) => ({ age: v.age, st: STG[avStage(v.age)], img: imgs[i] })).filter((x) => x.img);
      }
      function cardHighlights(S, E, snaps) {
        const c = shareCardBase(1080, 1920); if (!c) return "";
        const { cv, ctx } = c, W = 1080, H = 1920;
        ctx.fillStyle = "#fcf5e8"; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.fillStyle = "#ad4536"; ctx.font = "600 32px serif";
        ctx.fillText("地 球 o n l i n e · 一 生 的 高 光", 540, 100);
        ctx.strokeStyle = "rgba(173,69,54,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(120, 150); ctx.lineTo(960, 150); ctx.stroke();
        ctx.fillStyle = "#4a3626"; ctx.font = "bold 68px serif";
        ctx.fillText(`${S.name} · ${S.age} 岁`, 540, 270);
        const hl = (E.highlights || []).slice(0, 5);
        let y = 378;
        ctx.textAlign = "left";
        for (let i = 0; i < hl.length; i++) {
          ctx.fillStyle = "#ad4536"; ctx.font = "bold 36px serif";
          ctx.fillText(String(i + 1).padStart(2, "0"), 150, y);
          ctx.strokeStyle = "rgba(173,69,54,.3)"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(230, y - 18); ctx.lineTo(930, y - 18); ctx.stroke();
          ctx.fillStyle = "#5a4632"; ctx.font = "40px serif";
          const th = wrapText(ctx, hl[i], 250, y, W - 380, 60);
          y += Math.max(th, 60) + 112;
        }
        // ===== 这一生：六阶段卡通人像时间轴（1:1 复刻网页版 e-snaps 胶片帧）=====
        if (snaps && snaps.length) {
          const tlY = 1308;
          ctx.textAlign = "center";
          ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
          ctx.fillText("这 一 生", 540, tlY);
          const d = 118, sg = 14, n = snaps.length;
          const tw = n * d + (n - 1) * sg, sx = (W - tw) / 2, ty = tlY + 34;
          snaps.forEach((v, i) => {
            const x = sx + i * (d + sg);
            // 胶片帧底卡
            ctx.fillStyle = "#f3e9d6";
            shareRounded(ctx, x, ty, d, d + 64, 12); ctx.fill();
            ctx.strokeStyle = "rgba(74,54,38,.28)"; ctx.lineWidth = 1.5; ctx.stroke();
            // 圆形成像
            ctx.save();
            ctx.beginPath(); ctx.arc(x + d / 2, ty + 56, d / 2 - 4, 0, Math.PI * 2); ctx.clip();
            ctx.drawImage(v.img, x + 4, ty + 4, d - 8, d - 8);
            ctx.restore();
            ctx.strokeStyle = "rgba(74,54,38,.4)"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(x + d / 2, ty + 56, d / 2 - 4, 0, Math.PI * 2); ctx.stroke();
            // 阶段 · 年龄
            ctx.fillStyle = "#5a4632"; ctx.font = "26px serif";
            ctx.fillText(`${v.st}·${v.age}岁`, x + d / 2, ty + d + 38);
          });
        }
        ctx.textAlign = "center";
        ctx.fillStyle = "#8c8578"; ctx.font = "30px serif";
        ctx.fillText(`经历了 ${E.stories || 0} 段故事`, 540, snaps && snaps.length ? 1660 : 1580);
        ctx.fillStyle = "#8c8578"; ctx.font = "26px serif";
        ctx.fillText("地球 online（国服公测版）· 一生结束", 540, 1820);
        return cv.toDataURL("image/png");
      }
      async function buildShareCards(S) {
        const E = STORY.ending(S);
        const snaps = await loadSnaps(S);
        return [cardEpitaph(S, E), cardArchive(S), cardHighlights(S, E, snaps)];
      }
      function shareCardsToRed(S, mt) {
        toast("正在生成分享卡片…");
        buildShareCards(S).then((urls) => {
          if (urls.some((u) => !u)) { toast("生成分享卡片失败，请重试"); return; }
          mt.postNote({
            title: `我的地球online结局 · ${S.name}`.slice(0, 20),
            content: S.shareTxt || "",
            pageType: "photo_publish",
            mediaInfo: { image_resources: urls.map((u) => ({ url: u })) },
          }).then(() => {}).catch((e) => toast((e && e.errMsg) || "分享未完成，请重试"));
        });
      }
      function saveCardsToAlbum(S, mt) {
        toast("正在保存卡片…");
        buildShareCards(S).then((urls) => {
          if (urls.some((u) => !u)) { toast("生成卡片失败，请重试"); return; }
          let i = 0;
          (function next() {
            if (i >= urls.length) { toast("三张卡片已保存到相册"); return; }
            mt.writeTempFile({ data: urls[i] })
              .then((r) => mt.saveImageToPhotosAlbum({ filePath: r.filePath })
                .then(() => { i++; next(); }, () => toast("保存中断，请重试")))
              .catch(() => toast("生成图片失败，请重试"));
          })();
        });
      }
      // ===== 示例人生 · 结局预览：URL 带 ?demo=end 时，直接虚拟一段完整人生并展示结局设计（不参与正常游玩流程）=====
      if (typeof location !== "undefined" && /[?&]demo=end\b/.test(location.search)) {
        (function demoEnd() {
          const R = Math.random, pick = (a) => a[Math.floor(R() * a.length)];
          // 复用真实出生抽签：省份按出生权重，城市按省内权重，性别 × 城乡按真实比例
          const p = weighted(), city = drawCity(p), { urban, male } = drawBirth(p);
          const name = pick(SUR) + pick(male ? MALE : FEM) + (R() < 0.6 ? pick(male ? MALE : FEM) : "");
          const le = +(p.le + (urban ? 2 : -2)).toFixed(1);
          S = { p, city, urban, male, name, le, a: solveA(le), age: 0, hp: 85, joy: 70, jb: 45 + R() * 25, iq: 30, money: 0, inc: 0, track: "", edu: 1, job: 1, retake: false,
            sit: "work", loc: locOfCity(city, urban), lvl: R(), cut: 1, kids: [], house: null, inv: "", peak: 0, low: 0, dy: null,
            chai: urban ? R() < 0.12 : p.t <= 2 && R() < 0.4, rel: 60, pick: "均衡", focus: "", fx: {}, wed: 0, date: 0, school: "", uni: "", tierK: 0, ky: 0, ez: 0,
            famPropDebt: 0, inhProp: 0, inhDebt: 0 };
          drawFam(S);
          S.pf = FLV[p.n] || {}; S.jb += S.pf.joy || 0;
          S.xq = urban && R() < [0.01, 0.073, 0.26, 0.495, 0.571, 0.62, 0.66, 0.7, 0.7, 0.7][S.fam];
          const nz = Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
          S.apt = Math.max(0.75, Math.min(1.25, 1 + 0.1 * nz)) + (urban ? 0.03 : 0) + [-0.02, 0, 0.02, 0.04][S.parEdu] + (S.xq ? 0.03 : 0) + (S.src === "pro" ? 0.03 : 0);
          S.Kb = S.Ka = S.KbPeak = S.iq;
          const nl = Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
          S.luck = Math.exp(1.1 * Math.max(-2.5, Math.min(2.5, nl)));
          S.Rf = 50 + 15 * R(); S.Rp = 40 + 15 * R(); S.Rw = 0; S.G = 0; relSync();
          const ns = Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
          S.soc = Math.max(-2, Math.min(3, 0.5 + ns));
          STORY.init(S);
          S.g = { face: Math.floor(R() * 4), skin: Math.floor(R() * 4), hair: Math.floor(R() * 4), mark: R() < 0.45 ? (R() < 0.5 ? 1 : 2) : 0 };
          // 虚拟一生：1944 年出生，享年 82，超过预期寿命
          S.y0 = new Date().getFullYear() - 82;
          S.age = 82; S.tags = new Set(); S.lt = null;
          S.juan = 7; S.study = 4; S.wt = 2; S.seen = {}; S.snaps = []; S.yinc = 0;
          S.track = "high"; S.edu = 4; S.uni = "985"; S.tierK = 4; S.ky = 1; S.school = "key";
          S.sit = "white"; S.job = 1.6; S.lvl = 1; S.cut = 1; S.loc = "prov"; S.xb = 1;
          S.hp = 52; S.joy = 68; S.iq = 55; S.rel = 72;
          S.money = 42; S.famCap = 18;                    // 现金 42 + 继承现金 18
          S.house = { P: 240, left: 6 };                  // 自购房 240 万，还剩 6 年贷款
          S.famProp = 88; S.famPropDebt = 12;             // 父母支持的婚房净值 88 − 借款 12
          S.inhProp = 120; S.inhDebt = 40;                // 继承的房 120 − 继承的债 40
          S.trust = 5;                                    // 信托年分红 5 万，按 20 倍资本化 = 100 万
          S.inc = 198; S.peak = 305; S.low = -3;
          S.fam0 = 1; S.fam = 1; S.src = null; S.srcSub = null;   // 出身第 2 级（困难家庭），最终约第 5 级 → 上升
          S.done = { kind_callback: 1, o_lottery_win: 1 };
          S.N = { kids: [{ uni: "985" }], bff: { n: "阿山" }, partner: { n: "小芸", wed: 1, letter: { line: "把日子过成彼此的样子。" } }, exes: [] };
          S.F = { promos: 3, gotLetter: 1, kindDesk: 1, caredParent: 1, dog: 1, ptmGo: 1 };
          S.story = 42;
          // 六张阶段头像：婴儿 → 儿童 → 少年 → 青年 → 中年 → 老年
          [[0, 0, 0, 60, 85], [8, 0, 0, 65, 88], [16, 1, 0, 70, 90], [30, 3, 0, 75, 82], [48, 5, 1, 72, 64], [76, 7, 2, 68, 52]].forEach(([a, j, w, jy, hp2]) => {
            S.age = a; S.juan = j; S.wt = w; S.joy = jy; S.hp = hp2;
            S.snaps.push({ age: a, svg: drawAvatar(S) });
          });
          S.age = 82; S.juan = 7; S.wt = 2; S.joy = 68; S.hp = 52;
          document.documentElement.classList.remove("is-ended");
          show("s-life"); $("feed").innerHTML = ""; $("today").innerHTML = ""; delete $("l-av").dataset.st; delete $("focus").dataset.k;
          paused = false; blocked = false; skipping = false; mult = 1; Q = [];
          keys(); render();
          log(SAR(S.p) ? `${S.name}出生在${S.p.n}的一个${famShow(S)}。` : `${S.name}出生在${S.p.n}${S.city ? S.city.n : ""}的一个${S.urban ? "城镇" : "农村"}家庭 · ${famShow(S)}。`, "big");
          log("这是一段示例人生（?demo=end）：为了让结局设计完整展示数据，直接虚拟到 82 岁。", "plain");
          die();
        })();
      }
    


      (() => {
        const box = document.getElementById("soft"), help = document.getElementById("soft-help");
        const sync = () => (help.textContent = box.checked ? "当前：温和模式。离世、流产、骗局等沉重情节只用一句话带过。" : "当前：正常模式。人生的生老病死都会完整讲述。");
        box.addEventListener("change", sync); sync();
      })();
    