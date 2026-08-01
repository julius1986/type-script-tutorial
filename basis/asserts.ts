// ASSERTS
// ASSERTS может изменять тип, а может не изменять. Основное отличие что
// ASSERTS может выкидывать исключения.
// это аналог функции type guard только с исключением

//функция проверяет на пустое значение
//после вызова в коде TS будет знать что проверяемое значение не пустое
function assertNotNull(value: unknown): asserts value {
  if (value === null || value === undefined) {
    throw new Error("Value is null or undefined");
  }
}

interface IUserAssert {
  name: string;
  age: number;
}

function assertIsUser(data: any): asserts data is User {
  if (typeof data !== "object" || data === null) {
    throw new Error("Object expected");
  }
  if (typeof data.name !== "string") {
    throw new Error("Property 'name' must be a string");
  }
  if (typeof data.age !== "number") {
    throw new Error("Property 'age' must be a number");
  }
}

//можно попробовать использовать с фетч, после получения данных, можно проверить
//их на соответсвие и если не подходять то выкинуть исключение
