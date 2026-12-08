# 中文术语表（FRC / 机械设计）

本表是 ReCalc 汉化的**唯一术语依据**。翻译时若遇到表外术语，按"同族优先、机械设计规范优先、FRC 圈习惯其次"的顺序自行确定，并在交付说明里列出新增术语，由维护者合并回本表。

## 一、不译清单（保留英文原文）

| 类别       | 保留项                                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 品牌与站点 | ReCalc、FRC、FTC、FIRST、FIRST Robotics Competition、FIRST Tech Challenge、WPILib、Onshape、Origin Cube、FeatureScript、Chief Delphi、The Blue Alliance、GitHub、Cloudflare                            |
| 厂商       | REV、REV Robotics、CTRE、VEX、VEXpro、AndyMark、WCP（WestCoast Products）、Thrifty Bot、SDS（Swerve Drive Specialties）、Swyft Robotics、LastAnvil、VBeltGuys、Modern Robotics、Gates、BaneBots、BBMan |
| 电机型号   | Kraken X60、Kraken X44、Falcon 500、NEO、NEO Vortex、NEO 550、NEO 2.0、Minion、Thrifty Pulsar、775 RedLine、775pro、775 Snowblower、HD Hex、Core Hex、V5 Smart Motor (Red/Green/Blue)、CIM             |
| 规格代号   | GT2、GT3、HTD、HXL、RT25、#25、#35、20DP、32DP、MAXSpline、SplineXL、5mm Hex、7mm Hex、14mm Hex、1.25" Round、Nub Bore、AndyMark Hub、FOC                                                              |
| 控制符号   | kP、kV、kA、kG、kD、Q、R、RPM、MOI（仅作为缩写出现时保留，正文写"转动惯量"）                                                                                                                           |
| 单位/符号  | in、ft、mm、cm、m、lb、kg、N、N·m、ft·lb、W、hp、A、V、J、deg、rad、rpm、s、ms、%、:1                                                                                                                  |

注：型号后缀 `(FOC)` 保留；`T`（齿数单位，如 24T）保留。

例外（已定稿）：赛事全称首次出现时用官方中文名并括注英文缩写——`FIRST 机器人竞赛（FRC）`、`FIRST 科技挑战赛（FTC）`；后文一律用 `FRC` / `FTC`。单独出现的 `FRC` / `FTC` 不译。

## 二、机构与传动

| 英文                     | 中文                        | 备注                            |
| ------------------------ | --------------------------- | ------------------------------- |
| mechanism                | 机构                        |                                 |
| linear mechanism         | 直线机构                    | 升降类                          |
| elevator                 | 升降机构                    |                                 |
| cascade (elevator)       | 复绕式                      | 首次出现可写"复绕式（cascade）" |
| continuous rigging       | 连续绕绳                    |                                 |
| carriage                 | 滑台                        |                                 |
| travel / travel distance | 行程                        |                                 |
| stroke                   | 行程                        |                                 |
| arm                      | 机械臂                      |                                 |
| arm length               | 臂长                        |                                 |
| intake                   | 进料机构                    |                                 |
| roller / roller diameter | 进料辊 / 进料辊直径         |                                 |
| flywheel                 | 飞轮                        | 储能轮                          |
| shooter                  | 发射轮                      | 直接接触球的轮                  |
| secondary shooter        | 副发射轮                    |                                 |
| projectile / ball        | 弹丸 / 球                   | FRC 语境多为"球"                |
| drivetrain               | 底盘                        |                                 |
| drivetrain speed         | 底盘速度                    |                                 |
| swerve module            | 转向驱动模块（swerve 模块） |                                 |
| spool                    | 卷筒                        |                                 |
| spool diameter           | 卷筒直径                    |                                 |
| wheel                    | 车轮                        | 飞轮语境例外                    |
| wheel diameter           | 轮径                        |                                 |

## 三、传动件

