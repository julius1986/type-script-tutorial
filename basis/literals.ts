// ЛИТЕРАЛЫ

/*
Литералы обычно используются через строки и обьединение
Можно использовать как константы вместо перечислений
*/

type COLORS = "red" | "green" | "blue";
type SIZE = 12 | 14 | 33;

//мы можем испоьзовать литералы и в обьектах

type LiteralTestObj = {
  color: "green" | "white" | 22;
  size: 12 | 23 | 232;
};

// если мы хотим сделать обьект неизменный что бы в дальнейшем использовать его как константу
// мы используем as const

const CONST_LITERAL = {
  ADMIN: 0,
  USER: 1,
  MODERATOR: 2,
} as const;

//шаблонные типы

type EventName = "click" | "change";
type EventHandler = `on${EventName}`;

type TUserId = `user_id_${string}`;
