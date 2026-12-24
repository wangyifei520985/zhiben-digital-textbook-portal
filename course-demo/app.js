const chapters = [
  {
    id: "chapter-1",
    number: "01",
    title: "1.1 机器人传感器的组成与分类",
    shortTitle: "传感器组成与分类",
    points: 3,
    tasks: 4,
    resources: 6,
    students: 126,
    mastery: 84,
    reading: 91,
    completion: 86,
    discussion: 74,
    practice: 70,
    change: "+4%",
    ai: "学生能够区分内部与外部传感器，但“传感器在机器人控制链中的位置”仍有混淆，建议补充系统框图任务。",
    taskTemplates: {
      pre: [
        {
          icon: "book-open-check",
          tag: "教材精读",
          title: "阅读机器人传感器组成",
          note: "教材页码 001-008",
          meta: "108 / 126 已完成",
          tone: "blue"
        },
        {
          icon: "circle-help",
          tag: "预测题",
          title: "传感器类型快速判断",
          note: "5 道题 · 自动判分",
          meta: "101 / 126 已完成",
          tone: "amber"
        }
      ],
      in: [
        {
          icon: "presentation",
          tag: "课堂互动",
          title: "传感器与机器人系统配对",
          note: "拖动配对 · 实时统计",
          meta: "课堂发布",
          tone: "violet"
        }
      ],
      post: [
        {
          icon: "brain-circuit",
          tag: "AI实践",
          title: "为移动机器人列出传感器清单",
          note: "AI助教自动追问",
          meta: "88 / 126 已完成",
          tone: "blue"
        }
      ]
    }
  },
  {
    id: "chapter-2",
    number: "02",
    title: "1.2 位置传感器与位移检测",
    shortTitle: "位置传感器与位移检测",
    points: 4,
    tasks: 5,
    resources: 8,
    students: 126,
    mastery: 73,
    reading: 84,
    completion: 78,
    discussion: 71,
    practice: 67,
    change: "+6%",
    ai: "增量式编码器与绝对式编码器的输出信号容易混淆，建议补充波形辨别和安装场景任务。",
    taskTemplates: {
      pre: [
        {
          icon: "book-open-check",
          tag: "教材精读",
          title: "阅读位置传感器工作原理",
          note: "教材页码 009-018",
          meta: "103 / 126 已完成",
          tone: "blue"
        },
        {
          icon: "circle-help",
          tag: "预测题",
          title: "编码器输出波形快速判断",
          note: "5 道题 · 自动判分",
          meta: "95 / 126 已完成",
          tone: "amber"
        }
      ],
      in: [
        {
          icon: "network",
          tag: "课堂互动",
          title: "编码器接线与信号测量",
          note: "实验演示 + 实时讲评",
          meta: "94 / 126 已参与",
          tone: "violet"
        },
        {
          icon: "messages-square",
          tag: "主题讨论",
          title: "增量式与绝对式编码器怎么选",
          note: "引用教材案例 1.2-3",
          meta: "76 / 126 已发言",
          tone: "cyan"
        }
      ],
      post: [
        {
          icon: "brain-circuit",
          tag: "AI实践",
          title: "为六轴机械臂选择关节传感器",
          note: "AI助教自动追问",
          meta: "82 / 126 已完成",
          tone: "blue"
        },
        {
          icon: "file-check-2",
          tag: "章节测验",
          title: "位置传感器与位移检测",
          note: "10 道题 · 3 次提交机会",
          meta: "89 / 126 已完成",
          tone: "amber"
        }
      ]
    }
  },
  {
    id: "chapter-3",
    number: "03",
    title: "1.3 力觉、触觉与接近觉传感器",
    shortTitle: "力觉、触觉与接近觉传感器",
    points: 5,
    tasks: 6,
    resources: 11,
    students: 126,
    mastery: 69,
    reading: 79,
    completion: 73,
    discussion: 64,
    practice: 61,
    change: "+3%",
    ai: "学生对力传感器接线较熟悉，但抓取力与接触状态判断正确率偏低，建议增加实验数据分析任务。",
    taskTemplates: {
      pre: [
        {
          icon: "book-open-check",
          tag: "教材精读",
          title: "阅读力觉、触觉与接近觉原理",
          note: "教材页码 019-030",
          meta: "91 / 126 已完成",
          tone: "blue"
        },
        {
          icon: "mouse-pointer-click",
          tag: "交互任务",
          title: "探索协作机器人传感热区",
          note: "行为数据自动记录",
          meta: "84 / 126 已完成",
          tone: "cyan"
        }
      ],
      in: [
        {
          icon: "presentation",
          tag: "课堂互动",
          title: "抓取力反馈实验分析",
          note: "实验波形 + 小组汇报",
          meta: "课堂发布",
          tone: "violet"
        }
      ],
      post: [
        {
          icon: "brain-circuit",
          tag: "AI实践",
          title: "设计协作机器人柔顺抓取方案",
          note: "AI助教生成反馈建议",
          meta: "69 / 126 已完成",
          tone: "blue"
        },
        {
          icon: "clipboard-check",
          tag: "反思任务",
          title: "提交抓取实验误差分析",
          note: "支持文本与附件",
          meta: "64 / 126 已完成",
          tone: "amber"
        }
      ]
    }
  },
  {
    id: "chapter-4",
    number: "04",
    title: "2.1 视觉传感器与视觉伺服",
    shortTitle: "视觉传感器与视觉伺服",
    points: 3,
    tasks: 4,
    resources: 9,
    students: 126,
    mastery: 71,
    reading: 82,
    completion: 75,
    discussion: 68,
    practice: 65,
    change: "+5%",
    ai: "相机标定流程掌握较好，但视觉坐标系转换仍有困难，建议增加坐标变换练习。",
    taskTemplates: {
      pre: [
        {
          icon: "book-open-check",
          tag: "教材精读",
          title: "阅读相机模型与视觉标定",
          note: "教材页码 031-038",
          meta: "103 / 126 已完成",
          tone: "blue"
        }
      ],
      in: [
        {
          icon: "presentation",
          tag: "课堂互动",
          title: "相机标定数据现场分析",
          note: "实验演示 + 问答",
          meta: "课堂发布",
          tone: "violet"
        }
      ],
      post: [
        {
          icon: "brain-circuit",
          tag: "AI实践",
          title: "设计视觉引导抓取任务",
          note: "AI任务链生成",
          meta: "77 / 126 已完成",
          tone: "blue"
        }
      ]
    }
  }
];