| 英文                            | 中文              | 备注                           |
| ------------------------------- | ----------------- | ------------------------------ |
| belt / timing belt              | 同步带            |                                |
| belt drive                      | 同步带传动        |                                |
| pulley                          | 同步带轮（带轮）  | 首次可写"同步带轮"，后续"带轮" |
| pitch                           | 节距              |                                |
| pitch diameter                  | 节圆直径          |                                |
| pitch length / datum length     | 节线长 / 基准长度 |                                |
| tooth / teeth / tooth count     | 齿 / 齿数         |                                |
| teeth in mesh                   | 啮合齿数          |                                |
| pulley clearance                | 带轮间隙          |                                |
| belt tooth increment            | 齿数步进          |                                |
| custom belt                     | 自定义同步带      |                                |
| center-to-center (C-C) distance | 中心距            |                                |
| extra center                    | 额外中心距        | 安装余量                       |
| chain                           | 链条              |                                |
| chain links                     | 链节数            |                                |
| half links                      | 半节链            |                                |
| sprocket                        | 链轮              |                                |
| gear                            | 齿轮              |                                |
| gear stage                      | 齿轮级            |                                |
| gearbox                         | 减速箱            |                                |
| planetary (gearbox)             | 行星减速箱        |                                |
| gear ratio                      | 传动比（齿轮比）  | 全站统一"传动比"               |
| ratio                           | 传动比            |                                |
| reduction                       | 减速比            |                                |
| ratio finder                    | 传动比搜索        | 工具名                         |
| bore                            | 轴孔              |                                |
| hex bore / round bore           | 六角孔 / 圆孔     |                                |
| hub                             | 轮毂              |                                |
| shaft                           | 轴                |                                |
| vendor                          | 厂商              |                                |
| part number                     | 零件号            |                                |

## 四、电机与电气

| 英文                                           | 中文               | 备注                         |
| ---------------------------------------------- | ------------------ | ---------------------------- |
| motor                                          | 电机               |                              |
| motor controller                               | 电机控制器         |                              |
| stall torque                                   | 堵转扭矩           |                              |
| stall current                                  | 堵转电流           |                              |
| free speed                                     | 空载转速           |                              |
| free current                                   | 空载电流           |                              |
| current limit                                  | 电流限制           |                              |
| stator limit                                   | 定子电流限制       |                              |
| supply limit                                   | 供电电流限制       |                              |
| supply voltage                                 | 供电电压           |                              |
| nominal voltage                                | 额定电压           |                              |
| battery resistance                             | 电池内阻           |                              |
| voltage / current / power                      | 电压 / 电流 / 功率 |                              |
| torque                                         | 扭矩               | 全站统一"扭矩"（不写"转矩"） |
| rpm                                            | 转速               | 单位符号 rpm 保留            |
| angular velocity                               | 角速度             |                              |
| linear velocity                                | 线速度             |                              |
| acceleration                                   | 加速度             |                              |
| position                                       | 位置               |                              |
| error                                          | 误差               | 控制语境；报错语境用"错误"   |
| end error                                      | 终点误差           |                              |
| moment of inertia / MOI                        | 转动惯量           |                              |
| effective MOI                                  | 等效转动惯量       |                              |
| efficiency                                     | 效率               |                              |
| load                                           | 负载               |                              |
| max achievable RPM                             | 可达最高转速       |                              |
| mechanim optimization / mechanism optimization | 机构优化           |                              |

## 五、控制与仿真

| 英文                         | 中文                    | 备注                                                           |
| ---------------------------- | ----------------------- | -------------------------------------------------------------- |
| feedback gain                | 反馈增益                |                                                                |
| kP / kV / kA / kG / kD       | 保留符号                | 首次出现可在括号里说明：比例/速度前馈/加速度前馈/重力前馈/微分 |
| control loop period          | 控制环周期              |                                                                |
| sensor delay                 | 传感器延迟              |                                                                |
| Kalman filter                | 卡尔曼滤波              |                                                                |
| standard deviation / std dev | 标准差                  |                                                                |
| Bryson's rule                | 布赖森规则              | 首次可写"布赖森规则（Bryson's rule）"                          |
| Q position / Q velocity      | Q 位置权重 / Q 速度权重 |                                                                |
| R (Volts)                    | R 控制权重（伏特）      | 界面短标签写作 `R（伏特）`                                     |
| trapezoidal profile          | 梯形速度曲线            |                                                                |
| simulation                   | 仿真                    |                                                                |
| spinup time                  | 加速时间                |                                                                |
| recovery time                | 恢复时间                |                                                                |
| speed drop                   | 转速跌落                |                                                                |
| post-shot speed              | 射后转速                |                                                                |
| energy to ball               | 传递到球的能量          |                                                                |
| ball initial velocity        | 球初速度                |                                                                |
| ball exit velocity           | 球出射速度              |                                                                |
| ball initial spin            | 球初始自旋              |                                                                |
| ball spin rate               | 球自旋速率              |                                                                |

## 六、界面通用

