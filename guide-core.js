"use strict";

// 静态教学内容中的 $ 成对标出完整的数学表达式。原题及判分数据不参与转换。
const teach = (() => {
  function rich(text) {
    const pieces=text.split("$");
    if(pieces.length%2===0) throw Error("公式标记不完整 "+text);
    return pieces.map((p,i)=>i%2?textbookLayout.inline(p):p).join("");
  }
  function step(id,title,ask,hint,formula,options,diagram) {
    return {id,title,ask:rich(ask),hint:rich(hint),formula:rich(formula),diagram,
      options:options.map(([label,why,correct=false])=>({label:rich(label),why:rich(why),correct}))};
  }
  return step;
})();
