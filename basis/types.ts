// ТИПЫ

/*
типы обычно используют для составныйх типов, литералов, функций, кортежей
*/

type TAddress = {
  city?: string; // необязательное поле
  readonly street: string; // неизменяемое поле
  coords: number[];
};

const addressType: TAddress = { coords: [11, 11], street: "fsdf" };

//функции можно типизировать с помощью типов, так и с помощью интерфейсов
//однако с типами он более красивый и понятный

type TTestFunc = (a: number, b: number) => void;

const testFuncType: TTestFunc = (a, b) => {
  console.log(a + b);
};

// ТИПЫ по условиям, conditional types

/*
Возвращает тип в зависимости от условий
Можно использовать для проверки к чему относятся типы
*/

type isArray<T> = T extends any[] ? true : false;

const checkIsArray: isArray<string> = false;
const checkIsArray2: isArray<string[]> = true;

//Кортеж(Tuple) это массив фиксированной длины с заранее известными типами или значениями
//Используется в react для useState который возвращает значение и функцию для изменения значения.
type arrTuple = [number, string, "fix", 5];
const arrTypleVar: arrTuple = [33, "zz", "fix", 5];

//Условные типы с infer.
//infer - повзоляет достать типы аргументов функции

function inferFunc(arg1: string, arg2: number): string {
  return "";
}
//тут мы хотим получить типы для аргументов функции
//пример для одного арумента
type MyParameters<T> = T extends (args: infer U) => any ? U : never;
//Пример с 2я аргументами
type MyParameters2<T> = T extends (args: infer U, args2: infer S) => any
  ? [U, S]
  : never;
//Пример с можеством аргуменов
type MyParameters3<T> = T extends (...args: infer U) => any ? U : never;

//проверит все элементы и вернет все типы которые были у элементов
type GetArrayItem<T extends any[]> = T extends (infer ItemType)[]
  ? ItemType
  : never;
