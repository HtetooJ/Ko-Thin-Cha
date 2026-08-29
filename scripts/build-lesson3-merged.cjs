const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const steps = [
  { title: 'Cutting', file: 'Lesson3/Cutting/index.html', base: 'Lesson3/Cutting/' },
  { title: 'Explanation', file: 'Lesson3/Explanation/index.html', base: 'Lesson3/Explanation/' },
  { title: 'Multiple Choice', file: 'Lesson3/Exercises/MultipleChoice/index.html', base: 'Lesson3/Exercises/MultipleChoice/' },
  { title: 'Coloring', file: 'Lesson3/Exercises/Coloring/index.html', base: 'Lesson3/Exercises/Coloring/' },
  { title: 'Final Cutting', file: 'Lesson3/Exercises/Cutting/index.html', base: 'Lesson3/Exercises/Cutting/' },
];

const payload = steps.map(step => ({
  title: step.title,
  base: step.base,
  html: fs.readFileSync(path.join(root, step.file), 'utf8'),
}));

const embeddedSteps = JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');

const html = `<!doctype html>
<html lang="my">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ko Thin Cha - Lesson 3</title>
<style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:#f2f2f2}
iframe{width:100%;height:100%;border:0;display:block;background:#f2f2f2}
</style>
</head>
<body>
<iframe id="lessonFrame" title="Lesson 3"></iframe>
<script>
const steps=${embeddedSteps};
let index=0;
const frame=document.querySelector('#lessonFrame');
window.lesson3ModuleComplete=()=>{
  index+=1;
  if(index>=steps.length){location.href='Fraction-Lesson-Path.html';return}
  loadStep();
};
function withBase(step){
  const baseHref=new URL(step.base, location.href).href;
  return step.html.replace(/<head>/i, '<head><base href="'+baseHref+'">');
}
function loadStep(){
  const step=steps[index];
  frame.title='Lesson 3 - '+step.title;
  frame.srcdoc=withBase(step);
}
loadStep();
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'Lesson3.html'), html);
fs.writeFileSync(path.join(root, 'mobile/www/lesson3.html'), html);