const resourceItems = [
  { icon: "play-circle", title: "编码器原理微课", note: "8分钟 · 教材 1.2" },
  { icon: "file-text", title: "传感器选型模板", note: "可编辑 · 位置检测" },
  { icon: "network", title: "传感器信号图谱", note: "46个知识点" },
  { icon: "book-marked", title: "机器人关节实验", note: "教材 1.2" }
];

const generatedChapters = new Set();
let selectedChapterId = "chapter-2";
let toastTimer;
let activeEditable = null;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const setIcon = () => {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons({
      attrs: {
        "stroke-width": 1.8
      }
    });
  }
};

const getSelectedChapter = () =>
  chapters.find((chapter) => chapter.id === selectedChapterId) || chapters[0];

const renderChapterList = () => {
  const container = $("#chapterList");
  container.innerHTML = chapters
    .map(
      (chapter, index) => `
        <button
          class="chapter-button ${chapter.id === selectedChapterId ? "active" : ""}"
          data-chapter-id="${chapter.id}"
          role="option"
          aria-selected="${chapter.id === selectedChapterId}"
          type="button"
        >
          <span class="chapter-index">${chapter.number}</span>
          <span class="chapter-copy">
            <strong>${chapter.title}</strong>
            <small>${chapter.tasks} 个任务 · ${chapter.resources} 个资源</small>
          </span>
          <span class="chapter-status" title="${index < 2 ? "已映射" : "建设中"}"></span>
        </button>
      `
    )
    .join("");
};

const taskGroupMeta = [
  { key: "pre", label: "课前预习", icon: "sunrise" },
  { key: "in", label: "课中互动", icon: "presentation" },
  { key: "post", label: "课后巩固", icon: "book-check" }
];

