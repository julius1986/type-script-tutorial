// ENUMS - ПЕРЕЧИСЛЕНИЯ

//проблема перечислений в том что они компилируются в большое количество JS
enum ENUM_COLORS {
  RED = "red",
  GREEN = "green",
  BLUE = "blue",
}

let someColor: ENUM_COLORS = ENUM_COLORS.BLUE;

//Для исправления громоздкости JS можно просто добавить const
//но тогда будут проблемы с сборщиками и лучше его не использовать
const enum ENUM_COLORS_CONST {
  RED = "red",
  GREEN = "green",
  BLUE = "blue",
}

let someColorConst: ENUM_COLORS_CONST = ENUM_COLORS_CONST.BLUE;

//Лучший вариант использовать обьект и тип литерал из его полей
//при этом надо экспортировать и тип и обьект
const COLORS_CONST = {
  BLUE: "blue",
  GREEN: "green",
} as const;

type ColorType = (typeof COLORS_CONST)[keyof typeof COLORS_CONST];

//можно сделать отдельную функцию для типов
type ValueOf<T> = T[keyof T];
type newColors = ValueOf<typeof COLORS_CONST>;
