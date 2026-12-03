const works = [
  {
    id: "01", title: "中华小厨", subtitle: "餐饮空间设计", english: "Chinese Restaurant", category: "INTERIOR SPACE", year: "2025",
    cover: "assets/img/work01-cover.jpg",
    description: "以中式古典元素为骨、烟火气为魂。实木家具与格栅屏风界定散客区与包厢，店内植竹引景，木饰面里藏一笔白色山水波纹。暖黄灯光与疏密得当的桌椅布局，共同兼顾就餐舒适度与私密性。",
    tags: ["SketchUp", "Enscape", "材质与灯光", "功能分区"], fact: "木 · 竹 · 暖光", scope: "门头 / 前厅 / 大堂 / 包厢",
    images: [
      { src: "assets/img/work01-plan.png", caption: "平面布局 · 功能分区", alt: "中华小厨平面布局与功能分区图" },
      { src: "assets/img/work01-reception.png", caption: "接待区 · 竹影山水", alt: "中华小厨接待区与竹影山水背景" },
      { src: "assets/img/work01-dining-hall.png", caption: "散座大厅 · 圆桌", alt: "中华小厨散座大厅圆桌区" },
      { src: "assets/img/work01-lounge.png", caption: "等候区 · 禅意座椅", alt: "中华小厨等候区与中式座椅" },
      { src: "assets/img/work01-private-room.png", caption: "包厢 · 竹叶屏风", alt: "中华小厨包厢与竹叶装饰屏风" }
    ]
  },
  {
    id: "02", title: "D&H 设计工作室", subtitle: "办公空间设计", english: "Design Studio", category: "WORKPLACE", year: "2025",
    cover: "assets/img/work02-cover.jpg",
    description: "以「创意赋能，设计共生」为理念的两层办公空间。黑白灰为基调，佐以跳脱的活力色；兼容办公、休息、洽谈与展示，结合自然采光提升通透感。配套完成平面布置、爆炸图与交通流线、光照、空气流动分析。",
    tags: ["AutoCAD", "SketchUp", "Enscape", "流线与光照"], fact: "黑白灰 + 活力色", scope: "两层空间 / 爆炸图 / 四类分析",
    images: [
      { src: "assets/img/work02-floorplans.png", caption: "平面布置 · 一层与二层", alt: "D&H 设计工作室一层与二层平面布置图" },
      { src: "assets/img/work02-circulation.png", caption: "流线分析 · 访客与员工动线", alt: "D&H 设计工作室访客与员工流线分析图" },
      { src: "assets/img/work02-exploded.png", caption: "空间爆炸图 · 两层结构", alt: "D&H 设计工作室两层空间爆炸分析图" },
      { src: "assets/img/work02-meeting-room.png", caption: "会议空间 · 投影墙", alt: "D&H 设计工作室大会议室与投影墙" },
      { src: "assets/img/work02-brainstorm.png", caption: "头脑风暴区 · 双屏工作台", alt: "D&H 设计工作室头脑风暴区双屏工作台" },
      { src: "assets/img/work02-private-office.png", caption: "独立办公间 · 主理人桌", alt: "D&H 设计工作室主理人独立办公间" }
    ]
  },
  {
    id: "03", title: "白族非遗文化展馆", subtitle: "展示空间设计", english: "Bai Heritage Museum", category: "EXHIBITION", year: "2025",
    cover: "assets/img/work03-cover.jpg",
    description: "位于云南昆明晋宁区的三层非遗文化展馆。外立面以舒展的白色曲面呼应水的意象，内部用自然光与柔和灯光铺陈白族扎染、木刻版画等非遗叙事，并以文化共同体为线索串联展陈动线。",
    tags: ["展厅动线", "展陈叙事", "三层平面", "交通流线"], fact: "文化叙事 · 光的展厅", scope: "三层平面 / 展陈空间 / 流线分析",
    images: [
      { src: "assets/img/work03-circulation.png", caption: "流线分析 · 员工与游客动线", alt: "白族非遗文化展馆员工与游客流线分析图" },
      { src: "assets/img/work03-floorplan.png", caption: "平面布置 · 一层与二层", alt: "白族非遗文化展馆一层与二层平面布置图" },
      { src: "assets/img/work03-atrium.png", caption: "入口大厅 · 曲面装置", alt: "白族非遗文化展馆入口大厅曲面装置" },
      { src: "assets/img/work03-lecture-hall.png", caption: "多功能教室 · 课桌阵列", alt: "白族非遗文化展馆多功能教室" },
      { src: "assets/img/work03-reception.png", caption: "接待区 · 服务台", alt: "白族非遗文化展馆接待服务台" },
      { src: "assets/img/work03-locker-area.png", caption: "休整区 · 储物柜", alt: "白族非遗文化展馆储物柜区域" },
      { src: "assets/img/work03-exhibition-wall.png", caption: "展陈墙面 · 非遗图文", alt: "白族非遗文化展馆非遗展品与图文展墙" }
    ]
  },
  {
    id: "04", title: "俞卄咖啡馆", subtitle: "建筑与空间设计", english: "Forest Cafe", category: "ARCHITECTURE", year: "2025",
    cover: "assets/img/work04-cover.jpg",
    description: "一座藏在林间的清水混凝土咖啡馆。以体块的切割、错动与悬挑生成建筑形态，围合出开放又亲密的院落；大开窗把树影与天光收进室内，营造现代工业感与温暖并存的停留体验。",
    tags: ["体块生成", "立面分析", "混凝土美学"], fact: "体块 · 光影 · 水泥", scope: "体块推演 / 建筑外观 / 立面分析",
    images: [
      { src: "assets/img/work04-a.jpg", caption: "外观 · 晨光", alt: "俞卄咖啡馆晨光中的建筑外观" },
      { src: "assets/img/work04-b.jpg", caption: "外观 · 黄昏", alt: "俞卄咖啡馆黄昏中的建筑外观" },
      { src: "assets/img/work04-c.jpg", caption: "体块生成分析", alt: "俞卄咖啡馆建筑体块生成分析图" }
    ]
  },
  {
    id: "05", title: "锦岸风华", subtitle: "居住空间设计", english: "Jin An Residence", category: "RESIDENTIAL", year: "2025",
    cover: "assets/img/work05-cover.jpg",
    description: "现代简约风全案：浅灰与米白为基调，深色柜体与大理石茶几压住层次；L 型布艺沙发与绿植带来松弛感，一体化书柜融合休闲与办公，大面积落地窗引入自然光。卧室延续同调材质，静谧而舒适。",
    tags: ["全屋定制", "软装搭配", "材质对比"], fact: "浅灰米白 · 深色柜体", scope: "客厅 / 餐厨 / 卧室",
    images: [
      { src: "assets/img/work05-a.jpg", caption: "客厅 · 酒柜", alt: "锦岸风华居住空间客厅与酒柜" },
      { src: "assets/img/work05-b.jpg", caption: "餐厨空间", alt: "锦岸风华居住空间厨房" },
      { src: "assets/img/work05-c.jpg", caption: "主卧 · 晨光", alt: "锦岸风华居住空间主卧" }
    ]
  },
  {
    id: "06", title: "玄黑 · 彩梦", subtitle: "儿童沉浸式非遗体验馆", english: "Black Pottery, Color Dreams", category: "IMMERSIVE SPACE", year: "2026",
    cover: "assets/img/work06-cover.jpg",
    description: "毕业设计。以「从玄黑到彩梦」为隐性叙事：玄黑承载龙山黑陶渗碳工艺的千年积淀，彩梦象征儿童创造力在暗空间中被唤醒后的绚烂释放。通过互动感应、光疗逻辑与色彩心理学，构建沉浸式美育场域。",
    tags: ["沉浸式叙事", "色彩心理学", "剖面与施工图"], fact: "玄黑 → 彩梦", scope: "剖面 / 施工图 / 爆炸图 / 效果图",
    images: [
      { src: "assets/img/work06-section-narrative.png", caption: "空间剖面 · 叙事场景", alt: "玄黑彩梦体验馆空间剖面与叙事场景" },
      { src: "assets/img/work06-exploded-axonometric.png", caption: "空间爆炸分析 · 三层构造", alt: "玄黑彩梦体验馆三层空间爆炸分析图" },
      { src: "assets/img/work06-first-floor-plan.png", caption: "一层平面布置", alt: "玄黑彩梦体验馆一层平面布置图" },
      { src: "assets/img/work06-second-floor-plan.png", caption: "二层平面布置", alt: "玄黑彩梦体验馆二层平面布置图" },
      { src: "assets/img/work06-master-plan.png", caption: "功能分区总平面", alt: "玄黑彩梦体验馆功能分区总平面图" },
      { src: "assets/img/work06-elevations-01.png", caption: "立面与剖面 · 一", alt: "玄黑彩梦体验馆立面与剖面图一" },
      { src: "assets/img/work06-elevations-02.png", caption: "立面与剖面 · 二", alt: "玄黑彩梦体验馆立面与剖面图二" },
      { src: "assets/img/work06-ceiling-elevations.png", caption: "顶面反射与立面图", alt: "玄黑彩梦体验馆顶面反射图与立面图" },
      { src: "assets/img/work06-immersive-screen.png", caption: "沉浸影像 · 岩画叙事", alt: "玄黑彩梦体验馆弧形沉浸影像与岩画叙事" },
      { src: "assets/img/work06-interactive-black.png", caption: "玄黑展区 · 互动展项", alt: "玄黑彩梦体验馆玄黑展区互动展项" },
      { src: "assets/img/work06-color-hall.png", caption: "彩梦展区 · 儿童观展", alt: "玄黑彩梦体验馆彩梦展区儿童观展场景" },
      { src: "assets/img/work06-lounge-corridor.png", caption: "休息长廊 · 柔和动线", alt: "玄黑彩梦体验馆休息长廊与柔和动线" }
    ]
  }
];

