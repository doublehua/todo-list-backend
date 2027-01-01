import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  

  const config = new DocumentBuilder()
    .setTitle('Todo-List')
    .setDescription('学习nestj后端项目API文档')
    .setVersion('1.0')
    .addTag('用户')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    // 浏览器标签页标题
    customSiteTitle: 'Todo-List 接口文档',
    // 注入汉化脚本：把 Swagger UI 界面的英文文案替换成中文
    customJsStr: `(function(){
      var map = {
        "Search":"搜索", "Servers":"服务器", "Schemas":"模型", "Try it out":"试用",
        "Execute":"执行", "Clear":"清空", "Cancel":"取消", "Parameters":"参数",
        "Responses":"响应", "Request body":"请求体", "Response body":"响应体",
        "Example Value":"示例值", "Example":"示例", "Model":"模型", "Description":"描述",
        "Name":"名称", "Value":"值", "Type":"类型", "Required":"必填",
        "No servers defined":"未定义服务器", "No example provided":"未提供示例",
        "Add string":"添加字符串", "Download":"下载", "Explore":"浏览",
        "Authorize":"授权", "Logout":"退出", "Available authorizations":"可用授权",
        "Close":"关闭", "Copy":"复制", "Copied!":"已复制！", "Error":"错误",
        "Headers":"请求头", "Loading...":"加载中...", "Expand":"展开", "Collapse":"折叠",
        "default":"默认", "Response headers":"响应头", "Server":"服务器", "Base URL":"基础路径"
      };
      function walk(n){
        if(n.nodeType===3){ var t=n.textContent.trim(); if(map[t]!==undefined){ n.textContent=map[t]; } }
        else if(n.nodeType===1){ if(n.placeholder && map[n.placeholder]!==undefined){ n.placeholder=map[n.placeholder]; } for(var i=0;i<n.childNodes.length;i++){ walk(n.childNodes[i]); } }
      }
      function run(){ var root=document.getElementById('swagger-ui'); if(root){ walk(root); } }
      run();
      var ob=new MutationObserver(function(){ run(); });
      ob.observe(document.documentElement, { childList:true, subtree:true });
    })();`,
  });


  await app.listen(process.env.PORT ?? 5000);
}
await bootstrap();
