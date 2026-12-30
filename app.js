const courses = [
 {id:"portugues",title:"Língua Portuguesa",category:"base",level:"Básico",desc:"Compreensão, interpretação e estrutura da língua.",lessons:1,icon:"Aa",lesson:"portugues-01"},
 {id:"matematica",title:"Matemática e Raciocínio Lógico",category:"base",level:"Básico",desc:"Fundamentos matemáticos e resolução de problemas.",lessons:0,icon:"∑"},
 {id:"informatica",title:"Informática",category:"base",level:"Básico",desc:"Conceitos de tecnologia, sistemas e internet.",lessons:0,icon:"⌘"},
 {id:"constitucional",title:"Direito Constitucional",category:"base",level:"Básico",desc:"Organização do Estado e direitos fundamentais.",lessons:0,icon:"§"},
 {id:"administrativo",title:"Direito Administrativo",category:"base",level:"Básico",desc:"Princípios e organização da Administração Pública.",lessons:0,icon:"⚖"},
 {id:"metro",title:"Trilha Metrô-DF",category:"especifico",level:"Trilha",desc:"Preparação a ser ajustada ao cargo e ao edital.",lessons:0,icon:"M"},
 {id:"ibram",title:"Trilha IBRAM-DF",category:"especifico",level:"Trilha",desc:"Base ambiental e conteúdos específicos a confirmar.",lessons:0,icon:"I"},
 {id:"tj",title:"Trilha TJDFT",category:"especifico",level:"Acompanhar",desc:"Acompanhar oportunidades e requisitos dos cargos.",lessons:0,icon:"T"}
];
const lesson = {
 id:"portugues-01",course:"Língua Portuguesa",title:"Interpretação e compreensão de textos",level:"Básico",duration:"25 min de teoria",
 html:`<p>Interpretar um texto é construir sentido a partir do que está escrito, considerando as informações, a organização das ideias e o contexto. Em provas, não basta localizar palavras: é necessário entender o que o texto afirma e o que pode ser concluído com segurança.</p>
 <h3>1. Compreensão x interpretação</h3>
 <p><strong>Compreensão</strong> busca informações que estão explícitas no texto. A resposta pode ser localizada diretamente em uma frase ou trecho.</p>
 <p><strong>Interpretação</strong> exige relacionar informações e chegar a uma conclusão autorizada pelo texto. A conclusão não pode contradizer o que foi apresentado nem acrescentar fatos sem apoio.</p>
 <div class="tip"><strong>Dica de prova:</strong> quando a questão disser “de acordo com o texto”, procure evidências no próprio texto. Evite responder com sua opinião ou com conhecimentos externos.</div>
 <h3>2. Tema e ideia principal</h3>
 <p>O <strong>tema</strong> é o assunto geral. A <strong>ideia principal</strong> é aquilo que o texto comunica sobre esse assunto. Um texto pode falar sobre educação (tema) e defender que a leitura frequente amplia o vocabulário (ideia principal).</p>
 <h3>3. Inferência</h3>
 <p>Inferir é concluir algo que não está escrito literalmente, mas que decorre das pistas apresentadas. Uma inferência válida precisa ser sustentada pelo texto.</p>
 <h3>4. Como resolver questões</h3>
 <ol><li>Leia o comando antes de marcar a alternativa.</li><li>Identifique o trecho que sustenta a resposta.</li><li>Elimine alternativas que exageram, generalizam ou contradizem o texto.</li><li>Desconfie de palavras absolutas como “sempre”, “nunca” e “todos” quando o texto não as justificar.</li></ol>
 <h3>Exemplo</h3>
 <p>Texto: “Embora a tecnologia facilite o acesso à informação, a qualidade da aprendizagem depende também da capacidade de avaliar as fontes.”</p>
 <p>A ideia central não é que a tecnologia prejudica a aprendizagem. O trecho afirma que o acesso facilitado precisa ser acompanhado de avaliação crítica das fontes.</p>
 <div class="tip"><strong>Resumo:</strong> compreender é localizar o que está explícito; interpretar é construir conclusões sustentadas pelas informações do texto.</div>`
};
const questions = [
 {q:"Quando uma questão pede uma informação explícita no texto, ela exige principalmente:",opts:["Uma opinião pessoal do candidato.","A localização de uma informação apresentada diretamente.","Uma hipótese sem apoio textual.","Conhecimento externo ao texto."],a:1,why:"Informação explícita está apresentada diretamente no texto. A tarefa é localizar e compreender o trecho."},
 {q:"Uma inferência válida deve:",opts:["Contradizer o texto para ampliar o debate.","Ser baseada em pistas e informações do texto.","Depender exclusivamente da experiência pessoal.","Ser sempre uma informação escrita literalmente."],a:1,why:"Inferir é concluir algo não declarado literalmente, mas sustentado pelas pistas do texto."},
 {q:"Qual alternativa descreve melhor a ideia principal de um texto?",opts:["O assunto mais amplo de que ele trata.","Um detalhe secundário isolado.","O que o texto comunica sobre o assunto.","A opinião do leitor após a leitura."],a:2,why:"O tema é o assunto geral; a ideia principal expressa o que o texto comunica sobre esse assunto."}
];
const STORE="meuEstudos.v1";
let state=loadState(), currentQuestion=0, chosen=null, answered=false, currentFilter="todos";
function loadState(){try{return JSON.parse(localStorage.getItem(STORE))||{completed:[],answers:[],history:[]}}catch(e){return{completed:[],answers:[],history:[]}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state));renderStats()}
function renderStats(){
 const total=state.answers.length, correct=state.answers.filter(x=>x.correct).length, rate=total?Math.round(correct/total*100)+"%":"—";
 ["stat-lessons","progress-lessons"].forEach(id=>{let el=document.getElementById(id);if(el)el.textContent=state.completed.length});
 ["stat-questions","progress-questions"].forEach(id=>{let el=document.getElementById(id);if(el)el.textContent=total});
 ["stat-rate","progress-rate"].forEach(id=>{let el=document.getElementById(id);if(el)el.textContent=rate});
 const hp=document.getElementById("home-progress");if(hp)hp.style.width=state.completed.includes(lesson.id)?"100%":"0%";
 renderHistory();
}
function go(view){
 document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
 const target=document.getElementById("view-"+view);if(target)target.classList.add("active");
 document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const titles={home:"Bom estudo começa com constância.",courses:"Sua sala de aula",lesson:"Aula",questions:"Treino de questões",progress:"Acompanhe sua evolução"};
 document.getElementById("page-title").textContent=titles[view]||"Meu Estudos";
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderCourses(){
 const grid=document.getElementById("course-grid");grid.innerHTML="";
 courses.filter(c=>currentFilter==="todos"||c.category===currentFilter).forEach(c=>{
  const card=document.createElement("article");card.className="course-card";
  card.innerHTML=`<div class="course-top"><span class="course-icon">${c.icon}</span><span class="course-badge">${c.level}</span></div><h3>${c.title}</h3><p>${c.desc}</p><span class="course-meta">${c.lessons?c.lessons+" aula disponível":"Conteúdo em preparação"}</span><button ${c.lesson?'data-open-lesson="'+c.lesson+'" disabled':''}>${c.lesson?"Acessar aula":"Em preparação"}</button>`;
  grid.appendChild(card);
 });
}
function openLesson(){
 document.getElementById("lesson-content").innerHTML=`<div class="lesson-wrap"><div class="lesson-header"><p class="eyebrow">LÍNGUA PORTUGUESA · NÍVEL BÁSICO</p><h2>${lesson.title}</h2><p>Aula 01 · ${lesson.duration}</p></div><article class="lesson-body">${lesson.html}<div class="lesson-actions"><button class="primary-action" id="complete-lesson">${state.completed.includes(lesson.id)?"Aula concluída ✓":"Marcar aula como concluída"}</button><button class="secondary-action" data-view="questions">Praticar questões →</button></div></article></div>`;
 document.getElementById("complete-lesson").addEventListener("click",()=>{if(!state.completed.includes(lesson.id)){state.completed.push(lesson.id);state.history.unshift({label:"Aula concluída: Interpretação de textos",date:new Date().toLocaleDateString("pt-BR")});save();openLesson()}});
 go("lesson");
}
function renderQuiz(){
 const q=questions[currentQuestion],area=document.getElementById("quiz-area");
 area.innerHTML=`<div class="eyebrow">QUESTÃO ${currentQuestion+1} DE ${questions.length} · PORTUGUÊS</div><div class="quiz-question">${q.q}</div><div id="options">${q.opts.map((o,i)=>`<button class="quiz-option" data-option="${i}">${String.fromCharCode(65+i)}) ${o}</button>`).join("")}</div><div id="quiz-feedback"></div><div class="lesson-actions"><button class="primary-action" id="check-answer">Corrigir resposta</button><button class="secondary-action" id="next-question" style="display:none">Próxima questão →</button></div>`;
 chosen=null;answered=false;
 area.querySelectorAll("[data-option]").forEach(b=>b.addEventListener("click",()=>{if(answered)return;chosen=Number(b.dataset.option);area.querySelectorAll("[data-option]").forEach(x=>x.classList.toggle("selected",x===b))}));
 document.getElementById("check-answer").addEventListener("click",()=>{
  if(chosen===null){document.getElementById("quiz-feedback").innerHTML='<div class="quiz-feedback bad">Selecione uma alternativa antes de corrigir.</div>';return}
  if(answered)return;answered=true;const correct=chosen===q.a;state.answers.push({correct,question:q.q});state.history.unshift({label:"Questão "+(correct?"acertada":"respondida com erro")+" · Português",date:new Date().toLocaleDateString("pt-BR")});save();
  document.getElementById("quiz-feedback").innerHTML=`<div class="quiz-feedback ${correct?"good":"bad"}"><strong>${correct?"Resposta correta!":"Vamos revisar."}</strong><br>${q.why}</div>`;
  document.getElementById("check-answer").style.display="none";document.getElementById("next-question").style.display="inline-block";
 });
 document.getElementById("next-question").addEventListener("click",()=>{currentQuestion=(currentQuestion+1)%questions.length;renderQuiz()});
}
function renderHistory(){const el=document.getElementById("history-list");if(!el)return;if(!state.history.length){el.innerHTML='<p class="muted">Ainda não há atividades registradas. Faça uma aula ou responda uma questão para começar.</p>';return}el.innerHTML=state.history.slice(0,12).map(h=>`<div class="history-item"><span>${h.label}</span><span>${h.date}</span></div>`).join("")}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]");if(view){e.preventDefault();go(view.dataset.view)}
 const open=e.target.closest("[data-open-lesson]");if(open)openLesson();
 const filter=e.target.closest("[data-filter]");if(filter){currentFilter=filter.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===filter));renderCourses()}
});
document.getElementById("today-label").textContent=new Date().toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"});
renderCourses();renderQuiz();renderStats();
