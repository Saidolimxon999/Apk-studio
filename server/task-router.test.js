'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {routeTask,studioCapabilities}=require('./task-router');

test('routes code tasks to coding specialists',()=>{
 const r=routeTask('HTML va CSS kodini yozib, bugni tuzat');
 assert.ok(r.studios.includes('code'));
 assert.ok(r.agents.includes('frontend'));
 assert.ok(r.agents.includes('debug'));
});
test('routes game tasks to game specialists',()=>{
 const r=routeTask('Unity uchun 3D o‘yin mexanikasini yarat');
 assert.ok(r.studios.includes('game'));
 assert.ok(r.agents.includes('game'));
 assert.ok(r.agents.includes('3d'));
});
test('routes Blender 3D tasks to 3D specialists',()=>{\n const r=routeTask('Blender orqali 3D model yarat');\n assert.ok(r.studios.includes('3d'));\n assert.ok(r.agents.includes('3d'));\n});\ntest('routes media tasks to media specialists',()=>{
 const r=routeTask('Video montaj va audio ovoz');
 assert.ok(r.studios.includes('media'));
 assert.ok(r.agents.includes('video'));
});
test('returns a safe default for general questions',()=>{
 const r=routeTask('Salom, bugun ob-havo qanday?');
 assert.equal(r.primary,'general');
 assert.deepEqual(r.agents,['planner']);
});
test('does not advertise unavailable engines as ready',()=>{
 const capabilities=studioCapabilities();
 assert.ok(capabilities.some(x=>x.status==='prototype'));
 assert.ok(capabilities.filter(x=>['game','media'].includes(x.id)).every(x=>x.status!=='available'));
});