const gallery = [
  { src: "assets/img/poster-beijing-past-present.jpg", type: "poster", title: "古今北京", en: "POSTER / BEIJING PAST & PRESENT" },
  { src: "assets/img/poster-bell-towers.jpg", type: "poster", title: "钟鼓楼", en: "POSTER / BELL & DRUM TOWERS" },
  { src: "assets/img/poster-kashgar.jpg", type: "poster", title: "大美新疆 · 喀什", en: "POSTER / KASHGAR" },
  { src: "assets/img/poster-chongqing.jpg", type: "poster", title: "重庆", en: "POSTER / CHONG QING" },
  { src: "assets/img/photo-bridge-night.jpg", type: "photo", title: "夜色中的桥", en: "PHOTOGRAPHY / BRIDGE AT NIGHT" },
  { src: "assets/img/photo-plum-architecture.jpg", type: "photo", title: "花与建筑", en: "PHOTOGRAPHY / PLUM & ARCHITECTURE" },
  { src: "assets/img/photo-harbor-ship.jpg", type: "photo", title: "港口与船", en: "PHOTOGRAPHY / HARBOR" },
  { src: "assets/img/photo-sunset-bridge.jpg", type: "photo", title: "日落时分", en: "PHOTOGRAPHY / SUNSET" }
];

