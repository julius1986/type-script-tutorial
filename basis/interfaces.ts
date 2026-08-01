// ИНТЕРФЕЙСЫ

/*
Интерфейсы обычно используются для описания сложных обьектов, хотя можно использовать и типы
*/

interface IAddress {
  city?: string; // необязательное поле
  readonly street: string; // неизменяемое поле
  coords: number[];
}

const address: IAddress = { coords: [11, 11], street: "fsdf" };

//функции можно типизировать с помощью типов, так и с помощью интерфейсов
//однако с типами он более красивый и понятный

interface ITestFunc {
  (a: number, b: number): void;
}

const testFunc: ITestFunc = (a, b) => {
  console.log(a + b);
};

//пересечение через интерфейсы более предпочтительны
interface IEpicPerson {
  name: string;
}
interface IBetterEpicPerson extends IEpicPerson {
  age: number;
}

const newEpicPerson: IBetterEpicPerson = {
  age: 0,
  name: "",
};
