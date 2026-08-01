// ТИПЫ ДАННЫХ

/*
Типы лучше воспринимать как множество. Мы задаем переменной что она может быть множеством
каких либо значений. Например множеством строк, чисел или определенных значений.
*/

/*
Примитивы (7)
string
number
bigint
boolean
undefined
null
sumbol
*/

/*
Обьекты - ссылочные типы данных
обьект, функции, Date, массивы и тд.
*/

/*
Специальные типы TS
any - лучше не использовать вообще. Позволяет пропустить вообще проверку TS на типы
unknown - безопасный any, обязывает делать проверку на то какой тип в переменной, так же
переменной типа unknown можно присвоить любое значение.
never - используется если что то недостижимое, помогает в функциях и пересечениях
never означает что переменной нельзя ничего присвоить
void - используется в функциях если она ничего не возвращает, заглушка
литералы
*/

/*
Примитивы хранятся в стеке вместе со значениями.
Ссылочные, в стеке храняться названия и ссылки на обьект в куче(Heap)
*/

let varNumber: number = 1;
let varString: string = "variable";
let boolVar: boolean = true;
let varNull: null = null;
let varUndefined: undefined;
let varFuntion: Function;
let arrOfNumbers: Array<number> = [];
let arrOfStrings: string[] = [];
let varFunction: Function = () => {
  console.log("hello");
};
let anyType: any;
let unknownVar: unknown;

// Избыточное обьявление типов это когда мы присваиваем значение TS уже знает какой тип.
// Не нужно при этом указывать тип.
let testA = 12;
let testB: number = 12; //избыточно указывать тип

/*
В TS действует структирная проверка типов, тоесть если у нас будет два типа
с одинаковыми полями то обьект пройдет проверку для них двоих.
*/
type User = {
  firstName: string;
  lastName: string;
};

type Person = {
  firstName: string;
  lastName: string;
};

/*
Супер тип и подтип. Супер тип содержит поля, а подтип должен содержать поля
супертипа и может содержать дополнительные. Это мало где используется но надо знать.
*/

type superType = { superField: string };
type subType = { superField: string; newField: string };
let subVar: subType = { superField: "test", newField: "hello" };
let superVar: superType = subVar; //так можно, наоборот нельзя
