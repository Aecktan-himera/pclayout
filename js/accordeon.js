const accordeon = () => {
  const contents = document.querySelectorAll(".program-line__content");
  // Реализация несвязанного открытия/закрытия
  /*contents.forEach((elem) => {
    const title = elem.querySelector('.program-line__title');
    const descr = elem.querySelector('.program-line__descr');
   title.addEventListener('click', () => {
    descr.classList.toggle('active');
   })
})*/
  // Реализация связанного открытия/закрытия
  /*contents.forEach((elem) => {
    const title = elem.querySelector('.program-line__title');
    const descr = elem.querySelector('.program-line__descr');
    
    title.addEventListener('click', () => {
        // Закрываем все элементы аккордеона
        contents.forEach((elem) => {
            elem.querySelector('.program-line__descr').classList.remove('active');
        });
        
        // Открываем только текущий элемент
        descr.classList.add('active');
    });
});*/
// Реализация ментора
  /*const contentsDescr = document.querySelectorAll(".program-line__descr");
  contents.forEach((elem) => {
    const title = elem.querySelector(".program-line__title");
    const descr = elem.querySelector(".program-line__descr");

    descr.style.transition = "height .3s";
    descr.style.overflow = "hidden";

    title.addEventListener("click", () => {
      contentsDescr.forEach((tab) => {
        if (tab === descr) {
          tab.style.height = tab.scrollHeight + "px";
        } else {
          tab.style.height = 0;
        }
      });
    });
  });
*/

{/*Альтернативная реализация*/}
const contentsDescr = document.querySelectorAll(".program-line__descr");

// Инициализация
contentsDescr.forEach(descr => {
  descr.style.transition = "height .3s";
  descr.style.overflow = "hidden";
  
  if (descr.classList.contains("active")) {
    descr.style.height = descr.scrollHeight + "px";
  } else {
    descr.style.height = "0";
  }
});

// Обработчики
contents.forEach((elem) => {
  const title = elem.querySelector(".program-line__title");
  const descr = elem.querySelector(".program-line__descr");

  title.addEventListener("click", () => {
    const isOpening = descr.style.height === "0px";
    
    // Закрываем все элементы
    contentsDescr.forEach((tab) => {
      tab.style.height = "0";
      tab.classList.remove("active");
    });
    
    // Если элемент был закрыт - открываем его
    if (isOpening) {
      descr.style.height = descr.scrollHeight + "px";
      descr.classList.add("active");
    }
  });
});

};

accordeon();