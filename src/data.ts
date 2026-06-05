import { Article, Video, TimelineItem, DigitalFriend, Product } from './types';

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: '2021年广州学历入户经验分享（0费用，全程网办）保姆级实操指南，持续更新！',
    category: '经验',
    date: '2021-05-15',
    description: '广州学历人才引进落户超详细避坑指南！不花一分钱中介费、全程网上自助申请，亲测有效的高阶全流程实操与材料清单分享。',
    readTime: '12分钟',
    views: 8940,
    url: 'https://www.zhihu.com/people/wumy1688',
    emoji: '🎓',
    coverColor: 'bg-[#ffd142]',
    content: `# 2021年广州学历入户经验分享（0费用，全程网办）保姆级实操指南，持续更新！

很多朋友觉得落户广州非常麻烦，或者误以为必须要找中介花上好几千元才能办妥。
但其实，只要你是**全日制本科及以上学历**，且满足在穗参保条件，完全可以**不花一分钱、全程在网上自助申办，轻松落户广州**！

本指南根据我的真实网办落户经历，整理出一份超详细的保姆级避坑流程，亲测有效。

---

### 一、 申报核心门槛与条件
1. **学历/学位条件**：具有全日制大学本科学历并有学士学位，或硕士、博士研究生学历（含对应学位）。
2. **年龄限制**：
   - 具有本科学历：年龄在40周岁以下。
   - 具有硕士研究生学历：年龄在45周岁以下。
   - 具有博士研究生学历：年龄在50周岁以下。
3. **社保要求**：在拟入户区有参保记录。申办时社保需处于正常参保缴费状态。

---

### 二、 核心准备材料清单
在开始系统填报前，请确保将以下材料拍照或扫描保存为 PDF/JPG 格式：
- **身份证**（正反面）
- **户口簿**（户主首页 + 个人页）
- **毕业证** & **学位证**
- **教育部学历证书电子注册备案表**（通过学信网便捷下载）
- **落户地址材料**（个人房产、单位集体户或拟落户区街道公共集体户材料）

---

### 三、 全程无纸化网办极简步骤
1. **线上填报申请**：登录**“广东省政务服务网”**或进入**“广州人社”**小程序/微信公众号，选择“引进人才入户申报”。
2. **填写信息与上传附件**：按实填写并提交上一步备好的电子档文件。
3. **静候初审与复核**：一般会在5-10个工作日内完成审核。审批通过后，你会收到短信通知，并能登录系统在线打印《招用人员通知》和《广州市入户人员信息卡》。
4. **办理户口迁移完成落户**：预约并前往你落户区对应的公安机关，办理最终的户口迁入手续。

希望这篇手把手拆解的经验分享能帮助想早日安家广州的你。自己动手，全程 0 费用！加油！`
  },
  {
    id: 'art-2',
    title: 'Excel多个工作簿汇总技巧,PQ编辑批量创建教程【超细版】',
    category: '技术',
    date: '2023-02-10',
    description: '在多表格汇总和数据清洗中苦苦挣扎？本篇带你手把手玩转 Power Query (PQ) 多个工作簿一键批量合并与自动化数据清洗模板，超细实操干货！',
    readTime: '8分钟',
    views: 3412,
    url: 'https://www.zhihu.com/people/wumy1688',
    emoji: '📊',
    coverColor: 'bg-[#107c41]',
    content: `# Excel多个工作簿汇总技巧,PQ编辑批量创建教程【超细版】

在日常运营和数据分析工作中，我们经常会遇到这种令人头大的情景：
每天/每个门店发来一份结构相同的 Excel 报表，需要我们把几十上百个工作簿合并汇总到一张大表上。

手动复制粘贴？不仅效率极低，而且一旦源数据更新，又得重来一遍。

今天教大家使用 Excel 的超级神器——**Power Query (PQ)**，一键批量创建合并模板，实现动态自动刷新！

---

### 一、 为什么选择 Power Query ?
1. **自动刷新**：只要设置好合并规则，后续把新工作簿直接丢进文件夹，点击【全部刷新】即可一瞬间合完，一劳永逸。
2. **清洗无痕**：可以在合并的同时自动处理多余的首尾行、空白行，甚至拆分合并列，而不用写任何 VBA 代码。

---

### 二、 实操合并 3 步走

#### 第一步：获取文件夹数据
1. 新建一个 Excel 工作簿，点击顶部菜单栏 **数据** -> **获取数据** -> **自文件** -> **从文件夹**。
2. 浏览并选中你存放所有待合并 Excel 文件的根路径，然后点击【确定】。

#### 第二步：组合与转换
1. 此时会弹出一个文件清单列表，不要直接点击“加载”，请点击底部的**【转换数据】**以进入 Power Query 界面。
2. 在 PQ 编辑器中，找到 \`Content\` 列，点击列头右侧的**“双下箭头 (Combine Files)”**按钮。
3. 系统会弹出一个解析框，选择你要合并的工作表（e.g., Sheet1），点击【确定】。Excel 会非常智能地自动为你生成一系列转换函数和辅助步骤。

#### 第三步：数据清洗与输出
1. 过滤掉不必要的标题行（如果有）。
2. 将第一行用作标题，并调整数据类型（特别是日期与文本）。
3. 检查无误后，点击左上角的**【关闭并上载】**。完美，所有的工作簿已经合二为一！

此后，无论文件夹里新增了多少张报表，原表格只需点击【右键】->【刷新】，即可在数秒内同步增加新数据。快去动手试试吧！`
  },
  {
    id: 'art-3',
    title: '敬请期待',
    category: '成长',
    date: '2020-04-02',
    description: '',
    readTime: '0分钟',
    views: 0,
    content: `# 敬请期待`
  },
  {
    id: 'art-4',
    title: '敬请期待',
    category: '产品',
    date: '1999-10-22',
    description: '',
    readTime: '0分钟',
    views: 0,
    content: `# 敬请期待`
  }
];

