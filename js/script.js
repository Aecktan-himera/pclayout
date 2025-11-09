const contents = document.querySelectorAll('.program-line__content')
/*contents.forEach((elem) => {
    const title = elem.querySelector('.program-line__title');
    const descr = elem.querySelector('.program-line__descr');
   title.addEventListener('click', () => {
    descr.classList.toggle('active');
   })
})*/

contents.forEach((elem) => {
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
});