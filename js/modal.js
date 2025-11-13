const modal = () => {
const modalBtn = document.querySelector('.modal__button')
const courseBtn = document.querySelector('.course__button')
const modal = document.querySelector('.modal')

// Создаем и добавляем крестик
const closeButton = document.createElement('button')

closeButton.innerHTML = '×'
closeButton.type = 'button'
closeButton.style.cssText = `
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #DF5950;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  `

modal.querySelector('.modal__inner').style.position = 'relative'
modal.querySelector('.modal__inner').append(closeButton)

// Открытие модального окна на кнопку "Оставить заявку"
modalBtn.addEventListener('click', () => {
    modal.style.display = 'flex'
})

//Открытие модального окна на кнопку "Заказать курс"
courseBtn.addEventListener('click', () => {
    modal.style.display = 'flex'
})

// Закрытие модального окна
modal.addEventListener('click', (event) => {
    const modalContent = event.target.closest('.modal__inner')
    if (!modalContent) {
        modal.style.display = ''
    }
})

closeButton.addEventListener('click', () => {
    modal.style.display = ''
})

}

modal();