import {useState} from 'react'
import {menu,galeria,WA} from './data/cardapio.js'

const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`
function Whats(){return <a className="whats" href={wa('Olá! Quero reservar uma mesa no Panela de Carnaúba.')} target="_blank" rel="noreferrer" aria-label="Reservar pelo WhatsApp"><svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11 19.6L3.6 29l6.6-1.7A13 13 0 1 0 16 3Zm6.7 18.4c-.3.8-1.7 1.6-2.4 1.6-.6.1-1.4.3-4.7-1-4-1.6-6.5-5.6-6.7-5.9-.2-.3-1.6-2.1-1.6-4s1-2.9 1.4-3.3c.4-.4.8-.5 1.1-.5h.8c.3 0 .7-.1 1 .8l1.5 3.5c.1.3.2.6 0 .9l-.7 1c-.2.3-.5.6-.2 1.1.3.5 1.3 2.2 2.9 3.5 2 1.8 3.7 2.3 4.2 2.6.5.2.8.2 1.1-.2l1.4-1.7c.3-.4.6-.3 1-.2l3.3 1.6c.4.2.7.3.8.5 0 .2 0 1-.3 1.7Z"/></svg></a>}

export default function App(){
 const cats=Object.keys(menu); const [cat,setCat]=useState(cats[1]); const [foto,setFoto]=useState(null)
 const [form,setForm]=useState({nome:'',data:'',hora:'19:30',pessoas:'2',obs:''})
 const set=(k,v)=>setForm({...form,[k]:v})
 const reservar=e=>{e.preventDefault();const msg=`Olá! Quero reservar uma mesa no Panela de Carnaúba.\nNome: ${form.nome||'-'}\nData: ${form.data||'-'} às ${form.hora}\nPessoas: ${form.pessoas}${form.obs?`\nObs.: ${form.obs}`:''}`;window.open(wa(msg),'_blank')}
 return <div>
  <div className="awning" aria-hidden="true"/>
  <header className="top"><a className="logo" href="#inicio"><img src="/images/favicon.png" alt=""/><span>Panela<br/>de Carnaúba</span></a>
   <nav><a href="#cardapio">Cardápio</a><a href="#casa">A casa</a><a href="#galeria">Galeria</a><a href="#visite">Visite</a></nav>
   <a className="btn small" href="#reserva">Reservar mesa</a></header>

  <section className="hero" id="inicio">
   <div className="hero-copy"><p className="kicker">Barreirinhas · Lençóis Maranhenses</p>
    <h1>Comida de panela, <em>mesa na varanda.</em></h1>
    <p className="lead">Moqueca borbulhando, peixe na brasa e arroz de cuxá — cozinha maranhense servida sem pressa, debaixo das carnaúbas.</p>
    <div className="actions"><a className="btn" href="#reserva">Reservar pelo WhatsApp</a><a className="btn ghost" href="#cardapio">Ver o cardápio</a></div>
    <ul className="facts"><li><strong>11h–22h</strong><span>todos os dias</span></li><li><strong>Varanda + salão</strong><span>grupos até 40</span></li><li><strong>(98) 97001-2213</strong><span>reserva direta</span></li></ul>
   </div>
   <figure className="hero-photo"><img src="/images/hero.webp" alt="Varanda do restaurante ao entardecer, com panela de moqueca na mesa"/><figcaption>Hoje na panela: moqueca de camarão</figcaption></figure>
  </section>

  <section className="strip"><span>Arroz de cuxá</span><i>✦</i><span>Peixe na brasa</span><i>✦</i><span>Suco de caju</span><i>✦</i><span>Doce de buriti</span><i>✦</i><span>Farofa de manteiga</span></section>

  <section className="section" id="cardapio"><div className="head"><p className="kicker dark">Cardápio</p><h2>Preço na etiqueta, <em>como na feira.</em></h2><p>Escolha a banca e monte a mesa. Valores por prato; panelas indicadas servem duas pessoas.</p></div>
   <div className="tabs" role="tablist">{cats.map(c=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
   <div className="menu-grid">{menu[cat].map(([n,d,p])=><article className="dish" key={n}><div><h3>{n}</h3><p>{d}</p></div><span className="tag">R$ {p}</span></article>)}</div>
   <p className="note">Tem restrição alimentar? Avise na reserva — a cozinha adapta o prato quando dá.</p>
  </section>

  <section className="casa" id="casa"><img src="/images/salao.webp" alt="Salão do restaurante com luminárias de palha de carnaúba"/>
   <div><p className="kicker">A casa</p><h2>Palha, azulejo verde<br/>e panela de barro.</h2>
   <p>A Panela de Carnaúba nasceu da ideia de juntar a feira e a varanda: ingrediente da região, receita de família e mesa posta para ver o dia acabar.</p>
   <ul className="checks"><li>Ingredientes de produtores da região</li><li>Panelas para compartilhar</li><li>Espaço para grupos e aniversários</li><li>Cardápio infantil sob consulta</li></ul>
   <a className="btn light" href={wa('Olá! Quero saber mais sobre reservas para grupo no Panela de Carnaúba.')} target="_blank" rel="noreferrer">Falar com a casa</a></div>
  </section>

  <section className="section" id="galeria"><div className="head"><p className="kicker dark">Galeria</p><h2>Da varanda <em>pra mesa.</em></h2></div>
   <div className="gallery">{galeria.map(([src,alt],i)=><button key={src} className={i%5===0?'wide':''} onClick={()=>setFoto([src,alt])}><img src={src} alt={alt} loading="lazy"/><span>{alt}</span></button>)}</div>
  </section>

  <section className="reserve" id="reserva"><div><p className="kicker">Reserva</p><h2>Guarde sua mesa<br/>antes do pôr do sol.</h2><p>Preencha e envie: a mensagem chega pronta no WhatsApp <strong>(98) 97001-2213</strong>. Confirmamos por lá.</p>
   <div className="hours"><span>Seg a dom</span><strong>11h às 22h</strong><span>Cozinha até</span><strong>21h30</strong></div></div>
   <form onSubmit={reservar}>
    <label>Nome<input required value={form.nome} onChange={e=>set('nome',e.target.value)} placeholder="Seu nome"/></label>
    <div className="row"><label>Data<input required type="date" value={form.data} onChange={e=>set('data',e.target.value)}/></label>
    <label>Hora<select value={form.hora} onChange={e=>set('hora',e.target.value)}>{['11:30','12:30','13:30','18:00','19:00','19:30','20:00','20:30'].map(h=><option key={h}>{h}</option>)}</select></label>
    <label>Pessoas<select value={form.pessoas} onChange={e=>set('pessoas',e.target.value)}>{[1,2,3,4,5,6,8,10].map(n=><option key={n}>{n}</option>)}</select></label></div>
    <label>Observação<textarea rows="3" value={form.obs} onChange={e=>set('obs',e.target.value)} placeholder="Aniversário, mesa na varanda, restrição alimentar..."/></label>
    <button className="btn big" type="submit">Enviar reserva no WhatsApp</button>
   </form>
  </section>

  <section className="section faq" id="visite"><div className="head"><p className="kicker dark">Visite</p><h2>Antes de vir</h2></div>
   <div className="faq-grid">
    <details open><summary>Precisa reservar?</summary><p>Não é obrigatório, mas no jantar e em fins de semana a varanda lota. Reservar leva um minuto pelo WhatsApp.</p></details>
    <details><summary>Vocês recebem grupos?</summary><p>Sim, até 40 pessoas no salão. Para grupos acima de 10, combine o cardápio fechado com antecedência.</p></details>
    <details><summary>Tem opção vegetariana?</summary><p>Tem: arroz de cuxá sem camarão, moqueca de banana-da-terra e saladas da feira. Avise na reserva.</p></details>
    <details><summary>Onde fica?</summary><p>Centro de Barreirinhas/MA, a poucos minutos da beira do rio Preguiças. Peça a localização exata pelo WhatsApp.</p></details>
   </div>
  </section>

  <footer><div className="logo foot"><img src="/images/favicon.png" alt=""/><span>Panela de Carnaúba</span></div>
   <p>Cozinha maranhense em Barreirinhas · Todos os dias, 11h–22h · (98) 97001-2213</p>
   <a href={wa('Olá! Quero reservar uma mesa no Panela de Carnaúba.')} target="_blank" rel="noreferrer">Reservar pelo WhatsApp →</a></footer>

  {foto&&<div className="lightbox" onClick={()=>setFoto(null)}><button aria-label="Fechar">×</button><img src={foto[0]} alt={foto[1]}/><p>{foto[1]}</p></div>}
  <Whats/>
 </div>
}