const renderTaskFlow = () => {
  const chapter = getSelectedChapter();
  const container = $("#taskFlow");

  container.innerHTML = taskGroupMeta
    .map((group) => {
      const tasks = chapter.taskTemplates[group.key] || [];
      const cards = tasks
        .map(
          (task) => `
            <button class="task-card" type="button">
              <span class="task-card-top">
                <span class="task-type-icon ${task.tone}">
                  <i data-lucide="${task.icon}"></i>
                </span>
                <span class="task-tag">${task.tag}</span>
              </span>
              <strong>${task.title}</strong>
              <p>${task.note}</p>
              <span class="task-card-footer">
                <span><i data-lucide="activity"></i>${task.meta}</span>
                <i data-lucide="chevron-right"></i>
              </span>
            </button>
          `
        )
        .join("");

      return `
        <section class="task-column">
          <div class="task-column-head">
            <span><i data-lucide="${group.icon}"></i>${group.label}</span>
            <span class="task-column-count">${tasks.length}</span>
          </div>
          ${cards}
        </section>
      `;
    })
    .join("");

  const totalTasks = chapters.reduce((sum, item) => sum + item.tasks, 0);
  $("#summaryTasks").textContent = totalTasks;
  $("#selectedChapterTitle").textContent = chapter.title;
  $("#insightSubtitle").textContent = chapter.title;
  $("#drawerChapterTitle").textContent = chapter.title;
  $("#masteryValue").textContent = `${chapter.mastery}%`;
  $("#masteryBar").style.width = `${chapter.mastery}%`;
  $("#masteryChange").textContent = `较上节课 ${chapter.change}`;
  $("#readingValue").textContent = `${chapter.reading}%`;
  $("#completionValue").textContent = `${chapter.completion}%`;
  $("#discussionValue").textContent = `${chapter.discussion}%`;
  $("#practiceValue").textContent = `${chapter.practice}%`;
  $("#aiInsightText").textContent = chapter.ai;
  $("#summaryStudents").textContent = chapter.students;
  $("#summaryCompletion").textContent = `${chapter.completion}%`;
  setIcon();
};

const renderResources = () => {
  $("#resourceRail").innerHTML = resourceItems
    .map(
      (item) => `
        <div class="resource-tile">
          <span class="resource-tile-icon"><i data-lucide="${item.icon}"></i></span>
          <strong>${item.title}</strong>
          <small>${item.note}</small>
        </div>
      `
    )
    .join("");
};

const renderTaskTable = () => {
  const chapter = getSelectedChapter();
  const rows = [
    {
      icon: "book-open-check",
      title: "教材精读：位置传感器工作原理",
      chapter: chapter.title,
      type: "课前",
      status: "已发布",
      count: "103 / 126"
    },
    {
      icon: "network",
      title: "编码器接线与信号测量",
      chapter: chapter.title,
      type: "课中",
      status: "已发布",
      count: "94 / 126"
    },
    {
      icon: "brain-circuit",
      title: "AI实践：机械臂关节传感器选型",
      chapter: chapter.title,
      type: "课后",
      status: "进行中",
      count: "82 / 126"
    },
    {
      icon: "file-check-2",
      title: "章节测验：位置传感器与位移检测",
      chapter: chapter.title,
      type: "课后",
      status: "待发布",
      count: "--"
    }
  ];

  $("#taskTable").innerHTML = rows
    .map(
      (row) => `
        <div class="task-table-row">
          <div class="task-table-title">
            <span class="task-type-icon"><i data-lucide="${row.icon}"></i></span>
            <span>
              <strong>${row.title}</strong>
              <small>${row.chapter}</small>
            </span>
          </div>
          <span>${row.type}</span>
          <span class="task-table-status ${row.status === "待发布" ? "pending" : ""}">
            <i data-lucide="${row.status === "待发布" ? "clock-3" : "circle-check"}"></i>${row.status}
          </span>
          <span>${row.count}</span>
          <button class="text-button" type="button">查看任务 <i data-lucide="arrow-up-right"></i></button>
        </div>
      `
    )
    .join("");
};