const experiences = [
  {
    category: "internship", type: "实习 / INTERNSHIP", number: "01", date: "2026.01 — 2026.03", title: "室内设计师助理", role: "方案设计 · 效果图 · 项目协作", company: "德州乾艺装饰材料有限公司", metric: "100+", metricLabel: "累计设计出图 / 张",
    points: [
      ["方案与出图", "参与方案设计与效果图制作，运用 SketchUp、Enscape、CAD 累计出图 100 余张。"],
      ["设计优化", "结合客户预算与材料工艺提出设计建议，持续评估并优化方案。"],
      ["项目跟进", "跟进项目进展，协助处理设计与施工中的衔接问题。"]
    ]
  },
  {
    category: "internship", type: "实习 / INTERNSHIP", number: "02", date: "2025.01", title: "室内设计师助理", role: "需求整理 · 方案评估 · 效果表达", company: "同轩装修装饰工程有限公司", metric: "CAD", metricLabel: "SU / ENSCAPE / 方案协作",
    points: [
      ["需求与方案", "协助设计师理解并整理客户需求，参与方案设计及效果图制作。"],
      ["可实施性", "从可实施性出发协助评估方案，提出调整与优化建议。"],
      ["协作交付", "在协作中跟进项目进度，保障设计表达与最终效果一致。"]
    ]
  },
  {
    category: "campus", type: "课程设计 / COURSE PROJECT", number: "03", date: "2025.04 — 2025.05", title: "白族非遗文化展馆", role: "项目组长 · 三人小组", company: "2000+ ㎡完整展陈方案 / 7 个功能分区", metric: "88", metricLabel: "课程评分 · 9 个文化符号",
    points: [
      ["方案统筹", "带领 3 人小组完成展馆全流程设计，产出 2000+ ㎡完整展陈方案，涵盖 7 个功能分区。"],
      ["文化转译", "收集分析白族非遗视觉素材与大众认知，提炼 9 个高辨识度文化符号，确立展陈主线。"],
      ["协作交付", "协调组内分工与进度，化解风格差异与意见分歧，推动方案按期交付，课程评分 88 分。"]
    ]
  },
  {
    category: "campus", type: "校园活动 / CAMPUS EVENT", number: "04", date: "2024.04", title: "「艺苑杯」校园十佳歌手大赛", role: "策划设计组长 · 现场总控", company: "设计艺术学院", metric: "5%+", metricLabel: "活动报名覆盖率 · 学院在校生",
    points: [
      ["项目统筹", "主导设计艺术学院「艺苑杯」十佳歌手大赛，独立负责整体方案策划与现场总控，确保活动全流程安全有序推进。"],
      ["宣发引流", "搭建「主视觉海报 + 社群互动」立体宣发矩阵，联动班级群与线下宣传，推动活动话题在校园持续发酵。"],
      ["活动效果", "活动报名覆盖率达学院在校生 5% 以上。"]
    ]
  },
  {
    category: "campus", type: "志愿服务 / VOLUNTEER", number: "05", date: "VOLUNTEER SERVICE", title: "志愿者服务", role: "现场执行 · 秩序维护", company: "高强度人流环境下的现场协作", metric: "300+", metricLabel: "单日服务人次 · 零失误",
    points: [
      ["现场执行", "负责单日 300+ 人次的现场检测与登记工作，在高强度人流压力下保持零失误。"],
      ["秩序维护", "协助现场人流疏导与突发情况处理，有效降低拥堵风险，保障现场秩序井然。"]
    ]
  },
  {
    category: "campus", type: "院学生会 / STUDENT UNION", number: "06", date: "2022 — 2026", title: "院学生会干部", role: "文艺部部长 · 六人团队", company: "院级赛事策划与全流程执行", metric: "10+", metricLabel: "任职期间统筹赛事 / 项",
    points: [
      ["统筹与策划", "任文艺部部长，带 6 人团队统筹院级赛事 10+ 项，主笔方案撰写与赛制规划，牵头选手招募及场地、评委、经费等资源对接，推动全流程落地。"],
      ["现场执行与复盘", "担任决赛现场总负责人，主持流程推进与突发状况处置；赛后组织数据复盘。"]
    ]
  }
];

function renderWorks() {
  const list = document.querySelector("#work-grid");
  list.innerHTML = works.map((work) => `
    <article class="work-item reveal">
      <button class="work-row" type="button" data-work="${work.id}" data-title="${work.title}" data-cover="${work.cover}" data-number="${work.id} / 06" aria-label="查看${work.title}项目详情">
        <span class="work-main">
          <span class="work-title">${work.title}</span>
          <span class="work-subtitle">${work.subtitle}</span>
        </span>
        <span class="work-foot">
          <span class="work-english">${work.year} / ${work.english}</span>
          <span class="work-number">${work.id}</span>
          <svg class="work-arrow" viewBox="0 0 48 16" aria-hidden="true"><path d="M0 8h45M37 1l8 7-8 7"/></svg>
        </span>
      </button>
    </article>
  `).join("");
}

function renderGallery() {
  const track = document.querySelector("#gallery-track");
  track.innerHTML = gallery.map((item, index) => `
    <button class="gallery-item" type="button" data-gallery="${index}" data-type="${item.type}" aria-label="查看大图：${item.title}">
      <span class="gallery-thumb"><img src="${item.src}" alt="${item.title}" loading="lazy" draggable="false"><span class="gallery-number">0${index + 1}</span></span>
      <span class="gallery-card-copy"><strong>${item.title}</strong><span>${item.en}</span></span>
    </button>
  `).join("");
}