| 英文                                | 中文                 |
| ----------------------------------- | -------------------- |
| calculator                          | 计算器               |
| Home                                | 首页                 |
| Calculators                         | 计算器               |
| Information                         | 信息                 |
| Shortcuts                           | 快捷链接             |
| Motors                              | 电机                 |
| About                               | 关于                 |
| Privacy                             | 隐私政策             |
| copy link                           | 复制链接             |
| copied                              | 已复制               |
| import / export                     | 导入 / 导出          |
| suggested                           | 推荐                 |
| custom                              | 自定义               |
| guessed                             | 估算值               |
| enabled                             | 启用                 |
| in stock / backorder / out of stock | 有货 / 补货中 / 缺货 |
| warning                             | 警告                 |
| error                               | 错误                 |
| loading                             | 加载中               |
| search                              | 搜索                 |
| filter / filters                    | 筛选 / 筛选条件      |
| reset                               | 重置                 |
| add / remove                        | 添加 / 移除          |
| delete                              | 删除                 |
| compare to                          | 对比                 |
| target                              | 目标                 |
| type                                | 类型                 |
| quantity                            | 数量                 |
| weight                              | 重量                 |
| price                               | 价格                 |
| stock                               | 库存                 |
| settings                            | 设置                 |
| dark mode / light mode              | 深色模式 / 浅色模式  |
| stack trace                         | 堆栈跟踪             |
| toggle sidebar                      | 切换侧边栏           |

## 七、行文规范

1. **中英混排空格**：中文与英文、数字之间加一个半角空格（`FRC 机器人`、`5mm 节距`、`24T 带轮`）。
2. **标点**：中文句子用全角标点（，。：；！？（）" "），数值、单位、代码、符号用半角。
3. **单位不转写**：`5mm` 不写"5 毫米"，`1.5 in` 不写"1.5 英寸"，`24T` 不写"24 齿"（标签本身是"齿数"时例外）。
4. **短标签不加句号**：按钮、表头、下拉项、徽标不加标点；一句以上的说明用句号结尾。
5. **人称**：用"你"，不用"您"；尽量用无主语祈使句（"输入中心距"）。
6. **避免翻译腔**：不写"进行……操作""对……进行计算"，直接写动作（"计算""输入""选择"）。
7. **不使用 emoji**（仓库规范）。
8. **错误信息**：保留可操作信息（例如"必须是正数"），不要只写"输入错误"。
9. **标题风格**：功能名用名词短语（"同步带计算器"），不写"计算同步带"。

## 八、汉化落地时补充的术语

| 英文                            | 中文                                | 场景                                 |
| ------------------------------- | ----------------------------------- | ------------------------------------ |
| COTS / Commercial off-the-shelf | 成品（成品件）                      | `匹配的成品同步带`、`匹配的成品齿轮` |
| SKU                             | 零件号                              | 表格列                               |
| durometer                       | 邵氏硬度                            | 车轮表头                             |
| step-up                         | 增速比                              | 与"减速比"配对                       |
| stage / stages                  | 级 / 传动级、级数                   | 传动级数计数                         |
| gearbox solution                | 减速箱方案                          | 传动比搜索                           |
| transmission family             | 传动形式                            | 齿轮 / 同步带 / 链条 / 行星减速箱    |
| current draw                    | 取用电流                            | 电机对比表                           |
| data from                       | 数据来源                            | 电机对比表                           |
| free speed                      | 空载转速                            |                                      |
| peak supply / avg power         | 峰值供电 / 平均功率                 | 最优配置网格                         |
| effective MOI                   | 等效转动惯量                        |                                      |
| unit                            | 单位                                | 单位下拉占位                         |
| N/A                             | 暂无                                | 缺少零件号时的回退                   |
| Width                           | 宽度（`Belt Width` 才用"带宽"）     | 通用列名                             |
| Diameter                        | 直径（`Wheel Diameter` 才用"轮径"） | 通用列名                             |

轮型枚举显示映射（数据值保持英文）：Flex → 柔性、Compliant → 弹性、Grip → 抓地、Traction → 牵引、Omni → 全向、Mecanum → 麦克纳姆、Pneumatic → 气动、Billet → 铝制；硬度 Soft/Medium/Hard → 软/中/硬。

分析类术语：self-hosted → 自托管；cookieless analytics → 无 Cookie 分析；crash reporting → 崩溃报告；breadcrumbs → 面包屑；scroll depth → 滚动深度；UTM campaign tags → UTM 活动标签；one-way hash → 单向哈希；session ID → 会话 ID；dyno data → 测功数据；disclaimer → 免责声明；absolute free speed → 空载转速绝对值；relative free speed → 空载转速百分比；geared to same speed → 按传动比换算到同速。
