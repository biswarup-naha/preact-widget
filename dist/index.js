var n=require("preact"),e=require("preact/hooks"),o=function(e){return n.h("div",{class:"widget",onClick:e.onClick})},r=function(e){return n.h("div",{class:"chatbox",onClick:e.onClose})};module.exports=function(t){var c=e.useState(!1),i=c[1];function u(){i(function(n){return!n})}return n.h(n.Fragment,null,c[0]&&n.h(r,{onClose:u}),n.h(o,{onClick:u}))};
//# sourceMappingURL=index.js.map