function renderExperiences() {
  const grid = document.querySelector("#experience-grid");
  grid.innerHTML = experiences.map((item) => `
    <article class="experience-card reveal" data-category="${item.category}">
      <details>
        <summary>
          <span class="experience-top"><span>${item.type}</span><span>${item.number}</span></span>
          <span class="experience-date">${item.date}</span>
          <h3>${item.title}</h3>
          <p class="experience-role">${item.role}</p>
          <p class="experience-company">${item.company}</p>
          <span class="experience-metric"><strong>${item.metric}</strong><span>${item.metricLabel}</span></span>
          <span class="experience-more" aria-hidden="true">+</span>
        </summary>
        <ul class="experience-details">
          ${item.points.map(([title, text]) => `<li><strong>${title}：</strong>${text}</li>`).join("")}
        </ul>
      </details>
    </article>
  `).join("");
}

const projectDialog = document.querySelector("#project-dialog");
const projectContent = document.querySelector("#project-dialog-content");
const imageDialog = document.querySelector("#image-dialog");

function syncDialogState() {
  document.body.classList.toggle("dialog-open", projectDialog.open || imageDialog.open);
}

function openProject(id) {
  const work = works.find((item) => item.id === id);
  if (!work) return;
  projectContent.innerHTML = `
    <div class="project-hero">
      <img src="${work.cover}" alt="${work.title}项目主图">
      <div class="project-hero-copy"><span>PROJECT ${work.id} / ${work.category} / ${work.year}</span><h2 id="dialog-title">${work.title}</h2><p>${work.subtitle} · ${work.english}</p></div>
    </div>
    <div class="project-content">
      <div class="project-intro">
        <p class="project-description">${work.description}</p>
        <dl class="project-facts"><div><dt>核心表达</dt><dd>${work.fact}</dd></div><div><dt>设计范围</dt><dd>${work.scope}</dd></div><div><dt>项目年份</dt><dd>${work.year}</dd></div></dl>
      </div>
      <div class="project-tags">${work.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      <div class="project-images" data-project="${work.id}">${work.images.map((image) => `<figure><img src="${image.src}" alt="${image.alt}" loading="lazy"><figcaption>${image.caption}</figcaption></figure>`).join("")}</div>
    </div>
  `;
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
  syncDialogState();
}

