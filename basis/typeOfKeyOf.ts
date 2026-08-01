//примеры использования typeof, keyof для ТИПОВ.
//typeof - в ts извлекает типы из обьектов функций и тд, keyof - достает ключи из типов

const objTypeOf = {
  name: "dfsf",
  age: 22,
};
type TypeOfPerson = typeof objTypeOf;

//в этиз случаях будет константа
const typeOfColor = "red";
type RedColor = typeof typeOfColor;
let typeOfColorGreen = "green" as const;
type GreenColor = typeof typeOfColorGreen;

//в этом случае будет string
let typeOfColorYellow = "yellow";
type YellowColor = typeof typeOfColorYellow;

//так же мы можем получить типы функции
function typeOfFunc(user: TypeOfPerson): number {
  return user.age;
}
type TTypeOfFunc = typeof typeOfFunc;

//утилита ReturnType для получения типа который возвращает функция
type GetDataReturnValue = ReturnType<typeof typeOfFunc>;

//keyof и typeof можно использовать одновременно
//это работает так что мы сначало получаем тип
// а потом из этого типа получаем ключи и получается литерал
type keysLiteral = keyof typeof objTypeOf;

//сложный пример функции которая по ключу получает значение
function getValueByKey<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}
getValueByKey(obj2, "age");
