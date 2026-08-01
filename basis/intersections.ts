// INTERSECTIONS ПЕРЕСЕЧЕНИЯ (&)

/*
Пересечения обьединяют поля типов, обьект должен содержать все поля из двух типов.
Предпочтительней использовать interface и extends. Под капотом быстрее работает.
*/

type TIntersA = {
  fieldA: string;
};

type TIntersB = {
  fieldB: string;
};

type TIntersAB = TIntersA & TIntersB;

const testAB: TIntersAB = {
  fieldA: "test",
  fieldB: "test",
};

type TIntersD = TIntersA & { fieldD: string };

//пересечение с interface предпочтительней
interface IMainEntity {
  name: string;
  age: number;
}
interface ISecondEntity {
  field1: number;
}
interface IThirdEntity {
  field2: string;
}
interface IFinalEntity extends IMainEntity, ISecondEntity, IThirdEntity {
  megaNewField: string;
}
const entity: IFinalEntity = {
  megaNewField: "",
  name: "",
  age: 0,
  field1: 0,
  field2: "",
};
