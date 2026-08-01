//** ОСНОВНЫЕ ТИПЫ **/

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
let unknownVar: unknown; //безопасный аналог any, вынужнает делать проверку типа

// never - тип по сути невозможно или недостижимо. Например если нам нужно проверять
// недостижимое условие, или в типах убрать поле.
// is используется как as но требует проверки, используется для tyepGuard function
// обычно возвращает true или false
// as принудительно приводит к типу

// keyof получает ключи из типа
// typeof получает тип
// keyof typeof получает типы как ключи, обычно используют для констант(перечислений)

/** ОБЬЕКТЫ **/

// Для задания обьектов можно использовать типы или интерфейсы

type TUser = {
  name: string;
  age: number;
  middleName?: string; // необязательное поле
  showInfo(): string;
};

const user: TUser = {
  name: "Jonny",
  age: 22,
  showInfo: function () {
    return `Name: ${this.name} + Age: ${this.age}`;
  },
};

interface IUser {
  name: string;
  age: number;
  middleName?: string; // необязательное поле
  showInfo(): string;
}

const user2: IUser = {
  age: 22,
  name: "Jimmy",
  middleName: "Petrov",
  showInfo: function () {
    return `Name: ${this.name} + Age: ${this.age}`;
  },
};

/** КОРТЕЖИ **/

// Кортеж это массив с заранее известным количеством и типами элементов

type TCorteg = [number, string, boolean];
const arrCor: TCorteg = [12, "zzz", true];

/** ТИПИЗАЦИЯ ФУНКЦИЙ **/

type TFuncParams = { a: number; b: number };
type TReturnVal = { value: number };

function usualFunc({ a, b }: TFuncParams): TReturnVal {
  return { value: a + b };
}

const arrowFunc = ({ a, b }: TFuncParams): TReturnVal => {
  return { value: a + b };
};

type TFuncFull = ({}: TFuncParams) => TReturnVal;

const arrowFuncFull: TFuncFull = ({ a, b }) => {
  return { value: a + b };
};

const usualFuncFull: TFuncFull = function ({ a, b }) {
  return { value: a + b };
};

//перегрузка функции
//сначала обьявляем все возможные варианты, затем реализуем их с проверками

function someFunc(a: number): number;
function someFunc(a: number, b?: number): number;
function someFunc(a: number, b?: number): number {
  if (!b) {
    return a;
  } else {
    return a + b;
  }
}

//** КЛАССЫ **/

/*
доступ к переменным, есть 3 модификатора доступа в TS это
public - доступно везде, по умолчанию
protected - доступно только в классах наследниках аналог в JS - нет но
по договоренности может быть нижнее подчеркивание (_someField)
private - доступно только внутри класса аналог в JS - #
*/
class Car {
  title: string;
  price: number;
  #milage: null | number = null; //реальная приватность
  private _signal: null | string = "beeee"; //приватнось на уровне компиляции
  constructor(title: string, price: number) {
    this.title = title;
    this.price = price;
  }

  public get milage(): number | null {
    return this.#milage;
  }

  public set milage(value: number) {
    this.#milage = value;
  }

  public get signal(): string | null {
    return this._signal;
  }

  public set signal(value: string) {
    this._signal = value;
  }

  getInfo(): string {
    return `Title is: ${this.title} Price is: ${this.price} Milage is ${this.#milage}`;
  }
}

/** ИНТЕРФЕЙСЫ И ТИПЫ **/

// В целом это очень похожие сущности. Для простого можно использовать ТИПЫ,
// а для более сложного можно использовать ИНТЕРФЕЙСЫ.
// ИНТЕРФЕЙСЫ - сущности, обьекты, ответы от API
// ТИПЫ - примитивы, функции, обьединения, пересечения

//Расширение интерфейсов

interface ICar {
  title: string;
}

interface ISportCar extends Car {
  speed: number;
}

//Расширение типов с помощью И (&)

type TCar = { title: string };
type TSportCar = { speed: number } & Car;

//С типами можно использовать ИЛИ (|)
//ИЛИ работает как обьединение, тоесть обьект может содержать
//поля как первого так и второго типа.

//тут переменная типа может одновременно содержать name и age
type TPersonOne = { name: string };
type TPersonTwo = { age: number };
type TPerson = TPersonOne | TPersonTwo;

//в данном примере мы делам так что именно может быть только первый или второй тип
type TA = { a: string; b?: never };
type TB = { b: number; a?: never };
type TC = TA | TB;

// сужение типов narrowing, позволяет делать проверки типов если есть обьединение
// для интерфейсов можно использовать in проверка полей, для удобства можно использовать
// typeGuard function, внутри прописывая условия и использовать is
// для классов можно исопльзовать instanceof
// satisfied проверяет совпадает ли обьект структурно

