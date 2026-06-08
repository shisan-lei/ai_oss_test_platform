0、安装依赖：uv sync
1、langgraph_api、langgraph_license、langgraph_runtime_postgres 这三个文件保持在当前目录下不动
2、将langgraph_source/checkpoint/postgres 复制到 .venv/lib/langgraph/checkpoint 目录下
3、将langgraph_source/store/postgres 复制到 .venv/lib/langgraph/store 目录下
4、openapi.json 要和langgraph_api在一起，不能删除
5、storage目录下是数据库创建脚本，默认不动
6、可以在langgraph.json文件中配置智能体
7、根据自己的情况修改.env文件中的如下信息：
    DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
    REDIS_URI=redis://:xxxxxxxxxxxxx
    DATABASE_URI=postgres://xxxxxxxxxxxxxx
8、启动自定义的后端登录及注册系统的目录：直接运行 app/main.py