function openImage(index) {
  const item = gallery[index];
  if (!item) return;
  const image = document.querySelector("#image-dialog-img");
  image.src = item.src;
  image.alt = item.title;
  document.querySelector("#image-dialog-caption").textContent = `${item.en} · ${item.title}`;
  imageDialog.showModal();
  syncDialogState();
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

renderWorks();
renderGallery();
renderExperiences();

/* 线稿描出顺序：按手绘红笔标注的先后，从左向右一笔一笔推进
   桌面线 → 思考气泡 → 左边人物（头 → 五官 → 领口 → 肩 → 手）→
   两人之间的连线 → 右边人物（头 → 右侧轮廓与手臂）→ 右侧大卷线 → 笔尖收尾 */
const ABOUT_STROKE_ORDER = [
  0,                                    /* 左侧桌面线 */
  23, 24,                               /* 思考气泡 / 气泡尾巴 */
  3, 4, 19, 20, 5,                      /* 左人：头 → 五官 → 脖子 → 领口 */
  21, 22,                               /* 左人：左右肩 */
  6, 10, 7,                             /* 左人：手臂与手 */
  8, 9,                                 /* 桌面上的两笔小线 */
  2,                                    /* 中间桌面线 */
  29,                                   /* 两人之间的连线（红笔 ①） */
  18, 11, 12, 13, 14, 15, 16, 17,       /* 右人：发 → 头 → 五官 → 双臂（红笔 ②） */
  30,                                   /* 右侧大卷线：由上向右、绕回胸前再落笔（红笔 ②③④） */
  25, 27, 28, 26,                       /* 笔尖与底部小弧（红笔 ③④） */
  1                                     /* 右侧桌面线收尾 */
];

function orderAboutIllustrationStrokes() {
  const paths = Array.from(document.querySelectorAll(".about-section .about-illustration path"));
  if (!paths.length) return;
  paths.forEach((path, index) => {
    const step = ABOUT_STROKE_ORDER.indexOf(index);
    path.style.setProperty("--i", (step === -1 ? ABOUT_STROKE_ORDER.length : step) + 1);
  });
}
orderAboutIllustrationStrokes();

const workPreview = document.querySelector("#work-preview");
const workPreviewImage = document.querySelector("#work-preview-img");
const workPreviewTitle = document.querySelector("#work-preview-title");
const workPreviewNumber = document.querySelector("#work-preview-number");

const workGrid = document.querySelector("#work-grid");

/* 以最长的标题文本框为基准，统一六个文本框的高度 */
function syncWorkMainHeight() {
  if (!workGrid) return;
  const mains = Array.from(workGrid.querySelectorAll(".work-main"));
  if (!mains.length) return;
  workGrid.style.removeProperty("--work-main-h");
  const tallest = Math.max(...mains.map((item) => Math.ceil(item.getBoundingClientRect().height)));
  workGrid.style.setProperty("--work-main-h", `${tallest}px`);
}
syncWorkMainHeight();
window.addEventListener("resize", syncWorkMainHeight);
if (document.fonts?.ready) document.fonts.ready.then(syncWorkMainHeight);

/* 预览图固定在该列标题下方（不再跟随鼠标），同时把整排竖框向下延长到图片下沿之外 */
function anchorWorkPreview(row) {
  const column = row.getBoundingClientRect();
  const title = row.querySelector(".work-main").getBoundingClientRect();
  const list = workGrid.getBoundingClientRect();
  const margin = 24;

  /* 水平：与该列中心线重合；必要时收窄图片，避免为了留在视口内而偏移中心 */
  const x = column.left + column.width / 2;
  const maxWidth = 2 * Math.min(window.innerWidth - margin - x, x - margin);
  if (maxWidth < workPreview.offsetWidth) {
    workPreview.style.width = `${Math.max(280, Math.floor(maxWidth))}px`;
  } else {
    workPreview.style.removeProperty("width");
  }
  const width = workPreview.offsetWidth;
  const height = workPreview.offsetHeight;

  /* 垂直：紧贴该列标题下沿，绝不压住标题文字 */
  let top = title.bottom + 24;
  if (top + height > window.innerHeight - margin) top = Math.max(column.top + 88, window.innerHeight - margin - height);

  workPreview.style.setProperty("--x", `${Math.round(x)}px`);
  workPreview.style.setProperty("--y", `${Math.round(top + height / 2)}px`);

  /* 说明文字下移到图片下方 */
  const foot = row.querySelector(".work-foot");
  const footTop = foot.getBoundingClientRect().top;
  const shift = Math.max(0, Math.round(top + height + 12 - footTop));
  row.style.setProperty("--foot-shift", `${shift}px`);

  /* 竖框延长量：包住下移后的说明文字；图片没探出作品区时保持 0 */
  const extra = Math.max(0, top + height + 48 - list.bottom);
  workGrid.style.setProperty("--frame-extra", `${Math.round(extra)}px`);
  workGrid.classList.toggle("is-previewed", extra > 1);
}

function resetWorkFoot() {
  document.querySelectorAll(".work-row").forEach((row) => row.style.removeProperty("--foot-shift"));
}

function showWorkPreview(row) {
  const switching = workPreview.classList.contains("visible");
  resetWorkFoot();
  workPreviewImage.src = row.dataset.cover;
  workPreviewImage.alt = `${row.dataset.title}示意图`;
  workPreviewTitle.textContent = row.dataset.title;
  workPreviewNumber.textContent = row.dataset.number;
  /* 首次出现直接在锚点淡入；从一列移到另一列时保留横向滑动 */
  workPreview.style.transition = switching ? "" : "opacity .3s var(--ease)";
  anchorWorkPreview(row);
  workPreview.classList.add("visible");
}

function hideWorkPreview() {
  workPreview.classList.remove("visible");
  workPreview.style.transition = "";
  workGrid.classList.remove("is-previewed");
  workGrid.style.setProperty("--frame-extra", "0px");
  resetWorkFoot();
}

document.querySelectorAll(".work-row").forEach((row) => {
  row.addEventListener("click", () => openProject(row.dataset.work));
  row.addEventListener("pointerenter", () => showWorkPreview(row));
  row.addEventListener("pointerleave", hideWorkPreview);
  row.addEventListener("focus", () => showWorkPreview(row));
  row.addEventListener("blur", hideWorkPreview);
});
window.addEventListener("scroll", hideWorkPreview, { passive: true });
window.addEventListener("resize", hideWorkPreview);
document.querySelectorAll(".gallery-item").forEach((button) => button.addEventListener("click", () => openImage(Number(button.dataset.gallery))));
document.querySelectorAll(".dialog-close").forEach((button) => button.addEventListener("click", () => closeDialog(button.closest("dialog"))));
[projectDialog, imageDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("close", syncDialogState);
});

const menuButton = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector("#site-menu");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuPanel.setAttribute("aria-hidden", String(!open));
  menuPanel.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.querySelector(".menu-label").textContent = open ? "CLOSE" : "MENU";
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menuPanel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") setMenu(false);
});

/* 回到顶部：#home 在 sticky 首屏里，无论滚到哪里它都「贴」在视口顶部，
   浏览器对 sticky 目标做锚点定位时会原地不动，所以这里改为手动滚动 */
document.querySelectorAll('a[href="#home"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", "#home");
  });
});

const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach((button) => button.addEventListener("click", () => {
  filterButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".experience-card").forEach((card) => {
    card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
  });
}));

/* 竖排侧标（INTRODUCTION / WORKFLOW / SELECTED WORKS / EXPERIENCE）：
   先短竖线从下向上生长、文字随后淡入；侧标动画播完后，所在区块的内容动画才允许开始。
   用 WeakMap 记录每个区块侧标的状态，内容先进入视口时排队等待，只触发一次 */
