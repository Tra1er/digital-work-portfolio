import test from "node:test";import assert from "node:assert/strict";import {products,initialStock,initialTasks,filterProducts,cartTotal,stockMetrics,filterStock,filterTasks,sampleSlots,csv} from "./demo-suite-core.mjs";
test("catalog filter",()=>assert.equal(filterProducts(products,"canvas","Carry").length,1));
test("cart total",()=>assert.equal(cartTotal([{id:"tote",qty:2},{id:"mug",qty:1}]),82));
test("stock metrics",()=>assert.deepEqual(stockMetrics(initialStock),{products:6,units:88,low:2,value:928.5}));
test("low stock filter",()=>assert.equal(filterStock(initialStock,"","All","low").length,2));
test("task search",()=>assert.equal(filterTasks(initialTasks,"Haven").length,2));
test("sample booking slots",()=>{assert.equal(sampleSlots("2026-12-06","private").length,0);assert.equal(sampleSlots("2026-12-07","private").length,3)});
test("CSV escaping and formula protection",()=>assert.equal(csv([{a:'=1+1'},{a:'a"b'}],["a"]),'"a"\r\n"\'=1+1"\r\n"a""b"'));