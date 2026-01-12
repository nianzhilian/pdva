import React from 'react'
import dva from './dva';
import App from './App'
import counter from './dva-config/module/counter';

//创建一个dva对象
 const app = dva();

 //启动之前定义模型
 app.model(counter)

 //启动之前设置跟路由
 app.router(()=><App />)
console.log(app)
 //启动
 app.start("#root")