export const VIDEOS: Video[] = [
  {
    id: 'vid-1',
    title: '05/10 夜爬白云山陪你看日出🌅 拜托！有一群能陪你说走就走的朋友超酷的',
    category: '生活碎片🎞',
    duration: '03:26',
    views: '72.5w',
    likes: 17000,
    bilibiliUrl: 'https://v.douyin.com/cWOakFP1X7k/'
  },
  {
    id: 'vid-2',
    title: '09/14 带上家人凌晨四点去追赶一次峰山日出🌄',
    category: '生活碎片🎞',
    duration: '01:52',
    views: '6.3万',
    likes: 1432,
    bilibiliUrl: 'https://v.douyin.com/b8Pje9v0J30/'
  },
  {
    id: 'vid-3',
    title: '第一集｜公司年会vlog，获得重在参与奖 # 碰杯仪式',
    category: '生活碎片🎞',
    duration: '02:49',
    views: '1.1万',
    likes: 620,
    bilibiliUrl: 'https://v.douyin.com/F3KeAOKffXg/'
  },
  {
    id: 'vid-4',
    title: '又怂又爱玩🥸治愈愈',
    category: '生活碎片🎞',
    duration: '03:04',
    views: '3.6万',
    likes: 2763,
    bilibiliUrl: 'https://v.douyin.com/5gPVy1DhCSs/'
  },
  {
    id: 'vid-5',
    title: '部门团建🧩&打车路在囧途',
    category: '生活碎片🎞',
    duration: '03:22',
    views: '10.8万',
    likes: 4164,
    bilibiliUrl: 'https://v.douyin.com/vXbCxYvPqgQ/'
  },
  {
    id: 'vid-6',
    title: '07/01 离职｜是你们的爱陪我走过三年青春❤️ 好舍不得你们啊',
    category: '生活碎片🎞',
    duration: '02:27',
    views: '8554',
    likes: 421,
    bilibiliUrl: 'https://v.douyin.com/At_n99DU1bQ/'
  },
  {
    id: 'vid-7',
    title: '新手女司机上下班开车通勤56公里实录，十天有九天堵在路上不能说很累只能说精疲力尽 🚗',
    category: '生活碎片🎞',
    duration: '02:40',
    views: '4.7万',
    likes: 2154,
    bilibiliUrl: 'https://v.douyin.com/4WXB8d7sN54/'
  },
  {
    id: 'vid-8',
    title: '˗ˋˏ🎂ˎˊ 𝟏-𝐛𝐢𝐫𝐭𝐡𝐝𝐚𝐲 !! 人生初年，周岁礼成 谦宝周岁快乐🎊永远爱你❤️',
    category: '生活碎片🎞',
    duration: '01:56',
    views: '8.7万',
    likes: 4210,
    bilibiliUrl: 'https://v.douyin.com/K2wImPlLV6w/'
  },
  {
    id: 'vid-9',
    title: '关于我两岁这一天（主演：小谦宝） Hello 2nd🎂｜健康快乐成长哟❤️ 录制：小谦宝和妈妈 HBD🎉baby',
    category: '生活碎片🎞',
    duration: '02:05',
    views: '12.5万',
    likes: 8520,
    bilibiliUrl: 'https://v.douyin.com/XWOo6NYQWr0/'
  },
  {
    id: 'vid-10',
    title: '情侣特种兵式玩遍方特梦幻王国攻略，主打的就是一个值回票价！晚上还有520限定心形烟花秀🎇',
    category: '生活碎片🎞',
    duration: '01:51',
    views: '15.1万',
    likes: 6820,
    bilibiliUrl: 'https://v.douyin.com/yqCz-EP-3uI/'
  },
  {
    id: 'vid-11',
    title: '如何教会宝宝叫出第一声妈妈（妈教版）👶',
    category: '生活碎片🎞',
    duration: '00:51',
    views: '3.2万',
    likes: 1042,
    bilibiliUrl: 'https://v.douyin.com/ugW2DKlrWiU/'
  },
  {
    id: 'vid-12',
    title: '2024.7—2025.10 小长假👶🏻相聚碎片🧩 一起长大一起玩耍 🐶',
    category: '生活碎片🎞',
    duration: '01:30',
    views: '8.4万',
    likes: 3520,
    bilibiliUrl: 'https://v.douyin.com/jgQqc5GAh68/'
  }
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'time-13',
    date: '2026.06',
    type: 'main',
    title: '开启求职新副本 💼',
    subtitle: '【主线任务】正式开启找工作大作战，寻找能发挥高精细度推广运营与信息流投放实力的新舞台。',
    isCompleted: true,
    color: '#3b82f6'
  },
  {
    id: 'time-12',
    date: '2026.06',
    type: 'side',
    title: '上线个人网站 🌐',
    subtitle: '【支线任务】第一次与人工智能深入合作，独立完成了属于自己的新粗野主义风格高完成度个人网站！',
    isCompleted: true,
    color: '#ff79c6'
  },
  {
    id: 'time-11',
    date: '2025.05',
    type: 'side',
    title: '跨境 SHEIN 店主 🛍️',
    subtitle: '【支线任务】开了一家跨境 shein 店，感觉挺好玩。',
    isCompleted: true,
    color: '#ff79c6'
  },
  {
    id: 'time-10',
    date: '2024.04',
    type: 'side',
    title: '人类幼崽降临！👶',
    subtitle: '【支线任务】生个人类幼崽，忍痛当妈！开启高精力带娃新副本。',
    isCompleted: true,
    color: '#ec4899'
  },
  {
    id: 'time-9',
    date: '2023.10',
    type: 'side',
    title: '步入婚姻殿堂 💍',
    subtitle: '【支线任务】结了个婚，解锁人生核心新篇章。',
    isCompleted: true,
    color: '#2563eb'
  },
  {
    id: 'time-8',
    date: '2022.08',
    type: 'main',
    title: '推广运营，金融行业信息流 📉',
    subtitle: '【主线任务】深耕金融行业信息流推广与高精细化运营。',
    isCompleted: true,
    color: '#c084fc'
  },
  {
    id: 'time-7',
    date: '2021.10',
    type: 'side',
    title: '生活探店博主 📸',
    subtitle: '【支线任务】发布第一条探店视频，到处逛吃，达成单季度/单项目 GMV 65.5万+ 成绩！',
    isCompleted: true,
    color: '#10b981'
  },
  {
    id: 'time-6',
    date: '2021.05',
    type: 'side',
    title: '知乎分享常驻 📝',
    subtitle: '【支线任务】在知乎发布第一条经验贴，记录与分享干货。',
    isCompleted: true,
    color: '#ef4444'
  },
  {
    id: 'time-5',
    date: '2020.09',
    type: 'main',
    title: '推广运营，电商酒类信息流 🍷',
    subtitle: '【主线任务】专注于电商品类、酒类信息流广告投放与增量运营。',
    isCompleted: true,
    color: '#3b82f6'
  },
  {
    id: 'time-4',
    date: '2018.12',
    type: 'main',
    title: '全能运营 🛠️',
    subtitle: '【主线任务】深度实操店群+社媒+seo+sem等多维度全能推广方案。',
    isCompleted: true,
    color: '#eab308'
  },
  {
    id: 'time-3',
    date: '2017.11',
    type: 'main',
    title: '推广运营，seo+新媒体 🌐',
    subtitle: '【主线任务】发力搜索引擎优化（SEO）与微信/社交新媒体矩阵方向。',
    isCompleted: true,
    color: '#8b5cf6'
  },
  {
    id: 'time-2',
    date: '2016.06',
    type: 'main',
    title: '财务会计 📊',
    subtitle: '【主线任务】出纳与日常会计无缝轮换，和数字/账目深入对垒。',
    isCompleted: true,
    color: '#f97316'
  },
  {
    id: 'time-1',
    date: '2015.01',
    type: 'side',
    title: '开通股票账户 📈',
    subtitle: '【支线任务】开通股票账户，成为见证过多年股债洗礼的坚韧小韭菜！',
    isCompleted: true,
    color: '#22c55e'
  }
];

export const DIGITAL_FRIENDS: DigitalFriend[] = [
  { name: '小曦的园子', url: 'https://example.com/friend1', color: 'bg-emerald-300', emoji: '🍊' },
  { name: '北辕记', url: 'https://example.com/friend2', color: 'bg-pink-300', emoji: '🐱' },
  { name: '翔的小屋', url: 'https://example.com/friend3', color: 'bg-sky-300', emoji: '🎮' },
  { name: '山花园', url: 'https://example.com/friend4', color: 'bg-yellow-300', emoji: '🏡' },
  { name: 'Zhang Yu', url: 'https://example.com/friend5', color: 'bg-red-300', emoji: '🌸' },
  { name: '凌川的小站', url: 'https://example.com/friend6', color: 'bg-indigo-300', emoji: '🌊' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: '等会儿吃啥？',
    description: '基于 LBS 地理位置自动获取周边餐厅，轻量级趣味卡片交互，一键随机抽取一家“盲盒”餐厅，专治中午不知道吃什么的终极选择困难症！',
    releaseDate: '2026.01.17',
    image: '/placeholder-eat.png',
    tags: ['LBS定位', '趣味抽奖', '效率工具', '极简生活']
  }
];