const RAIL_LABEL_MS = 1700; /* 竖线 1s + 文字延迟 1s（与竖线同时起算，播完于 1.7s）+ 淡入 .7s */
const railLabelState = new WeakMap();
/* 记录每个区块标题开始浮现的时刻：同一区块的内容要等标题淡完再开始 */
const HEADING_LEAD_MS = 2500; /* WORKFLOW 标题缓慢淡入（2.2s / 位移 2.4s）+ 约 0.1s 间隔，见 styles.css */
const headingShownAt = new WeakMap();
function finishRailLabel(state) {
  if (!state || state.done) return;
  state.done = true;
  if (state.fallback) { clearTimeout(state.fallback); state.fallback = 0; }
  state.queue.splice(0).forEach((callback) => callback());
}
function afterRailLabel(section, callback) {
  if (!section || !section.querySelector(".section-label")) { callback(); return; }
  let state = railLabelState.get(section);
  if (!state) { state = { done: false, queue: [] }; railLabelState.set(section, state); }
  if (state.done) { callback(); return; }
  state.queue.push(callback);
  /* 快速滚动或锚点跳转可能整段越过侧标，此时 IntersectionObserver 不再回调，队列会一直卡住；
     兜底在侧标动画时长后放行，并补上侧标自身的可见态 */
  if (!state.fallback) {
    state.fallback = setTimeout(() => {
      section.querySelectorAll(".section-label").forEach((label) => label.classList.add("is-visible"));
      finishRailLabel(state);
    }, RAIL_LABEL_MS + 300);
  }
}
const railLabelObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const label = entry.target;
    label.classList.add("is-visible");
    observer.unobserve(label);
    const section = label.closest("section");
    let state = railLabelState.get(section);
    if (!state) { state = { done: false, queue: [] }; railLabelState.set(section, state); }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finishRailLabel(state);
    else setTimeout(() => finishRailLabel(state), RAIL_LABEL_MS);
  });
}, { threshold: .08, rootMargin: "0px 0px -40px" });
document.querySelectorAll(".section-label").forEach((label) => railLabelObserver.observe(label));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    observer.unobserve(element);
    /* 作品区插画不等竖排侧标播完（约 1.7s），进入视口即淡入 */
    if (element.classList.contains("works-emblem")) {
      element.classList.add("is-visible");
      return;
    }
    afterRailLabel(element.closest("section"), () => {
      element.classList.add("is-visible");
      if (element.classList.contains("section-heading")) {
        headingShownAt.set(element.closest("section"), performance.now());
      }
    });
  });
}, { threshold: .08, rootMargin: "0px 0px -40px" });
document.querySelectorAll(".reveal").forEach((element) => {
  if (element.closest(".about-section, .about-overlay") || element.classList.contains("gallery-feature")) return;
  revealObserver.observe(element);
});
/* 浮层内的 CHAPTER 2 以浮层自身为滚动容器 */
const aboutWorksLabel = document.querySelector(".about-works-copy > span");
const aboutOverlayRoot = document.querySelector("#about-overlay");
if (aboutWorksLabel && aboutOverlayRoot) {
  const overlayLabelObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { root: aboutOverlayRoot, threshold: .08 });
  overlayLabelObserver.observe(aboutWorksLabel);
}

/* 「关于我」章节：插画先描出 → 标题文字 → 每行中文逐字 → 所有中文完成后三行英文一起淡入 */
const aboutSection = document.querySelector(".about-section");
if (aboutSection) {
  /* 标题前的短竖线：横向贴在贯穿页面的长竖线上（区块左边缘 = --rail-w），
     纵向与标题顶边对齐；字体加载完或窗口尺寸变化时重算，避免错位 */
  const aboutBar = aboutSection.querySelector(".about-rail-bar");
  const aboutHeading = aboutSection.querySelector(".section-heading");
  const alignAboutBar = () => {
    if (!aboutBar || !aboutHeading) return;
    aboutBar.style.top = aboutHeading.offsetTop + "px";
  };
  alignAboutBar();
  window.addEventListener("resize", alignAboutBar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignAboutBar);
  const aboutObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const section = entry.target;
      const rows = Array.from(section.querySelectorAll(".about-row"));
      const show = (element) => element && element.classList.add("is-visible");
      /* ① 插画先进入，按笔画顺序描出 */
      show(section.querySelector(".about-illustration"));
      /* ② 标题文字随后出现，短竖线与标题同时从上往下生长 1s */
      setTimeout(() => {
        show(aboutBar);
        show(section.querySelector(".section-heading"));
      }, 1500);
      /* ③ 每行标题随行容器淡入，中文再逐字展开（CSS 延迟 400ms 起） */
      const rowStart = 2100;
      const rowStep = 220;
      rows.forEach((row, index) => setTimeout(() => show(row), rowStart + index * rowStep));
      /* ④ 最后一个中文字的淡入动画一结束，立刻让三行英文一起入场 */
      const lastRow = rows[rows.length - 1];
      const lastChars = lastRow ? lastRow.querySelectorAll("p > .char") : [];
      const lastChar = lastChars[lastChars.length - 1];
      let enShown = false;
      const showEn = () => {
        if (enShown) return;
        enShown = true;
        section.classList.add("about-en-in");
      };
      if (lastChar) {
        lastChar.addEventListener("transitionend", (event) => {
          if (event.propertyName === "opacity") showEn();
        });
        /* 中文用 ease-out 淡入：视觉上已完全显示时立刻接英文，不等过渡曲线尾段 */
        const checkCnDone = () => {
          if (enShown) return;
          if (parseFloat(getComputedStyle(lastChar).opacity) >= 0.99) { showEn(); return; }
          requestAnimationFrame(checkCnDone);
        };
        requestAnimationFrame(checkCnDone);
        setTimeout(showEn, 5000); /* 兜底：动画事件或轮询未触发时仍显示英文 */
      } else {
        setTimeout(showEn, rowStart + rows.length * rowStep + 600);
      }
      observer.unobserve(section);
    });
  }, { threshold: .08, rootMargin: "0px 0px -40px" });
  aboutObserver.observe(aboutSection);
}

/* 「像」满屏版：接近完整滑入视口后 竖排标题 → 两个直角 → 大字，节奏放慢 */
const galleryFeature = document.querySelector(".gallery-feature");
if (galleryFeature) {
  const galleryObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      galleryFeature.classList.add("gf-text");
      setTimeout(() => galleryFeature.classList.add("gf-brackets"), 1250);
      setTimeout(() => galleryFeature.classList.add("gf-char"), 2250);
      observer.unobserve(galleryFeature);
    });
  }, { threshold: .9, rootMargin: "0px" });
  galleryObserver.observe(galleryFeature);
}

