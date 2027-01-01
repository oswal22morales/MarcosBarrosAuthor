(function () {
  const events = [
    { dates: { en: 'January 16–24, 2027', es: '16–24 de enero de 2027', pt: '16–24 de janeiro de 2027' }, name: { en: 'New Delhi World Book Fair', es: 'Feria Mundial del Libro de Nueva Delhi', pt: 'Feira Mundial do Livro de Nova Délhi' }, venue: { en: 'Bharat Mandapam, New Delhi, India', es: 'Bharat Mandapam, Nueva Delhi, India', pt: 'Bharat Mandapam, Nova Délhi, Índia' }, summary: { en: 'India’s major book fair, bringing together publishers and readers across languages.', es: 'La principal feria del libro de India reúne a editoriales y lectores de distintas lenguas.', pt: 'A principal feira do livro da Índia reúne editoras e leitores de vários idiomas.' }, url: 'https://www.nbtindia.gov.in/ndwbf2027/' },
    { dates: { en: 'January 21–31, 2027', es: '21–31 de enero de 2027', pt: '21–31 de janeiro de 2027' }, name: { en: 'Tokyo Art Book Fair', es: 'Tokyo Art Book Fair', pt: 'Tokyo Art Book Fair' }, venue: { en: 'Museum of Contemporary Art Tokyo, Japan', es: 'Museo de Arte Contemporáneo de Tokio, Japón', pt: 'Museu de Arte Contemporânea de Tóquio, Japão' }, summary: { en: 'An international fair focused on art books and independent publishing.', es: 'Feria internacional dedicada a los libros de arte y la edición independiente.', pt: 'Feira internacional dedicada a livros de arte e à publicação independente.' }, url: 'https://tokyoartbookfair.com/en/' },
    { dates: { en: 'March 16–18, 2027', es: '16–18 de marzo de 2027', pt: '16–18 de março de 2027' }, name: { en: 'The London Book Fair', es: 'The London Book Fair', pt: 'The London Book Fair' }, venue: { en: 'Excel London, United Kingdom', es: 'Excel London, Reino Unido', pt: 'Excel London, Reino Unido' }, summary: { en: 'A leading publishing trade fair for rights, business, and ideas.', es: 'Una importante feria profesional para los derechos, los negocios y las ideas editoriales.', pt: 'Uma importante feira profissional de direitos, negócios e ideias editoriais.' }, attendance: true, url: 'https://www.londonbookfair.co.uk/' },
    { dates: { en: 'April 5–8, 2027', es: '5–8 de abril de 2027', pt: '5–8 de abril de 2027' }, name: { en: 'Bologna Children’s Book Fair', es: 'Feria del Libro Infantil de Bolonia', pt: 'Feira do Livro Infantil de Bolonha' }, venue: { en: 'BolognaFiere, Bologna, Italy', es: 'BolognaFiere, Bolonia, Italia', pt: 'BolognaFiere, Bolonha, Itália' }, summary: { en: 'An international meeting place for children’s and young adult publishing.', es: 'Encuentro internacional de la edición infantil y juvenil.', pt: 'Encontro internacional da publicação infantil e juvenil.' }, url: 'https://www.bolognachildrensbookfair.com/en/' },
    { dates: { en: 'April 16–18, 2027', es: '16–18 de abril de 2027', pt: '16–18 de abril de 2027' }, name: { en: 'Festival du Livre de Paris', es: 'Festival du Livre de Paris', pt: 'Festival du Livre de Paris' }, venue: { en: 'Grand Palais, Paris, France', es: 'Grand Palais, París, Francia', pt: 'Grand Palais, Paris, França' }, summary: { en: 'A major public celebration of books, authors, and literary culture.', es: 'Una gran celebración abierta al público de los libros, autores y la cultura literaria.', pt: 'Uma grande celebração pública de livros, autores e cultura literária.' }, url: 'https://www.festivaldulivredeparis.fr/' },
    { dates: { en: 'April 22–May 10, 2027', es: '22 de abril–10 de mayo de 2027', pt: '22 de abril–10 de maio de 2027' }, name: { en: 'Buenos Aires International Book Fair', es: 'Feria Internacional del Libro de Buenos Aires', pt: 'Feira Internacional do Livro de Buenos Aires' }, venue: { en: 'La Rural, Buenos Aires, Argentina', es: 'La Rural, Buenos Aires, Argentina', pt: 'La Rural, Buenos Aires, Argentina' }, summary: { en: 'One of Latin America’s largest book fairs, with a broad public program.', es: 'Una de las mayores ferias del libro de América Latina, con una amplia programación pública.', pt: 'Uma das maiores feiras do livro da América Latina, com ampla programação pública.' }, url: 'https://www.feriadellibro.ar/' },
    { dates: { en: 'May 28–June 13, 2027', es: '28 de mayo–13 de junio de 2027', pt: '28 de maio–13 de junho de 2027' }, name: { en: 'Madrid Book Fair', es: 'Feria del Libro de Madrid', pt: 'Feira do Livro de Madri' }, venue: { en: 'El Retiro Park, Madrid, Spain', es: 'Parque de El Retiro, Madrid, España', pt: 'Parque do Retiro, Madri, Espanha' }, summary: { en: 'A much-loved outdoor book fair in Madrid’s historic Retiro Park.', es: 'Una popular feria al aire libre en el histórico parque madrileño de El Retiro.', pt: 'Uma tradicional feira ao ar livre no histórico Parque do Retiro, em Madri.' }, url: 'https://ferialibromadrid.com/' },
    { dates: { en: 'September 3–12, 2027', es: '3–12 de septiembre de 2027', pt: '3–12 de setembro de 2027' }, name: { en: 'Bienal do Livro Rio', es: 'Bienal do Livro Rio', pt: 'Bienal do Livro Rio' }, venue: { en: 'Riocentro, Rio de Janeiro, Brazil', es: 'Riocentro, Río de Janeiro, Brasil', pt: 'Riocentro, Rio de Janeiro, Brasil' }, summary: { en: 'A major Brazilian book festival for readers, schools, publishers, and authors.', es: 'Un gran encuentro brasileño para lectores, escuelas, editoriales y autores.', pt: 'Um grande encontro brasileiro para leitores, escolas, editoras e autores.' }, url: 'https://www.bienaldolivro.com.br/' },
    { dates: { en: 'October 6–10, 2027', es: '6–10 de octubre de 2027', pt: '6–10 de outubro de 2027' }, name: { en: 'Frankfurter Buchmesse', es: 'Feria del Libro de Fráncfort', pt: 'Feira do Livro de Frankfurt' }, venue: { en: 'Frankfurt am Main, Germany', es: 'Fráncfort del Meno, Alemania', pt: 'Frankfurt am Main, Alemanha' }, summary: { en: 'A global publishing marketplace and major meeting point for the book industry.', es: 'Un mercado editorial global y punto de encuentro clave para la industria del libro.', pt: 'Um mercado editorial global e importante ponto de encontro da indústria do livro.' }, url: 'https://www.buchmesse.de/en' },
    { dates: { en: 'November 27–December 5, 2027', es: '27 de noviembre–5 de diciembre de 2027', pt: '27 de novembro–5 de dezembro de 2027' }, name: { en: 'Guadalajara International Book Fair (FIL)', es: 'Feria Internacional del Libro de Guadalajara (FIL)', pt: 'Feira Internacional do Livro de Guadalajara (FIL)' }, venue: { en: 'Expo Guadalajara, Mexico', es: 'Expo Guadalajara, México', pt: 'Expo Guadalajara, México' }, summary: { en: 'A leading Spanish-language book fair and cultural gathering.', es: 'Una feria destacada del libro en español y un importante encuentro cultural.', pt: 'Uma importante feira do livro em espanhol e encontro cultural.' }, attendance: true, url: 'https://fil.com.mx/ingles/' },
    { dates: { en: '2027 dates to be announced', es: 'Fechas de 2027 por anunciar', pt: 'Datas de 2027 a anunciar' }, name: { en: 'Paraty International Literary Festival (FLIP)', es: 'Festival Literario Internacional de Paraty (FLIP)', pt: 'Festa Literária Internacional de Paraty (FLIP)' }, venue: { en: 'Paraty, Rio de Janeiro, Brazil', es: 'Paraty, Río de Janeiro, Brasil', pt: 'Paraty, Rio de Janeiro, Brasil' }, summary: { en: 'A literary festival in Paraty’s historic coastal setting, featuring conversations with writers.', es: 'Un festival literario en el entorno histórico y costero de Paraty, con conversaciones con escritores.', pt: 'Um festival literário no cenário histórico e litorâneo de Paraty, com conversas com escritores.' }, url: 'https://flip.org.br/' }
  ];

  function render(language) {
    const locale = language === 'por' ? 'pt' : (language === 'es' ? 'es' : 'en');
    const labels = {
      en: { website: 'Official website', attending: 'Bookset will be present.', previous: 'Previous events', next: 'Next events', region: 'Upcoming events' },
      es: { website: 'Sitio oficial', attending: 'Bookset estará presente.', previous: 'Eventos anteriores', next: 'Más eventos', region: 'Próximos eventos' },
      pt: { website: 'Site oficial', attending: 'A Bookset estará presente.', previous: 'Eventos anteriores', next: 'Mais eventos', region: 'Próximos eventos' }
    }[locale];
    const container = document.getElementById('events-list');
    if (!container) return;
    document.getElementById('events-prev').setAttribute('aria-label', labels.previous);
    document.getElementById('events-next').setAttribute('aria-label', labels.next);
    container.setAttribute('aria-label', labels.region);
    container.replaceChildren();
    events.forEach(function (event) {
      const card = document.createElement('article');
      card.className = 'event-card';
      const title = document.createElement('h3'); title.textContent = event.name[locale];
      const date = document.createElement('p'); date.className = 'event-date'; date.textContent = event.dates[locale];
      const venue = document.createElement('p'); venue.className = 'event-venue'; venue.textContent = event.venue[locale];
      const summary = document.createElement('p'); summary.textContent = event.summary[locale];
      card.append(title, date, venue, summary);
      if (event.attendance) {
        const attendance = document.createElement('p'); attendance.className = 'event-attendance';
        attendance.textContent = labels.attending;
        card.append(attendance);
      }
      const website = document.createElement('a'); website.href = event.url; website.target = '_blank'; website.rel = 'noopener noreferrer'; website.textContent = labels.website;
      card.append(website); container.append(card);
    });
    updateControls();
  }

  const container = document.getElementById('events-list');
  const previous = document.getElementById('events-prev');
  const next = document.getElementById('events-next');
  function updateControls() {
    if (!container) return;
    previous.disabled = container.scrollLeft <= 2;
    next.disabled = container.scrollLeft + container.clientWidth >= container.scrollWidth - 2;
  }
  previous.addEventListener('click', function () { container.scrollBy({ left: -container.clientWidth * 0.9, behavior: 'smooth' }); });
  next.addEventListener('click', function () { container.scrollBy({ left: container.clientWidth * 0.9, behavior: 'smooth' }); });
  container.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);

  const initialLanguage = document.documentElement.lang;
  render(initialLanguage);
  window.addEventListener('site-language-change', function (event) { render(event.detail.language); });
}());
