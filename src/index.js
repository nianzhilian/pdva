import React from 'react'
import dva from './dva';
import App from './App'
import history from './history';
import counter from './dva-config/module/counter';
import dvaLoading from './dva/dva-loading';
import ConfigApp from './ConfigApp';
//创建一个dva对象
 const app = dva({
    extranReducers:{
        abc(state = 0,action){
            return state;
        }
    },
    history: history
    // onEffect:function(oldEffect,sagaEffects,model,type){
    //     return function*(action){
    //         console.log('触发loading',action)
    //         yield oldEffect(action)
    //         console.log("loading触发结束")
    //     }
    // }
 });

 app.use(dvaLoading())

 //启动之前定义模型
 app.model(counter)

 //启动之前设置跟路由
 app.router(ConfigApp)
console.log(app)
 //启动
 app.start("#root")

