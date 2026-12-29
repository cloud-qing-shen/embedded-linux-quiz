/* 实验原题附：实验一/二的快速判断与单选，让实验章节也能“学一点考一点” */
BANK.push(
{id:"labx-01",ch:"lab",type:"tf",q:"实验一中切换用户时，把 su - syq 写成 su -syq（- 与 syq 之间没空格）也能正常切换。",ans:false,
 exp:"错。课件/实机中 su -syq 会把 -syq 当成选项连写，报“su: 认证失败”；必须写成 su - syq（中间有空格），- 表示登录式切换（进对方家目录并加载环境）。",
 src:"《习题讲解.docx》实验一第3条；《第2章 嵌入式Linux开发基础V2.pptx》P11"},
{id:"labx-02",ch:"lab",type:"single",q:"实验一中执行 chmod 764 hello.c 后，ls -l 显示的权限为（ ）。",opts:["-rwxrw-r--","-rw-rw-r--","-rwxrwxr--","-rwxr-xr--"],ans:0,
 exp:"✅A。7=rwx(属主) 6=rw-(同组) 4=r--(其他) → -rwxrw-r--；原权限 -rw-rw-r-- 是 664，未执行 chmod 前。",
 src:"《习题讲解.docx》实验一第8条；《第2章 嵌入式Linux开发基础V2.pptx》P31–P34"},
{id:"labx-03",ch:"lab",type:"tf",q:"实验一中直接执行 gcc hello.c（不带 -o）会生成名为 a.out 的可执行文件。",ans:true,
 exp:"对。gcc 不加 -o 默认输出 a.out；gcc hello.c -o hello 才生成指定名字 hello。",
 src:"《习题讲解.docx》实验一第9条；《第2章 嵌入式Linux开发基础V2.pptx》P53–P54"},
{id:"labx-04",ch:"lab",type:"tf",q:"实验一编写 Makefile 时，规则下的命令行必须以 Tab 缩进，用空格会报错。",ans:true,
 exp:"对。Makefile 命令行必须以 Tab 开头；你实机 make 成功打印 gcc hello.c -o helloMF 并生成 helloMF。",
 src:"《习题讲解.docx》实验一第10条；《第2章 嵌入式Linux开发基础V2.pptx》P64–P65"},
{id:"labx-05",ch:"lab",type:"single",q:"实验二命名管道 FIFO 两个终端正确的启动顺序是（ ）。",opts:["终端1先运行读端 fifo_read，终端2再运行写端 fifo_write","终端1先运行写端 fifo_write，终端2再运行读端 fifo_read","两个终端同时启动（同一脚本）","只开一个终端即可"],ans:0,
 exp:"✅A。只写 open(O_WRONLY) 在没有读端时会阻塞，只读 open(O_RDONLY) 在无写端时阻塞——先开读端（阻塞等待）再开写端，写端 open 立即成功。",
 src:"《习题讲解2.docx》实验二第4题（终端1/终端2 运行顺序）；《第2章 嵌入式Linux开发基础.ppt》P117–P119"},
{id:"labx-06",ch:"lab",type:"single",q:"实验二接收端用 signal(SIGINT, handler) 把 SIGINT 的默认终止动作改成自定义函数后，要结束该接收端进程应使用（ ）。",opts:["kill -9 <PID>（SIGKILL）","Ctrl+C","Ctrl+Z","exit 命令"],ans:0,
 exp:"✅A。SIGINT 默认终止已被 handler 覆盖，Ctrl+C 只触发打印；SIGKILL(9) 不能被捕获或忽略，kill -9 <PID> 可结束它。Ctrl+Z 是 SIGSTOP 暂停。",
 src:"《习题讲解2.docx》实验二第5题；《第2章 嵌入式Linux开发基础.ppt》P121–P122"}
);