/* 「关于我」浮层第二屏：滑到列表时 标题 → 每段中文 → 所有英文，三段依次出现。
   浮层本身是独立滚动容器，直接监听它的 scrollTop，比用视口 IntersectionObserver 更可靠 */
const aboutOverlayList = document.querySelector(".about-overlay .about-list");
const aboutOverlayScroller = document.querySelector("#about-overlay");
const aboutFirstScreen = document.querySelector(".about-overlay .about-first-screen");
function revealAboutOverlayList() {
  if (!aboutOverlayList) return;
  /* 离开第一屏后才显示左侧竖排标签，避免和通栏居中的名字区重叠 */
  const scrolled = aboutOverlayScroller ? aboutOverlayScroller.scrollTop : 0;
  const passedFirst = scrolled > (aboutFirstScreen ? aboutFirstScreen.offsetHeight * .55 : 0);
  aboutOverlayScroller?.classList.toggle("is-list", passedFirst);
  if (aboutOverlayList.classList.contains("al-title")) return;
  const rect = aboutOverlayList.getBoundingClientRect();
  if (rect.top < window.innerHeight * .9 && rect.bottom > window.innerHeight * .1) {
    /* 标题四行依次（0/160/320/480ms）→ 中文四行依次（700ms 起）→ 英文四行一起（1750ms） */
    aboutOverlayList.classList.add("al-title");
    setTimeout(() => aboutOverlayList.classList.add("al-cn"), 700);
    setTimeout(() => aboutOverlayList.classList.add("al-en"), 1750);
  }
}
if (aboutOverlayList) {
  aboutOverlayScroller?.addEventListener("scroll", revealAboutOverlayList, { passive: true });
  window.addEventListener("resize", revealAboutOverlayList);
}

const reduceMotionFlow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const workflowObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const card = entry.target;
    const offset = Array.prototype.indexOf.call(card.parentElement.children, card) * 120;
    const stages = [["wf-arrow", 0], ["wf-line", 500], ["wf-icon", 1650], ["wf-text", 2500]];
    observer.unobserve(card);
    /* 侧标播完 → 标题淡完，卡片才开始：箭头 → 横线 → 图标 → 文字 */
    const section = card.closest("section");
    afterRailLabel(section, () => {
      if (reduceMotionFlow) {
        stages.forEach(([name]) => card.classList.add(name));
      } else {
        /* 标题和卡片同时在视口里时，等标题淡完（同一区块的后续卡片不再重复等待） */
        const shownAt = section ? headingShownAt.get(section) : undefined;
        const headingWait = shownAt ? Math.max(0, HEADING_LEAD_MS - (performance.now() - shownAt)) : 0;
        stages.forEach(([name, delay]) => setTimeout(() => card.classList.add(name), headingWait + offset + delay));
      }
    });
  });
}, { threshold: .08, rootMargin: "0px 0px -40px" });
document.querySelectorAll(".workflow-step").forEach((step) => workflowObserver.observe(step));

