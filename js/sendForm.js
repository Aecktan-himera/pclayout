const sendForm = () => {
  const form = document.querySelector(".modal");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Проверяем, была ли отправка вызвана крестиком
    const submitter = event.submitter;
    if (submitter && submitter.type === 'button') {
      return; // Прерываем выполнение если это крестик
    }

    // Создаем FormData из формы
    const formData = new FormData(form);
    const sendObj = Object.fromEntries(formData.entries());

    /*const text = form.querySelector('input[type=text]')
    const tel = form.querySelector('input[type=tel]')
    const email = form.querySelector('input[type=email]')

    const sendObj = {
        name: text.value,
        phone: tel.value,
        email: email.value
    }*/

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(sendObj),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка сети: " + response.status);
        }
        return response.json();
      })
      .then((json) => {
        console.log(json);
        alert("Данные успешно отправлены!");
      })
      .catch((error) => {
        console.error(error);
        alert("Произошла ошибка при отправке: " + error.message);
      })
      .finally(() => {
        form.reset(); // Очищаем форму
        console.log("Форма очищена");
      });
  });
};

sendForm();
