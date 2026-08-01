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

//получаем поля
type TPickCar = Pick<ICar, "name" | "price">;
//исключаем поля
type TOmitCar = Omit<ICar, "name" | "price">;

type ColorLiteral = "black" | "green" | "white" | "yellow";
//Extract - извлечь
type ColorExtracted = Extract<ColorLiteral, "black" | "green">;
//Exclude - исключить
type ColorExcluded = Exclude<ColorLiteral, "black" | "green">;

//RetirnType - позволяет получить тип который возвращает функция
function func():number{
    return 3
}
type funcReturnType = ReturnType<typeof func>