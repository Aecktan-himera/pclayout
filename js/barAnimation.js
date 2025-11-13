const barAnimation = () => {
  const earnedElement = document.querySelector(
    ".course__progress-label .course__number"
  );
  const progressBar = document.querySelector(
    ".course__progress-element progress"
  );
  const progressContainer = document.querySelector(".course__progress");

  // Устанавливаем начальные значения
  let currentEarned = 0;
  const targetEarned =
    Math.floor(Math.random() * (600000 - 350000 + 1)) + 350000;
  const maxEarned = 1000000;
  let animationStarted = false;

  // Функция для проверки видимости элемента в центре экрана
  const isInCenterViewport = (element) => {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Элемент считается в центре, если его середина находится в средней трети экрана
    const elementMiddle = rect.top + rect.height / 2;
    const centerStart = windowHeight / 3;
    const centerEnd = (windowHeight / 3) * 2;

    return elementMiddle >= centerStart && elementMiddle <= centerEnd;
  };

  // Функция анимации
  const animateValue = () => {
    if (animationStarted) return;
    animationStarted = true;

    const duration = 2000; // 2 секунды анимации
    const stepTime = 10; // обновление каждые 10ms
    const steps = duration / stepTime;
    const increment = targetEarned / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      currentEarned = Math.min(
        Math.floor(increment * currentStep),
        targetEarned
      );

      // Обновляем число
      earnedElement.textContent = currentEarned.toLocaleString("ru-RU") + "₽";

      // Обновляем прогресс-бар
      progressBar.value = currentEarned;

      if (currentEarned >= targetEarned) {
        clearInterval(timer);
      }
    }, stepTime);
  };

  // Проверяем при загрузке страницы
  const checkVisibility = () => {
    if (!animationStarted && isInCenterViewport(progressContainer)) {
      animateValue();
    }
  };

  // Устанавливаем начальное значение
  earnedElement.textContent = "0₽";
  progressBar.value = 0;

  // Слушаем события скролла
  window.addEventListener("scroll", checkVisibility);

  // Проверяем сразу после загрузки (на случай если элемент уже в центре)
  setTimeout(checkVisibility, 100);
  };

  // Запускаем анимацию когда DOM загружен
  document.addEventListener("DOMContentLoaded", barAnimation);

