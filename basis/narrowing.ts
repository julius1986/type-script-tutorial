//Narrowing сужение типов
//Работает с обьединениями, позволяет разделять типы

function narrowFunc(arg: number | string | null) {
  if (typeof arg === "number") {
    return arg;
  } else if (typeof arg === "string") {
    return arg;
  } else {
    return arg;
  }
}

//Если же у нас в функцию приходят сложные типы, для обьектов
//в таком случае мы можем проверить на наличие уникальных полей

interface INarrowUser {
  userName: string;
  firstName: string;
  lastName: string;
}
interface INarrowPerson {
  firstName: string;
  lastName: string;
}
function narrowFunc2(arg: INarrowPerson | INarrowUser) {
  if ("userName" in arg) {
    console.log(`It's User ${arg.userName}`);
  } else {
    console.log(`It's Person ${arg.firstName}`);
  }
}

//instanceof - работает только с классами
//пример сужения narrowing

class BMW {
  bmwDriver() {}
}
class Audi {
  audiDriver() {}
}
function narrowFunc3(arg: BMW | Audi) {
  if (arg instanceof BMW) {
    console.log(`This is ${arg.bmwDriver()}`);
  } else if (arg instanceof Audi) {
    console.log(arg.audiDriver());
  }
}

//так же можно сужать типы по конкретному полю которое может задавать что это

interface IBaseCarNarrow {
  maxSpeed: number;
  weight: number;
}

interface IBmw extends IBaseCarNarrow {
  type: "bmw";
  bmwField: string;
}

interface IAudi extends IBaseCarNarrow {
  type: "audi";
  audiField: string;
}

type TNarrowCar = IAudi | IBmw;

function narrowFunc4(arg: TNarrowCar) {
  switch (arg.type) {
    case "audi":
      console.log(`This is Audi ${arg.audiField}`);
      break;
    case "bmw":
      console.log(`This is BMW ${arg.bmwField}`);
      break;
    default:
      //два способа предотвратить если обработку добавленных возможных типов
      const isNever: never = arg;
      arg satisfies never;
      console.log(`Here is never!!! ${arg}`);
  }
}

// Type Guards - пользовательские функции которые помогают сузить типы
// а именно проверить что это за тип.
// используем ключевое слово is, функция возвращает true, false

interface ICarNar {
  maxSpeed: number;
  width: number;
}
interface IPersonNar {
  age: number;
  name: string;
}

//функия type guard может принимать все что угодоно, зависит от того что мы хотим сделать
function isCarGuard(value: ICarNar | IPersonNar): value is ICarNar {
  return "maxSpeed" in value && "width" in value;
}
function isPersonGuard(value: ICarNar | IPersonNar): value is IPersonNar {
  return "age" in value;
}
//теперь мы можем это применить в функции. По сути мы просто вынесли проверку в функцию.
function narrowFunc5(data: ICarNar | IPersonNar) {
  if (isCarGuard(data)) {
    data.maxSpeed;
  } else if (isPersonGuard(data)) {
    data.age;
  }
}