const switchView = (view) => {
  $$(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });

  $$(".view").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.viewPanel === view);
  });

  if (view === "tasks") renderTaskTable();
  if (view === "textbook") {
    $("#textbookLibraryView").hidden = false;
    $("#textbookEditorView").hidden = true;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const editorBlockNames = {
  text: "正文内容",
  heading: "标题",
  media: "3D模型",
  compare: "对比卡片",
  quiz: "随堂测验",
  ai: "AI实践",
  image: "图片",
  video: "视频",
  hotspot: "交互热区",
  formula: "公式"
};

const selectEditorBlock = (block) => {
  $$(".document-block", $("#editorPage")).forEach((item) => {
    item.classList.toggle("selected", item === block);
  });
  $("#selectedBlockName").textContent =
    editorBlockNames[block?.dataset.editorBlock] || "正文内容";
};

const editorBlockTemplates = {
  paragraph: `
    <section class="document-block inserted" data-editor-block="text">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <h3 contenteditable="true">新增标题</h3>
      <p contenteditable="true">在这里输入新的教材内容。内容修改后会自动保存，并保留课程任务点关联关系。</p>
    </section>
  `,
  heading: `
    <section class="document-block inserted" data-editor-block="heading">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <h3 contenteditable="true">新增知识点标题</h3>
      <p contenteditable="true">点击即可编辑标题和说明文字。</p>
    </section>
  `,
  image: `
    <section class="document-block inserted" data-editor-block="image">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="media-placeholder image-placeholder">
        <i data-lucide="image-plus"></i>
        <strong>插入机器人传感器图片</strong>
        <span>支持 JPG、PNG、SVG，可设置热区和图注</span>
      </div>
    </section>
  `,
  video: `
    <section class="document-block inserted" data-editor-block="video">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="media-placeholder video-placeholder">
        <i data-lucide="square-play"></i>
        <strong>插入编码器信号测量视频</strong>
        <span>支持微课、动画、实录和知识点切片</span>
      </div>
    </section>
  `,
  "3d": `
    <section class="document-block inserted" data-editor-block="media">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="block-heading-row">
        <h3 contenteditable="true">机器人关节3D模型</h3>
        <span class="block-type-badge"><i data-lucide="box"></i>3D组件</span>
      </div>
      <div class="sensor-3d-block compact">
        <div class="robot-joint"><span class="joint-ring"></span><span class="joint-axis"></span><span class="encoder-dot"></span></div>
        <div class="signal-flow"><span>模型旋转</span><i data-lucide="arrow-right"></i><span>热点交互</span></div>
      </div>
    </section>
  `,
  quiz: `
    <section class="document-block inserted interactive-block" data-editor-block="quiz">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="block-heading-row">
        <h3 contenteditable="true">新增随堂测验</h3>
        <span class="block-type-badge amber"><i data-lucide="circle-help"></i>交互题</span>
      </div>
      <p contenteditable="true">请选择正确的传感器类型。</p>
      <div class="quiz-options">
        <button type="button">A. 选项一</button>
        <button class="correct" type="button">B. 正确选项</button>
        <button type="button">C. 选项三</button>
      </div>
    </section>
  `,
  hotspot: `
    <section class="document-block inserted" data-editor-block="hotspot">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="media-placeholder hotspot-placeholder">
        <i data-lucide="scan-search"></i>
        <strong>添加可点击热区</strong>
        <span>可关联讲解、视频、题目或知识图谱节点</span>
      </div>
    </section>
  `,
  formula: `
    <section class="document-block inserted formula-block" data-editor-block="formula">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <span>公式组件</span>
      <strong>θ = 360° × N / (P × R)</strong>
      <p>用于计算编码器脉冲数与机器人关节转角之间的关系。</p>
    </section>
  `,
  ai: `
    <section class="document-block inserted ai-block" data-editor-block="ai">
      <div class="block-grip"><i data-lucide="grip-vertical"></i></div>
      <div class="ai-block-icon"><i data-lucide="sparkles"></i></div>
      <div>
        <strong>AI生成：霍尔传感器与编码器的应用差异</strong>
        <p>比较测量对象、信号形式、安装方式和典型机器人场景。</p>
      </div>
      <button type="button">编辑AI提示词</button>
    </section>
  `
};

const insertEditorBlock = (command) => {
  const template = editorBlockTemplates[command] || editorBlockTemplates.paragraph;
  $("#editorPage").insertAdjacentHTML("beforeend", template);
  const newBlock = $("#editorPage .document-block:last-of-type");
  selectEditorBlock(newBlock);
  newBlock.scrollIntoView({ behavior: "smooth", block: "center" });
  setIcon();
};

const openTextbookEditor = () => {
  $("#textbookLibraryView").hidden = true;
  $("#textbookEditorView").hidden = false;
  const firstBlock = $("#editorPage .document-block");
  if (firstBlock) selectEditorBlock(firstBlock);
  window.scrollTo({ top: 0, behavior: "smooth" });
  setIcon();
};

const closeTextbookEditor = () => {
  $("#textbookEditorView").hidden = true;
  $("#textbookLibraryView").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const openTaskDrawer = () => {
  $("#taskDrawer").classList.add("open");
  $("#taskDrawer").setAttribute("aria-hidden", "false");
  $("#drawerBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
};

const closeTaskDrawer = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  $("#taskDrawer").classList.remove("open");
  $("#taskDrawer").setAttribute("aria-hidden", "true");
  $("#drawerBackdrop").hidden = true;
  document.body.style.overflow = "";
};

const conversionModeConfig = {
  toTextbook: {
    step: "课程转教材",
    title: "一键生成数字教材草稿",
    sourceLabel: "选择课程",
    sourceCaption: "课程来源",
    sourceValue: "机器人传感器及应用课程",
    contentLabel: "随课程一起生成",
    previewLabel: "生成后的教材结构",
    previewTitle: "机器人传感器及应用",
    previewMeta: "预计 4 章 · 18 节 · 46 个任务点",
    previewIcon: "book-open-text",
    confirmText: "一键生成数字教材",
    note: "课程章节、资源和题目会保留原始引用关系，转化后可在编辑台中继续调整版式与内容。",
    sources: [
      ["git-branch", "章节结构"],
      ["presentation", "课件教案"],
      ["square-play", "视频动画"],
      ["circle-help", "题库作业"],
      ["network", "知识图谱"],
      ["sparkles", "AI实践"]
    ],
    previewItems: [
      "机器人传感器的组成与分类",
      "位置传感器与位移检测",
      "力觉、触觉与接近觉传感器",
      "视觉传感器与视觉伺服"
    ]
  },
  toCourse: {
    step: "教材转课程",
    title: "一键生成课程结构与教学任务",
    sourceLabel: "选择数字教材",
    sourceCaption: "教材来源",
    sourceValue: "机器人传感器及应用（第2版）",
    contentLabel: "随教材同步生成",
    previewLabel: "生成后的课程结构",
    previewTitle: "机器人传感器及应用课程",
    previewMeta: "预计 4 章 · 18 个教学任务 · 320 道同步题",
    previewIcon: "graduation-cap",
    confirmText: "一键生成课程",
    note: "教材章节、3D组件、交互题和AI实践会自动转换为课程章节、任务点、题库和课堂活动。",
    sources: [
      ["git-branch", "教材章节"],
      ["clipboard-list", "教学任务"],
      ["image", "配套资源"],
      ["circle-help", "同步题库"],
      ["network", "知识图谱"],
      ["presentation", "课堂活动"]
    ],
    previewItems: [
      "课程章节与知识点自动编排",
      "课前、课中、课后任务点生成",
      "教材题库同步至课程考试与作业",
      "建立可直接上课的班级空间"
    ]
  }
};

let activeConversionDirection = "toTextbook";
let classroomTimer = null;

const renderConversionMode = (direction) => {
  activeConversionDirection = direction;
  const config = conversionModeConfig[direction];
  $("#conversionStepLabel").textContent = config.step;
  $("#conversionTitle").textContent = config.title;
  $("#conversionSourceLabel").textContent = config.sourceLabel;
  $("#conversionSourceCaption").textContent = config.sourceCaption;
  $("#conversionSourceValue").textContent = config.sourceValue;
  $("#conversionContentLabel").textContent = config.contentLabel;
  $("#conversionPreviewLabel").textContent = config.previewLabel;
  $("#conversionPreviewTitle").textContent = config.previewTitle;
  $("#conversionPreviewMeta").textContent = config.previewMeta;
  $("#conversionPreviewIcon").innerHTML = `<i data-lucide="${config.previewIcon}"></i>`;
  $("#conversionConfirmText").textContent = config.confirmText;
  $("#conversionNoteText").textContent = config.note;
  $("#conversionSourceGrid").innerHTML = config.sources
    .map(
      ([icon, label]) => `
        <label class="conversion-source active">
          <input type="checkbox" checked />
          <span><i data-lucide="${icon}"></i>${label}</span>
        </label>
      `
    )
    .join("");
  $("#conversionPreviewList").innerHTML = config.previewItems
    .map(
      (item, index) => `
        <li><span>${String(index + 1).padStart(2, "0")}</span>${item}</li>
      `
    )
    .join("");

  $$(".conversion-direction button").forEach((button) => {
    button.classList.toggle("active", button.dataset.conversionDirection === direction);
  });
  $$(".conversion-source").forEach((chip) => {
    const input = $("input", chip);
    chip.classList.toggle("active", input.checked);
    input.addEventListener("change", () => {
      chip.classList.toggle("active", input.checked);
    });
  });
  setIcon();
};

const openConversionDrawer = (direction = "toTextbook") => {
  $("#toast").classList.remove("show");
  renderConversionMode(direction);
  $("#conversionDrawer").classList.add("open");
  $("#conversionDrawer").setAttribute("aria-hidden", "false");
  $("#conversionBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
};

const closeConversionDrawer = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  $("#conversionDrawer").classList.remove("open");
  $("#conversionDrawer").setAttribute("aria-hidden", "true");
  $("#conversionBackdrop").hidden = true;
  document.body.style.overflow = "";
};

const openClassroomModal = () => {
  $("#classroomModal").classList.add("open");
  $("#classroomModal").setAttribute("aria-hidden", "false");
  $("#classroomBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  setIcon();
};

const closeClassroomModal = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  $("#classroomModal").classList.remove("open");
  $("#classroomModal").setAttribute("aria-hidden", "true");
  $("#classroomBackdrop").hidden = true;
  document.body.style.overflow = "";
};

const classroomActivityConfig = {
  signin: {
    title: "课堂签到",
    text: "签到已发布，学生可在手机端完成定位签到。",
    bars: [72, 84, 91, 97]
  },
  vote: {
    title: "编码器类型投票",
    text: "选择“绝对式编码器”的学生占比最高，可结合波形继续讲解。",
    bars: [18, 74, 8, 0]
  },
  pick: {
    title: "随机选人",
    text: "已从在线学生中抽取 3 人回答位置传感器工作原理。",
    bars: [74, 42, 87, 31]
  },
  brainstorm: {
    title: "头脑风暴",
    text: "请学生提交“机器人还需要哪些位置反馈”关键词。",
    bars: [52, 68, 44, 79]
  },
  quiz: {
    title: "随堂测验",
    text: "教材第 16 页即时题已发布，学生作答结果实时统计。",
    bars: [12, 82, 6, 0]
  },
  discuss: {
    title: "小组讨论",
    text: "讨论主题：增量式与绝对式编码器如何选择？",
    bars: [38, 66, 72, 54]
  }
};

const teachingPackageConfig = {
  position: {
    title: "位置传感器与编码器波形",
    message: "已打开原理演示包，包含18个资源和4个课堂任务点。"
  },
  encoder: {
    title: "编码器安装与接线实训",
    message: "已打开实验实训包，包含12个实验步骤和3个实训任务。"
  },
  force: {
    title: "协作机器人柔顺抓取",
    message: "已打开工程案例包，包含6个行业案例和2个AI实践。"
  },
  vision: {
    title: "机器视觉引导抓取",
    message: "已打开行业应用包，包含9个课件和5个互动任务。"
  }
};

const openTextbookModal = () => {
  $("#textbookModal").classList.add("open");
  $("#textbookModal").setAttribute("aria-hidden", "false");
  $("#textbookBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  setIcon();
};

const closeTextbookModal = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  $("#textbookModal").classList.remove("open");
  $("#textbookModal").setAttribute("aria-hidden", "true");
  $("#textbookBackdrop").hidden = true;
  document.body.style.overflow = "";
};

const showToast = (title, message) => {
  window.clearTimeout(toastTimer);
  $("#toastTitle").textContent = title;
  $("#toastMessage").textContent = message;
  $("#toast").classList.add("show");
  toastTimer = window.setTimeout(() => {
    $("#toast").classList.remove("show");
  }, 3200);
};

const generateTasks = () => {
  const chapter = getSelectedChapter();
  generatedChapters.add(chapter.id);
  chapter.tasks += 1;
  renderChapterList();
  renderTaskFlow();
  closeTaskDrawer();
  showToast(
    "任务已生成",
    `${chapter.title} 已生成课前、课中、课后任务，并自动插入课程任务引擎。`
  );
};

const initEventListeners = () => {
  document.addEventListener("click", (event) => {
    const navButton = event.target.closest(".nav-item[data-view]");
    if (navButton) {
      switchView(navButton.dataset.view);
      return;
    }

    const goViewButton = event.target.closest("[data-go-view]");
    if (goViewButton) {
      switchView(goViewButton.dataset.goView);
      return;
    }

    const chapterButton = event.target.closest("[data-chapter-id]");
    if (chapterButton) {
      selectedChapterId = chapterButton.dataset.chapterId;
      renderChapterList();
      renderTaskFlow();
    }
  });

  $("#openTaskDrawer").addEventListener("click", openTaskDrawer);
  $("#openTaskDrawerFromTasks").addEventListener("click", openTaskDrawer);
  $("#closeTaskDrawer").addEventListener("click", closeTaskDrawer);
  $("#cancelTaskDrawer").addEventListener("click", closeTaskDrawer);
  $("#drawerBackdrop").addEventListener("click", closeTaskDrawer);
  $("#confirmGenerateTasks").addEventListener("click", generateTasks);
  $("#generateForSelected").addEventListener("click", () => {
    const chapter = getSelectedChapter();
    generatedChapters.add(chapter.id);
    showToast(
      "教学任务已补齐",
      `${chapter.title} 已补齐 3 个任务环节，教材引用关系保持不变。`
    );
  });
  $("#applyAiSuggestion").addEventListener("click", () => {
    const chapter = getSelectedChapter();
    generatedChapters.add(chapter.id);
    showToast(
      "AI建议已采纳",
      `已为“${chapter.shortTitle}”生成新的编码器波形判断任务。`
    );
  });

  $("#openTextbookEditor").addEventListener("click", openTextbookEditor);
  $("#closeTextbookEditor").addEventListener("click", closeTextbookEditor);
  $("#openCourseConversion").addEventListener("click", () => openConversionDrawer("toTextbook"));
  $("#openTextbookToCourse").addEventListener("click", () => openConversionDrawer("toCourse"));
  $("#closeConversionDrawer").addEventListener("click", closeConversionDrawer);
  $("#cancelConversionDrawer").addEventListener("click", closeConversionDrawer);
  $("#conversionBackdrop").addEventListener("click", closeConversionDrawer);
  $$(".conversion-direction button").forEach((button) => {
    button.addEventListener("click", () => {
      renderConversionMode(button.dataset.conversionDirection);
    });
  });
  $("#confirmCourseConversion").addEventListener("click", () => {
    const direction = activeConversionDirection;
    closeConversionDrawer();
    if (direction === "toTextbook") {
      openTextbookEditor();
      showToast(
        "数字教材已生成",
        "已从课程章节、课件、视频、题库和知识图谱生成 4 章 18 节教材草稿。"
      );
    } else {
      switchView("tasks");
      showToast(
        "课程结构已生成",
        "已根据数字教材生成 4 章课程结构、18 个教学任务、320 道同步题和课堂活动。"
      );
    }
  });
  $("#openClassroomMode").addEventListener("click", openClassroomModal);
  $("#closeClassroomModal").addEventListener("click", closeClassroomModal);
  $("#classroomBackdrop").addEventListener("click", closeClassroomModal);
  $("#startClassButton").addEventListener("click", () => {
    window.clearTimeout(classroomTimer);
    $("#classroomModal").classList.add("is-live");
    $("#classroomStatus").textContent = "课堂进行中";
    $("#startClassButton").innerHTML = '<i data-lucide="radio"></i>上课中';
    setIcon();
    showToast("课堂已开始", "学生可使用课堂码 R6S8 进入手机端课堂。");
  });
  $$("[data-classroom-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = classroomActivityConfig[button.dataset.classroomAction];
      $$("[data-classroom-action]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      $("#classroomActivityStatus").textContent = "已发布";
      $("#classroomActivityTitle").textContent = action.title;
      $("#classroomActivityText").textContent = action.text;
      $("#classroomResultBars").innerHTML = action.bars
        .map((height) => `<span style="height: ${Math.max(height, 4)}%"></span>`)
        .join("");
      showToast(action.title, action.text);
    });
  });
  $("#classroomAiAction").addEventListener("click", () => {
    $("#classroomActivityStatus").textContent = "AI分析中";
    $("#classroomActivityTitle").textContent = "AI课堂讲解建议";
    $("#classroomActivityText").textContent =
      "多数学生能识别绝对式编码器，但 A/B/Z 相位关系仍不稳定，建议追加一张波形对照图。";
    showToast("AI助教已生成讲解要点", "已根据课堂作答结果生成波形对照和纠错提示。");
  });
  $$(".teaching-package-card").forEach((card) => {
    card.addEventListener("click", () => {
      const packageInfo = teachingPackageConfig[card.dataset.teachingPackage];
      $$(".teaching-package-card").forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      showToast(packageInfo.title, packageInfo.message);
    });
  });
  $$(".package-recommendation button").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("示范组合已推荐", `已将“${button.textContent.trim()}”加入当前课程资源清单。`);
    });
  });
  $("#publishTextbook").addEventListener("click", () => {
    showToast("教材已发布", "新版数字教材已同步到课程章节、资源中心和教学任务。");
  });
  $("#previewTextbookEditor").addEventListener("click", openTextbookModal);
  $("#insertAiBlock").addEventListener("click", () => {
    insertEditorBlock("ai");
    showToast("AI内容已插入", "已在当前章节末尾插入“霍尔传感器与编码器应用差异”。");
  });
  $("#editorPage").addEventListener("click", (event) => {
    const quizOption = event.target.closest(".quiz-options button");
    if (quizOption) {
      $$(".quiz-options button", quizOption.parentElement).forEach((button) =>
        button.classList.remove("selected")
      );
      quizOption.classList.add("selected");
    }

    const block = event.target.closest(".document-block");
    if (block) selectEditorBlock(block);
  });
  $("#editorPage").addEventListener("focusin", (event) => {
    if (event.target instanceof HTMLElement && event.target.isContentEditable) {
      activeEditable = event.target;
    }
  });
  $$(".editor-tool[data-editor-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.dataset.editorCommand;
      if (["bold", "italic", "underline"].includes(command)) {
        activeEditable?.focus();
        document.execCommand(command);
        return;
      }
      insertEditorBlock(command);
      showToast("组件已插入", `${button.textContent.trim()}组件已添加到当前教材章节。`);
    });
  });

  $("#openTextbookPreview").addEventListener("click", openTextbookModal);
  $("#openTextbookPreviewFromCenter").addEventListener("click", openTextbookModal);
  $("#openTextbookCenter").addEventListener("click", () => switchView("textbook"));
  $("#closeTextbookModal").addEventListener("click", closeTextbookModal);
  $("#textbookBackdrop").addEventListener("click", closeTextbookModal);
  $(".inline-task").addEventListener("click", () => {
    closeTextbookModal();
    switchView("tasks");
    showToast("已打开任务", "教材 1.2 的互动任务已同步到教学任务列表。");
  });

  $$(".choice-chip").forEach((chip) => {
    const input = $("input", chip);
    chip.classList.toggle("active", input.checked);
    input.addEventListener("change", () => {
      chip.classList.toggle("active", input.checked);
    });
  });

  $$(".conversion-source").forEach((chip) => {
    const input = $("input", chip);
    chip.classList.toggle("active", input.checked);
    input.addEventListener("change", () => {
      chip.classList.toggle("active", input.checked);
    });
  });

  $$(".filter-tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".filter-tabs button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  $$(".segmented-control button").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".segmented-control button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      if (button.textContent.trim() === "列表") {
        switchView("tasks");
      }
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeTaskDrawer();
      closeConversionDrawer();
      closeClassroomModal();
      closeTextbookModal();
    }
  });
};

$("#view-textbook").appendChild($("#textbookEditorView"));

renderChapterList();
renderResources();
renderTaskFlow();
renderTaskTable();
initEventListeners();
setIcon();
