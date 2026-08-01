// CAST TYPES - ПРЕОБРАЗОВАНИЕ ТИПОВ

/*
Обычно это когда мы что то получаем в рантайме, например ответ на фетч и мы не можем
заранее точно знать что будет внутри ответа.
*/

//as - говорит компиляторы, не проверяй я точно знаю что там. Очень редко или
//очень осторожно использовать на продакшене.
interface IPersonCast {
  age: number;
  userName: string;
  password: string;
}
//есть проблема в том что копилятор не проверяет а верит на слово.
//а мы можем положить в обьект не все поля
const obj = {
  age: 12,
} as IPersonCast;

//satisfies - не преобразует обьект а проверяет структурно на соответсвие
const obj2 = {
  age: 0,
  userName: "",
  password: "",
} satisfies IPersonCast;

//Можно попробовать использовать одновременно satisfies и as, однако в этом вообще нет смысла
//т.к. мы не знаем что нам вернет фетч и поэтому нужно использовать только as
const obj3 = {
  age: 0,
  userName: "",
  password: "",
} satisfies IPersonCast as IPersonCast;

//хак плохого неправильного преобразования
const badCast = "324234" as unknown as number;

// пример функции для получения массива ключей для типов
// тут мы передаем обьект с полями, получаем ключи обьекта
// а затем преобразуем массив ключей в массив ключей для типов
// Array<age | userName | password>
function getKeysCast<T extends object>(data: T): Array<keyof T> {
  return Object.keys(data) as Array<keyof T>;
}
const k = getKeysCast(obj3);
