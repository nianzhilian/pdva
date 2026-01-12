import React from 'react'
import ReactDOM from 'react-dom'
import { compose,applyMiddleware } from 'redux';
import { Provider } from 'react-redux'
import { combineReducers, legacy_createStore as createStore } from 'redux';
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const logger1 = (store) => (next) => (action) => {
  console.log(
    "%c变化前的数据",
    "color: red; font-weight: bold;",
    store.getState()
  );
  next(action);
  console.log(
    "%c变化后的数据",
    "color: green; font-weight: bold;",
    store.getState()
  );
  console.log("");
};
function dva(){
    var op = {
        model,
        _models:[],
        router,
        _router:null,
        start,
        _store:{}
    }
    function model(modelObj){
        op._models.push(modelObj)
    }
    function router(routerFn){
        op._router = routerFn;
    }

    function getReducer(model){
        const actionTypes = [];
        if(model.reducers){
            for (const prop in model.reducers) {
                actionTypes.push({
                    type:`${model.namespace}/${prop}`,
                    reducer:model.reducers[prop]
                })
            }
        }
        return {
            name:model.namespace,
            reducer(state = model.state,action){
                //找到对应的action类型
                var temp = actionTypes.find((it)=>it.type == action.type);
                if(temp){
                    //找到则运行对应的reducer
                    return temp.reducer(state,action);
                }else{
                    //找不到则返回默认的state
                    return state;
                }
            }
        }
    }

    /**
     * 设置中间件
     */
    function getMiddwares(){
        return composeEnhancers(applyMiddleware(logger1))
    }

    //获取厂库
    function getStore(){
        var obj ={};
        //将注册的模型转换成需要的模式
        //组装成类似这样结构 {abc:reducer,bcd:reducer}
        for (const model of op._models) {
            var ob = getReducer(model);
            obj[ob.name] = ob.reducer;
        }
        var reducers = {...obj};
        var rootReducer = combineReducers(reducers);
        var store = createStore(rootReducer,getMiddwares());
        return store
    }

    //启动开始渲染
    function start(root){
        var store = getStore();
        console.log(store)
        render(root,store);
    }
    function render(root,store){
        var fn = op._router();
        var html = <Provider store={store}>
            {fn}
        </Provider>
        ReactDOM.render(html,document.querySelector(root))
    }
    return op;
}

export default dva;