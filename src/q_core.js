/* 题库核心：章节定义。每个 q_*.js 文件向 BANK 追加题目。
   出处缩写约定（完整文件名写在每题 src 中）：
   1章 = 第1章 嵌入式系统概述v2.pptx
   2章V2 = 第2章 嵌入式Linux开发基础V2.pptx（94 页）
   2章旧 = 第2章 嵌入式Linux开发基础.ppt（170 页旧版，含 2.4 进程/2.5 线程）
   3章 = 第3章 开发环境的建立-移植u-boot.pptx
   4章 = 第4章 嵌入式Linux网络编程.ppt
   5章 = 第5章 驱动程序开发.pptx
   模拟题 = 模拟题.pptx；总结复习 = 总结复习.pptx；
   习题讲解1 = 习题讲解.docx（实验一评分点）；习题讲解2 = 习题讲解2.docx（实验二评分点） */
const CHAPTERS = [
  { id: 'all',  name: '全部' },
  { id: 'paper', name: '🎲 随机组卷' },
  { id: 'c1',   name: '第1章 概述' },
  { id: 'c2a',  name: '第2章·上 命令/工具' },
  { id: 'c2b',  name: '第2章·下 进程/IPC/线程' },
  { id: 'c3',   name: '第3章 系统移植' },
  { id: 'c4',   name: '第4章 网络编程' },
  { id: 'c5',   name: '第5章 设备驱动' },
  { id: 'c6',   name: '综合应用(大题)' },
  { id: 'mock', name: '模拟题原卷 13题' },
  { id: 'lab',  name: '实验原题(一二)' }
];
const BANK = [];