interface IDriver {
  auto: string;
  salary: number;
}

interface ITeacher {
  school: string;
  salary: number;
}

function isTeacher(person: IDriver | ITeacher): person is ITeacher {
  return "school" in person;
}

function isDriver(person: IDriver | ITeacher): person is IDriver {
  return "auto" in person;
}

function toDoSomething(person: IDriver | ITeacher): void {
  if ("auto" in person) {
    console.log(`It's driver`);
  }
  if ("school" in person) {
    console.log(`It's teacher`);
  }
}

/** ПЕРЕЧИСЛЕНИЯ, ENUM **/

enum EnumRoles {
  ADMIN,
  GUEST,
  USER,
}

interface IRoles {
  role: EnumRoles;
}

const role: IRoles = { role: EnumRoles.ADMIN };

//лучше делать через константы для оптимизации при сборке

const enum EnumColors {
  BLACK,
  GREEN,
  USER,
}

//лучший вариант

export const ROLES = {
  ADMIN: "admin",
  USER: "user",
} as const;

// Создаем тип "admin" | "user" на основе объекта
export type Role = (typeof ROLES)[keyof typeof ROLES];
//Сначала выполняется то что в [] там возвращаются ключи
//потом выполняется () там по ключам берутся значения по ключам

/** УТВЕРЖДЕНИЯ **/

//Позволяет самому задать нужный тип через <> или as

// const inputElement = document.getElementById("someId");
// const value1 = (inputElement as HTMLInputElement).value;
// const value2 = (<HTMLInputElement>inputElement).value;

// ! - восклицательный знак означает что значение не null или undefined

/** GENERIC, СОПОСТАВЛЕНИЯ **/

function genericFunc<T>(args: T): T {
  return args;
}

class Channel<T> {
  name: T;
  constructor(name: T) {
    this.name = name;
  }

  getName(): T {
    return this.name;
  }
}

//Пример использования расширения

type TypeLength = {
  length: number;
};

function getValueLength<T extends TypeLength>(value: T): number {
  return value.length;
}

/** UTILITY TYPES **/

// Данные типы позволяют делать манипуляции с существующими типами и интерфейсами
// Например можно исключать поля, брать определенные, делать не обязательными и тд...

interface ICar {
  id: number;
  name: string;
  price: number;
  yearBuilt: number;
}

// Omit<ICar, "id"> исключает поле id из интерфейса ICar
interface ICarCreate extends Omit<ICar, "id"> {}
// Pick<ICar, "id"> берет только одно поле id из интерфейса ICar
interface ICarId extends Pick<ICar, "id"> {}
// Partial<ICar> делает все поля не обязательные
interface ICarPartial extends Partial<ICar> {}
// Readonly<ICar> делает все поля только для чтения
interface ICarReadonly extends Readonly<ICar> {}
// Record<"field1"|"field2", string|number> создает собственный тип
// где указаные поля могут быть всеми перечисленными типами
type TypeCarRecord = Record<"name" | "price", string | number>;
// Required<ICar> делает все поля обязательными
interface ICarRequired extends Required<ICar> {}
// NonNullable - удаляет все null, undefined
type NotNull = NonNullable<string | number | null | undefined>;

/** MAPPED TYPES**/

//exclude исключить поле price
type WithoutPrice<T> = {
  [K in keyof T as Exclude<K, "price">]: T[K];
};

/** Декораторы **/

// Декоратор это функция которая добавляет сверх функционал

function LogClass(constructor: Function) {
  console.log(constructor.name);
}

function LogMethod<This, Args extends any[], Return>(
  originalMethod: (...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (...args: Args) => Return>,
) {
  // Выводим имя метода в консоль при инициализации класса
  console.log(context.name);
  return originalMethod;
}

@LogClass
class Plane {
  private id: number;
  constructor(id: number) {
    this.id = id;
  }

  @LogMethod
  getId() {
    return this.id;
  }
}

/** РАСШИРЕННЫЕ ТИПЫ **/

type TypeIsNumber<T> = T extends number ? "yes" : "no";

type Type1 = TypeIsNumber<number>;
type Type2 = TypeIsNumber<string>;

type TypeBrand = "bmw" | "mercedes" | "audi";
type TypePrice = 10000 | 20000 | 30000;
type TypeCar = `${TypeBrand} ${TypePrice}`;
const car1: TypeCar = "audi 10000";
const car2: TypeCar = "mercedes 10000";
type someType = `user_id_${number}`;

/** REACT **/
/*
Для стрелочных функций используем встроенные в реакт типы
const SomeComp: FC<PropsTypes> = ({}) => {}

Для обычной функции исопльзуем тип JSX.Element

Для поиска нужных типаов для кликов и тд, надо наводить на компоненты в 
HTML разметке и смотреть подсказки.
*/
