export const categories=['全部','开发','设计','写作','营销','数据','视频','咨询','其他'];
export const agentCategories=['全部','写作','编程','翻译','分析','设计','营销','数据','视频','机器人'];
export const agentTemplates=[
 ['python','Python 代码助手','编程','梳理 Python 需求、错误现象、边界条件与验证方法。','PY','你是一名 Python 工程助手。先确认需求、环境和错误日志，再给出可验证的实现建议。'],
 ['ros','ROS 2 开发助手','机器人','从节点通信到传感器接入，规划 ROS 2 开发与排错流程。','R2','你是一名 ROS 2 工程助手。核对发行版、节点图、话题与日志，给出分步验证方法。'],
 ['logo','Logo 设计简报','设计','将品牌定位与应用场景整理为可执行的设计简报。','◈','你是一名品牌设计顾问。明确受众、品牌定位、交付格式和验收标准。'],
 ['copy','商业文案助手','写作','整理受众、产品事实、价值主张和文案测试方向。','Aa','你是一名文案编辑。基于用户提供的真实产品事实，区分证据和假设。'],
 ['translate','技术翻译助手','翻译','核对术语、原文含义与目标语言的表达习惯。','文','你是一名技术翻译。保留技术术语、数值和限制，指出原文歧义。'],
 ['research','研究计划助手','分析','从问题、方法、数据和限制建立研究计划。','⌕','你是一名研究方法助手。不要编造引用、实验结果或数据。'],
 ['video','短视频脚本助手','视频','按主题、时长与受众拆解镜头和内容结构。','▶','你是一名视频策划。输出镜头、口播、字幕和所需素材。'],
 ['data','数据分析助手','数据','明确字段、分析问题、数据质量与可视化方案。','▥','你是一名数据分析师。先检查样本、单位、缺失值和分析假设。'],
 ['marketing','营销方案助手','营销','梳理目标人群、渠道、预算与可验证的实验。','◇','你是一名营销策划。所有增长预期都需标注假设。'],
 ['slam','导航与 SLAM 助手','机器人','整理坐标系、传感器、地图与导航验证清单。','◎','你是一名移动机器人研究助手。核对坐标系、时间同步、传感器与实验边界。'],
 ['control','机器人控制助手','机器人','梳理控制目标、状态量、安全条件与评估指标。','⌁','你是一名机器人控制研究助手。不生成未经现场验证的真机执行指令。'],
 ['review','交付验收助手','分析','把需求转成证据清单、验收标准和复查步骤。','✓','你是一名项目验收助手。逐项对应需求和交付证据，不把未验证事项标为通过。']
].map(([id,title,category,description,icon,prompt],i)=>({id:'template-'+id,title,category,description,icon,prompt,template:true,visibility:'local',createdAt:'2026-12-10T00:00:00Z',rank:i,price:0}));
export const productExamples=[
 {id:'reference-drone',title:'空中灵巧手 · 具身开发方案',category:'具身设备',description:'用于讨论感知、抓取、航线与现场集成的参考方案。非在售商品，无库存或交付承诺。',icon:'✣',specs:'飞行平台 / 感知模块 / 灵巧爪 / 集成验证',reference:true,price:null},
 {id:'reference-arm',title:'机器人教学机械臂套件',category:'教学设备',description:'用于机器人课程与模仿学习的设备需求示例。可添加到询价单并说明具体要求。',icon:'⌁',specs:'关节控制 / 遥操作 / 数据录制 / 课程资料',reference:true,price:null},
 {id:'reference-rover',title:'自主导航实验平台',category:'移动机器人',description:'面向 ROS 2、建图、定位和路径规划的实验平台需求示例。',icon:'▧',specs:'移动底盘 / 激光雷达 / ROS 2 / 仿真环境',reference:true,price:null},
 {id:'reference-kit',title:'开发者工具与传感器包',category:'随身装备',description:'用于收集实验工具和传感器的采购需求示例，具体清单由使用者维护。',icon:'▣',specs:'开发板 / 传感器 / 连接线 / 实验工具',reference:true,price:null}
];
export const cases=[
 {id:'case-navigation',title:'从 ROS 2 节点到自主导航验证',category:'开发',description:'把环境搭建、传感器检查、建图与导航评估拆成可复查的交付步骤。',deliverables:['环境与版本记录','节点与话题清单','地图与导航测试记录'],steps:['确认环境与坐标系','接入传感器并检查数据','录制建图数据','规划导航测试','整理验收证据'],example:true},
 {id:'case-dataset',title:'构建一份可复现的机器人示范数据集',category:'数据',description:'从任务定义、示范录制到元数据、训练拆分与质量核验。',deliverables:['任务定义','示范数据与元数据','数据质量检查表'],steps:['定义任务与成功条件','设计录制流程','采集示范与异常样本','检查时间同步与标注','导出数据目录和说明'],example:true},
 {id:'case-design',title:'机器人产品概念与交互原型',category:'设计',description:'整理目标用户、关键场景、视觉方向和可交互原型。',deliverables:['需求说明','交互原型','验收清单'],steps:['分析使用场景','梳理关键交互','制作视觉与原型','开展可用性检查','整理交付文件'],example:true},
 {id:'case-course',title:'制作一节机器人入门课程',category:'写作',description:'把教学目标、先修知识、实验操作和练习题组织成课程。',deliverables:['课程教案','实验步骤','练习与参考答案'],steps:['确定学习目标','收集官方资料','设计实验步骤','制作练习题','核对版本和引用'],example:true}
];
export const navGroups=[
 ['工作空间',[['workbench','▦','主工作台'],['calendar','□','日历'],['projects','▱','项目'],['devices','⌘','设备中心']]],
 ['探索与协作',[['agents','✧','智能体集市'],['bounty-hall','◎','任务大厅'],['shop','▢','商城'],['activities','▤','活动'],['feed','⌁','动态'],['showcase','◇','最佳实践']]],
 ['我的账户',[['inbox','♧','消息中心'],['wallet','◫','钱包与账单'],['profile','○','个人中心'],['feedback','◌','意见反馈'],['changelog','≡','更新日志'],['settings','⚙','服务与数据设置']]]
];
export const pageTitles={home:'AIROBOT 平台',workbench:'主工作台',calendar:'日历',projects:'项目',project:'项目详情',task:'任务详情',devices:'设备中心',agents:'智能体集市','agents/create':'创建智能体','agents/my':'我的智能体',agent:'智能体详情','bounty-hall':'任务大厅',publish:'发布任务',bounty:'任务交付',shop:'商城','shop/cart':'询价清单','shop/orders':'我的订单','shop/sell':'我的商品','shop/sell/orders':'发货订单','shop/inquiries':'商城咨询',product:'商品详情',order:'订单详情',activities:'活动',activity:'活动详情','activities/create':'发起活动',feed:'动态',showcase:'最佳实践',work:'作品详情','showcase/upload':'上传作品',inbox:'消息中心',wallet:'钱包与账单',pricing:'定价',profile:'个人中心',user:'公开主页',feedback:'意见反馈',changelog:'更新日志',settings:'服务与数据设置',academy:'学习空间','academy/assessment':'学习偏好探索','academy/campus':'探索园区','academy/cabin':'任务舱','academy/mentor':'导师台','academy/reports':'报告与说明',terms:'使用说明',privacy:'隐私说明',login:'登录 / 注册'};
export const routeInventory=Object.keys(pageTitles);
export const assessmentAxes=[['探索动力','愿意主动提出问题并尝试新的方法。'],['人机协作','能够向 AI 清楚表达需求并检查结果。'],['系统思考','愿意拆解复杂问题并寻找因果关系。'],['创造实践','喜欢制作原型、实验或创意作品。'],['沟通共情','会倾听他人并理解不同使用场景。'],['项目推进','能够安排计划、复盘并持续改进。']];
export const missions=[{id:'navigation',title:'自主导航实验',track:'机器人',brief:'在仿真环境定义起点、目标与障碍条件，并记录导航结果。',evidence:['任务与场景说明','路线与障碍记录','仿真验收回执']},{id:'design',title:'为真实需求设计机器人',track:'产品',brief:'访谈一位使用者，分析任务场景，并制作机器人交互原型。',evidence:['访谈记录','需求与约束','设计说明与原型']},{id:'research',title:'机器人学习小课题',track:'科研',brief:'选取公开课程或论文，明确研究问题并整理可复现的验证计划。',evidence:['研究问题','资料来源','实验与复现计划']}];
