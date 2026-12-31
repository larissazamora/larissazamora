/* =============================================================
   CONTEÚDO DO SITE — edite aqui
   -------------------------------------------------------------
   Marcas, vídeos, prints, cupons, fotos de lifestyle e contatos
   ficam neste arquivo. Depois de editar, salve e recarregue a página.

   Dicas:
   - Textos ficam entre aspas simples: 'assim'.
   - Cada item de uma lista termina com vírgula.
   - Caminhos de arquivos são relativos à pasta do site,
     por exemplo 'videos/otica.mp4' ou 'prints/feedback-1.jpg'.
   ============================================================= */
window.CONTEUDO = {

  /* ---------- Contato ---------- */
  // WhatsApp: 55 + DDD + número, só números. Ex.: '5511987654321'
  // Enquanto estiver vazio, o botão abre o WhatsApp para escolher o contato.
  whatsapp: '5544999608960',
  mensagemPadrao: 'Olá, Larissa! 👋 Vim pelo seu site e gostaria de conversar sobre uma parceria.',
  email: 'larissazamora@hotmail.com',
  redes: {
    instagram: 'https://www.instagram.com/larissazamora/',
    tiktok: 'https://www.tiktok.com/@laari.lz',
    linkedin: 'https://br.linkedin.com/in/larissazamora',
    linktree: 'https://linktr.ee/larissazamora',
  },

  // Foto principal do topo (vertical). Ex.: 'img/larissa.jpg'
  fotoPerfil: 'img/larissa.jpg',

  /* ---------- Marcas (adesivos) ----------
     cor:    navy | caramel | cream | brown | sand | dusty | cocoa | blue
             ou a cor da marca em código, ex.: '#2D8A80'
     estilo: serif | caps | sans | script | display   (tipo de letra do nome)
     logo:   opcional. Ex.: 'img/logos/otica.png' (de preferência PNG com fundo transparente)
     logoTamanho: largura da logo em % do adesivo (padrão 54). Acima de ~60 a dobra pode cobrir a logo.
     tag:    não aparece embaixo do adesivo; só surge ao passar o mouse.
     A ordem da lista é a ordem dos adesivos no site.
  */
  marcas: [
    { nome: 'NIVEA',          tag: 'Parceria paga',                 cor: '#0033A0', estilo: 'caps', logo: 'img/logos/nivea.png', logoTamanho: 70 },
    { nome: 'Óticas Prevent', tag: 'Parceria · óculos',             cor: '#2D8A80', estilo: 'display', logo: 'img/logos/oticas-prevent.png', logoTamanho: 72 },
    { nome: 'Pantene',        tag: 'Recebido · MIS',                cor: 'cream',   estilo: 'display', logo: 'img/logos/pantene.png', logoTamanho: 70 },

    // Guardados para depois. Para voltar a mostrar um adesivo, apague as // do começo da linha.
    // { nome: 'Permita',        tag: 'Campanha UGC · MIS',            cor: 'navy',    estilo: 'serif' },
    // { nome: 'Pizzaria',       tag: 'Publi · gastronomia',           cor: 'brown',   estilo: 'script' },
    // { nome: 'Lanchonete',     tag: 'Publi · gastronomia',           cor: 'sand',    estilo: 'sans' },
    // { nome: 'Flow Fisioterapia e Pilates', tag: 'Experiência · bem-estar', cor: 'cream', estilo: 'serif', logo: 'img/logos/flow-pilates.png', logoTamanho: 57 },
    // { nome: 'Acessórios',     tag: 'Publi · moda',                  cor: 'cocoa',   estilo: 'script' },
  ],

  // Adesivo "Sua marca aqui" no fim da lista: true = mostra, false = esconde
  adesivoSuaMarca: true,

  /* ---------- Vídeos ----------
     categoria: ugc | experiencias | publi   (usada nos filtros)
     src:    arquivo do vídeo na pasta videos/. Ex.: 'videos/otica.mp4'
     capa:   imagem de capa (opcional). Ex.: 'videos/otica.jpg'
     link:   endereço do post no Instagram/TikTok (usado quando não houver src)
     posicaoPlay: opcional, altura do botão de play no card (ex.: '26%'), para não cobrir texto da capa
  */
  videos: [
    { marca: 'Pantene',        titulo: 'Permuta · Campanha via MIS',   tipo: 'UGC',    categoria: 'ugc',     src: 'videos/pantene.mp4', capa: 'videos/pantene.jpg', posicaoPlay: '26%', link: '' },
    { marca: 'NIVEA Facial Vitamina C 7 em 1', titulo: 'Skincare que cabe na rotina', tipo: 'UGC', categoria: 'ugc', src: 'videos/nivea-vitamina-c.mp4', capa: 'videos/nivea-vitamina-c.jpg', link: '' },
    { marca: 'NIVEA Facial Vitamina C 7 em 1', titulo: 'Um momento só meu', tipo: 'UGC', categoria: 'ugc', src: 'videos/nivea-vitamina-c-2.mp4', capa: 'videos/nivea-vitamina-c-2.jpg', link: '' },
    { marca: 'Lurya Imports',  titulo: 'Perfumaria',                   tipo: 'UGC',    categoria: 'ugc',     src: 'videos/lurya-imports.mp4', capa: 'videos/lurya-imports.jpg', link: '' },
    { marca: 'Óticas Prevent', titulo: 'Experiência na loja',          tipo: 'Experiência local',    categoria: 'experiencias',     src: 'videos/oticas-prevent.mp4', capa: 'videos/oticas-prevent.jpg', link: '' },
    { marca: 'Óticas Prevent', titulo: 'Óculos solares e de grau',     tipo: 'Publi',    categoria: 'publi',     src: 'videos/oticas-prevent-unboxing.mp4', capa: 'videos/oticas-prevent-unboxing.jpg', link: '' },
    { marca: 'Putz Ki Fome',   titulo: 'Gastronomia',                  tipo: 'Experiência local',    categoria: 'experiencias', src: 'videos/putz-ki-fome.mp4', capa: 'videos/putz-ki-fome.jpg', link: '' },
    { marca: 'Zero Pizza / Pizzaria Artesanal', titulo: 'Gastronomia',     tipo: 'Experiência local',    categoria: 'experiencias', src: 'videos/zero-pizza.mp4', capa: 'videos/zero-pizza.jpg', link: '' },
    { marca: 'Zero Pizza / Pizzaria Artesanal', titulo: 'Entrevista com o proprietário', tipo: 'Experiência local', categoria: 'experiencias', src: 'videos/zero-pizza-entrevista.mp4', capa: 'videos/zero-pizza-entrevista.jpg', link: '' },
    { marca: 'Flow Fisioterapia e Pilates', titulo: 'Rotina e bem-estar', tipo: 'Experiência local',   categoria: 'experiencias',    src: 'videos/flow-pilates.mp4', capa: 'videos/flow-pilates.jpg', link: '' },
    { marca: 'Plataforma Creators Ads', titulo: 'Divulgação da plataforma', tipo: 'Publi', categoria: 'publi',          src: 'videos/creators-ads.mp4', capa: 'videos/creators-ads.jpg', link: '' },
  ],

  /* ---------- Stories ----------
     Cada item é um trabalho. "itens" é a sequência de stories daquele trabalho
     (vídeos .mp4 ou imagens .jpg), que passam um atrás do outro ao abrir.
     capa: imagem do card. tipo: UGC | Publi | Experiência local | Recebido | Review
     Seção desativada: com a lista vazia, ela some do site e do menu.
     Para voltar a mostrar, adicione itens nesta lista. Ex.:
     { marca: 'Nome', titulo: 'O que foi feito', tipo: 'Publi', capa: 'videos/capa.jpg', itens: ['videos/story-1.mp4'] }
  */
  stories: [],

  /* ---------- Feedbacks (prints) ----------
     img: print salvo na pasta prints/. Ex.: 'prints/feedback-otica.jpg'
  */
  feedbacks: [
    { marca: 'Óticas Prevent', img: 'prints/oticas-prevent-2.jpg' },
    { marca: 'Lurya Imports',  img: 'prints/lurya-imports-1.jpg' },
    // { marca: 'Zero Pizza',     img: 'prints/zero-pizza-1.jpg' },  // aguardando print novo
  ],

  /* ---------- Cupons ----------
     valor + sufixo aparecem no canhoto do cupom (ex.: '10%' + 'off').
  */
  // Seção de cupons desativada: os cupons ficam no Linktree (botão "Meus links e cupons" no contato).
  // Para voltar a mostrar, adicione itens nesta lista.
  cupons: [],

  /* ---------- Lifestyle ----------
     img:  foto na pasta img/. Ex.: 'img/viagem-praia.jpg'
     foco: parte da foto que fica no centro da moldura (horizontal vertical). Ex.: '50% 30%' sobe a foto
     cena: ilustração provisória enquanto não há foto:
           praia | serra | cidade | cafe | bemestar | humor
     link: opcional, abre um post ao clicar
  */
  lifestyle: [
    { legenda: 'Recebidos que fazem o dia',  tag: 'Beleza',       img: 'img/lifestyle/pantene.jpg',    foco: '50% 75%', link: '' },
    { legenda: 'Movimento e equilíbrio',     tag: 'Rotina',       img: 'img/lifestyle/pilates.jpg',    foco: '50% 55%', link: '' },
    { legenda: 'Pizza sem culpa',            tag: 'Gastronomia',  img: 'img/lifestyle/zero-pizza.jpg', foco: '50% 50%', link: '' },
    { legenda: 'Noite de neve',              tag: 'Viagens',      img: 'img/lifestyle/neve.jpg',       foco: '50% 65%', link: '' },
    { legenda: 'Skincare de todo dia',       tag: 'Rotina',       img: 'img/lifestyle/nivea.jpg',      foco: '50% 50%', link: '' },
    { legenda: 'Foto de produto para a Óticas Prevent', tag: 'Fotografia', img: 'img/lifestyle/oticas-prevent.jpg', foco: '50% 50%', link: '' },
  ],
};
