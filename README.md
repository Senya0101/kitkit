# Паличева  Есени
# React UI Kit:


## Установка и запуск
```bash
npm create vite@latest my-react-uikit -- --template react
cd my-react-uikit

npm install

npm install -D jest @testing-library/react @testing-library/jest-dom babel-jest @babel/preset-env @babel/preset-react
## для установление иконок
npm install lucide-react

npm run dev
npm install

npm test

# React UI Kit — Users App

Учебный проект: собственный UI Kit (`Button`, `Card`, `Modal`) и приложение для просмотра и управления базой пользователей из API `dummyjson.com/users`.

## Технологии

- React 18
- Vite
- lucide-react (иконки)
- Jest + React Testing Library (тесты)

## Структура проекта

```text
src/
├── components/
│   ├── __tests__/
│   │   ├── Button.test.jsx
│   │   └── TodoForm.test.jsx
│   ├── Button.jsx       # UI Kit: кнопка с вариантами
│   ├── Card.jsx         # UI Kit: карточка с header/children/footer
│   ├── Modal.jsx        # UI Kit: модальное окно с Escape и оверлеем
│   ├── UserCard.jsx     # Карточка пользователя на базе Card/Button
│   ├── UserTable.jsx    # Таблица пользователей
│   ├── UserModal.jsx    # Модалка деталей и редактирования
│   ├── TodoForm.jsx     # Учебный пример формы
│   └── TodoList.jsx     # Учебный пример списка
├── App.jsx              # Главный компонент, фильтры, пагинация, API
├── App.css              # Стили приложения
└── main.jsx             # Точка входа React


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

