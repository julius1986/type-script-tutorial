//MAPPED TYPES - это типы которые создают типы на основе существующих типов, изменяя какието поля

/*
Для примера, если у нас есть тип пользователя с определенными полями и мы хоти сделать
какието поля необязательными, или readonly, или исключить какието поля.
*/

interface IMyUser {
  name: string;
  age: number;
  friends: Array<string>;
}

//делаем все поля readonly
type ReadonlyType<T> = {
  readonly [K in keyof T]?: T[K] | null; //так же сделали опциональными и могут быть null
};
type TMyUserReadonly = ReadonlyType<IMyUser>;

//для того что бы поля стали наоборот обязательными или изменяемыми то используем минус(-)
type EditType<T> = {
  -readonly [K in keyof T]-?: T[K];
};
type TMyUserEdit = EditType<TMyUserReadonly>;

//Для примера можем исключить какие либо поля.
//Для этого лучше использовать утилитарные типы, но для примера сделат через мапс типы.
type WithoutType<T> = {
  [K in keyof T as Exclude<K, "age">]: T[K];
};
const withoutTypeUser: WithoutType<IMyUser> = {
  name: "",
  friends: [],
};
