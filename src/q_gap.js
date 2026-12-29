/* 审计补漏题：对照《总结复习》考点、各章课件逐页与旧笔记题库口径，补齐此前只出现在解析里的考点 */
BANK.push(
{id:"c1b-25",ch:"c1",type:"tf",q:"Linux 可以与其他操作系统（如 OS/2、Windows 等）共存于同一台机器上。",ans:true,
 exp:"✅对。课件把“多系统共存”列为 Linux 的特点之一：Linux 可与 OS/2、Windows 等其他操作系统共存于同一台机器（如双系统/多分区共存）。说“Linux 不可以与其他操作系统共存”是错的（旧笔记·测验三第16题口径）。",
 src:"《第1章 嵌入式系统概述v2.pptx》P32；《复习笔记·测验三第16题》"},
{id:"c1b-26",ch:"c1",type:"single",q:"课件列出的嵌入式系统四大应用领域是（ ）。",opts:["汽车电子、工业自动化、智能家居、医疗设备","办公文档、网页浏览、视频剪辑、电子表格","银行、保险、证券、会计","航天、核能、冶金、采矿"],ans:0,
 exp:"✅A。课件第 1.5 节“应用领域：赋能千行百业”列出四大核心领域：汽车电子（智能座舱/自动驾驶/车身控制，是嵌入式最大应用市场之一）、工业自动化（实时控制/边缘计算，工业4.0底座）、智能家居（智能中控/设备互联）、医疗设备（多参数监护仪/CT影像等）。❌B 是 PC 应用；C 是金融行业；D 只是部分特殊领域，不是课件列的四大领域。",
 src:"《第1章 嵌入式系统概述v2.pptx》P51–P55"},
{id:"c1b-27",ch:"c1",type:"single",q:"Unix 的两大分支中，属于商业闭源分支 System V 与开源分支 BSD 的代表系统分别是（ ）。",opts:["Solaris、AIX、HP-UX（System V 商业版）；FreeBSD（BSD 开源版）","Windows、macOS；Linux","iOS、Android；鸿蒙","VxWorks；FreeRTOS"],ans:0,
 exp:"✅A。Unix 子孙满堂后分两支：①商业版 System V 分支——Solaris、IBM AIX、HP-UX，专为金融、电信等关键业务打造，闭源稳定、授权成本高；②开源版 BSD 分支——加州大学伯克利分校起源，衍生 FreeBSD、OpenBSD 等，是 macOS 内核基石，也影响了 Linux。❌B macOS 属 BSD 血统但不是 System V；Windows 不是 Unix 分支；C 是移动 OS；D 是嵌入式 RTOS。",
 src:"《第1章 嵌入式系统概述v2.pptx》P35；P40（操作系统家族树）"},
{id:"c2a2-41",ch:"c2a",sub:"2.1",type:"single",q:"关于 Shell 及 Shell 命令的格式，下列说法正确的是（ ）。",opts:["Shell 是一个应用程序，接收用户输入的命令并传给系统内核执行、把结果反馈给用户；命令格式为 Command –options [argument]","Shell 是硬件芯片，命令格式为 参数 命令 选项","Shell 只能交互式使用，不能写成脚本","Shell 命令没有任何选项"],ans:0,
 exp:"✅A。课件：Shell 是一个应用程序，负责接收用户输入的命令传递给系统内核，由内核完成工作并把结果反馈；命令格式 Command –options [argument]（command 命令名、options 选项、argument 参数，参数可带可不带）。❌C Shell 既能交互式也能非交互（脚本）方式；❌D 同一种命令可有不同选项实现不同功能。",
 src:"《第2章 嵌入式Linux开发基础V2.pptx》P9–P10；P75"},
{id:"c3b-25",ch:"c3",type:"single",q:"课件“常用 BootLoader 介绍”中，下列不属于常用嵌入式 BootLoader 的是（ ）。",opts:["U-Boot","vivi","RedBoot","Windows 资源管理器"],ans:3,
 exp:"✅D。嵌入式常用 BootLoader 有 U-Boot、vivi（三星 S3C2410/2440 常用）、RedBoot、Blob、Barebox 等；Windows 资源管理器是 PC 文件管理程序，不是 BootLoader。",
 src:"《第3章 开发环境的建立-移植u-boot.pptx》P16；P17"},
{id:"c3b-26",ch:"c3",type:"single",q:"U-Boot 编译完成后，把各 .o、.a 文件连接成 ELF 可执行文件时使用的链接脚本和代码段起始地址分别是（ ）。",opts:["board/smdk2410/u-boot.lds 与 0x33F80000","/etc/fstab 与 0x00000000","Makefile 与 0x56000010","config.h 与 0x30000000"],ans:0,
 exp:"✅A。顶层 config.mk 中指定链接脚本 board/$(BOARDDIR)/u-boot.lds（smdk2410 为 board/smdk2410/u-boot.lds）和 -Ttext 起始地址 0x33F80000，把 cpu/arm920t/start.o 与各子目录生成的 .a 库按脚本链接；之后再把 ELF 转为 .bin、.srec。❌0x30000000 是 SDRAM 起始地址，0x56000010 是 GPBCON 寄存器。",
 src:"《第3章 开发环境的建立-移植u-boot.pptx》P33–P36；P37"},
{id:"c4b-31",ch:"c4",type:"single",q:"五种 I/O 模型中，“数据就绪时由内核向进程发送 SIGIO 信号通知，进程注册信号处理函数后到信号里再读写”的是（ ）。",opts:["阻塞 I/O","非阻塞 I/O","信号驱动 I/O（SIGIO）","异步 I/O"],ans:2,
 exp:"✅C。信号驱动 I/O：先设置套接字为异步访问并注册 SIGIO 信号处理函数（套接字与本进程绑定），数据就绪时内核发 SIGIO 通知进程去读写——工程中较少使用。❌阻塞 I/O 无数据挂起线程；❌非阻塞立即返回循环轮询；❌异步 I/O 是内核完成整个读写后再通知。",
 src:"《第4章 嵌入式Linux网络编程.ppt》P69；P71；P77"}
);