const header = document.querySelector("#site-header");
const progress = document.querySelector(".scroll-progress span");
const headerLogo = document.querySelector(".header-logo");
const introSection = document.querySelector("#about");
const heroStage = document.querySelector(".hero-stage");
const heroScreen = document.querySelector(".hero");
const heroWordmark = document.querySelector(".hero-wordmark");
const sideRail = document.querySelector(".side-rail");
const footerCta = document.querySelector(".footer-cta");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let ticking = false;
function updateScrollUI() {
  const y = window.scrollY;
  const heroHeight = heroStage ? heroStage.offsetHeight : window.innerHeight;
  const introTop = introSection ? introSection.getBoundingClientRect().top + y : 0;
  const introHeight = introSection ? introSection.offsetHeight : 0;

  header.classList.toggle("scrolled", y > 30);
  /* 页脚通栏深色区进入视口时隐藏固定栅格线，避免线条横穿色块 */
  if (sideRail && footerCta) {
    sideRail.style.opacity = footerCta.getBoundingClientRect().top < window.innerHeight ? "0" : "";
  }
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${total > 0 ? Math.min(y / total, 1) : 0})`;

  /* 首屏左侧竖排 WORLD 随下滑淡出（0 → 半个首屏高度），回到顶部时交回 CSS 的入场淡入 */
  if (heroWordmark) {
    if (y > 0) {
      heroWordmark.style.transition = "none";
      heroWordmark.style.opacity = Math.max(0, 1 - y / (heroHeight * .5)).toFixed(3);
    } else {
      heroWordmark.style.transition = "";
      heroWordmark.style.opacity = "";
    }
  }

  if (headerLogo && introSection) {
    const start = introTop - window.innerHeight * .2;
    const end = introTop + introHeight;
    const ratio = (y - start) / (end - start);
    headerLogo.style.opacity = Math.min(Math.max(ratio, 0), 1).toFixed(3);
  }

  /* 上滑覆盖期间：首屏不再缩放，仅随覆盖过程轻微压暗 */
  if (heroScreen && !reduceMotion) {
    const p = Math.min(Math.max(y / (heroHeight || 1), 0), 1);
    heroScreen.style.filter = `brightness(${(1 - p * .16).toFixed(3)})`;
  }
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateScrollUI);
    ticking = true;
  }
}, { passive: true });
updateScrollUI();

(() => {
  const heroTitle = document.querySelector("#hero-title");
  const typingText = heroTitle?.querySelector(".typing-text");
  const splitIntro = (element) => {
    let index = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const fragment = document.createDocumentFragment();
          [...child.textContent].forEach((char) => {
            const span = document.createElement("span");
            span.className = "char";
            span.style.setProperty("--i", index++);
            span.textContent = char;
            fragment.appendChild(span);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
          walk(child);
        }
      });
    };
    walk(element);
  };
  document.querySelectorAll(".hero-intro h2, .hero-intro p, .thought, .about-section .about-row > p").forEach(splitIntro);
  /* 每行英文各自从 0 编号：跨行累积会让第三行译文的延迟被前两行叠加，出现得越来越晚 */
  document.querySelectorAll(".about-section .about-en").forEach((en) => {
    en.querySelectorAll(".char").forEach((char, index) => char.style.setProperty("--i", index));
  });
  if (heroTitle && typingText) {
    const message = "welcome";
    typingText.textContent = "";
    const type = (index = 0) => {
      typingText.textContent = message.slice(0, index);
      if (index < message.length) {
        setTimeout(() => type(index + 1), 80);
        return;
      }
      heroTitle.classList.add("is-typed");
    };
    setTimeout(() => type(1), 300);
  }
  /* 首屏加载/入场未完成前强制锁死滚动：拦截滚轮、触摸、方向键与程序化滚动，
     任何位移都被拉回顶部；只有图片解码、window load、入场动画全部完成后才解锁 */
  const root = document.documentElement;
  const heroArt = document.querySelector(".hero-wordmark img");
  const artReady = heroArt && !heroArt.complete
    ? new Promise((resolve) => {
        heroArt.addEventListener("load", resolve, { once: true });
        heroArt.addEventListener("error", resolve, { once: true });
      })
    : Promise.resolve();
  const loadReady = document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  /* 入场序列：stage-2 900ms、stage-3 1500ms，书本 transform 1.1s 到约 2600ms 结束 */
  const staged = new Promise((resolve) => setTimeout(resolve, 2700));

  const pinTop = () => {
    if (window.scrollY !== 0) window.scrollTo({ top: 0, behavior: "instant" });
  };
  const blockScroll = (event) => event.preventDefault();
  const blockKeys = (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " ", "Spacebar"].includes(event.key)) {
      event.preventDefault();
    }
  };
  const unlock = () => {
    root.classList.remove("is-scroll-locked");
    window.removeEventListener("wheel", blockScroll, true);
    window.removeEventListener("touchmove", blockScroll, true);
    window.removeEventListener("keydown", blockKeys, true);
    window.removeEventListener("scroll", pinTop, true);
  };
  const skipLock = reduceMotion || !!location.hash || window.scrollY > 4;
  if (skipLock) {
    unlock();
  } else {
    window.addEventListener("wheel", blockScroll, { passive: false, capture: true });
    window.addEventListener("touchmove", blockScroll, { passive: false, capture: true });
    window.addEventListener("keydown", blockKeys, true);
    window.addEventListener("scroll", pinTop, true);
    pinTop();
    Promise.all([artReady, loadReady, fontsReady, staged]).then(unlock);
    /* 兜底：任何一项卡住也不能永久把页面锁死 */
    setTimeout(unlock, 12000);
  }

  setTimeout(() => document.body.classList.add("hero-stage-2"), 900);
  setTimeout(() => document.body.classList.add("hero-stage-3"), 1500);
})();

const navLinks = document.querySelectorAll(".desktop-nav a[data-section]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const activeSection = entry.target.id === "workflow" ? "works" : entry.target.id;
    navLinks.forEach((link) => {
      const active = link.dataset.section === activeSection;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60%", threshold: 0 });
document.querySelectorAll("main section[id], footer[id]").forEach((section) => sectionObserver.observe(section));

/* 把短文案拆成单字，交给 CSS 做逐字显隐（如 View Details） */
document.querySelectorAll("[data-split]").forEach((element) => {
  const characters = [...element.textContent.trim()];
  element.textContent = "";
  element.style.setProperty("--n", characters.length);
  characters.forEach((character, index) => {
    const span = document.createElement("span");
    span.className = "char";
    span.style.setProperty("--i", index);
    span.textContent = character === " " ? "\u00A0" : character;
    element.appendChild(span);
  });
});

(() => {
  const overlay = document.querySelector("#about-overlay");
  const trigger = document.querySelector("[data-about-open]");
  const shell = overlay?.querySelector(".about-shell");
  if (!overlay || !trigger) return;
  const openAbout = () => {
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("about-open");
    overlay.querySelectorAll(".reveal").forEach((element) => {
      if (!element.closest(".about-list")) element.classList.add("is-visible");
    });
    /* 打开时补一次检测：列表已经在视口内（窄屏 / 短屏）时不必等滚动就显示 */
    setTimeout(revealAboutOverlayList, 80);
  };
  const closeAbout = (focusTrigger = true) => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("about-open");
    if (focusTrigger) trigger.focus({ preventScroll: true });
  };
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openAbout();
  });
  /* 认识我里的空间作品入口：先收起浮层，落到 WORKFLOW，再由用户继续下滑 */
  overlay.querySelector("[data-works-jump]")?.addEventListener("click", (event) => {
    event.preventDefault();
    closeAbout(false);
    document.querySelector("#workflow")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  /* 点击浮层空白（外壳留白区域）关闭 */
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay || event.target === shell) closeAbout();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) closeAbout();
  });
})();
