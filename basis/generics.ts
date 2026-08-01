// GENERICS - обобщения

/*
Помогает задать изначально(динамически) какие типы будут использоваться в функциях, классах, интерфейсах.
*/

// Рассмотрим пример с apiResponse где укажем какой должен быть ответ, а точнее данные
interface IUserGen {
  username: string;
}
interface IArticleGen {
  title: string;
}
interface IApiResponse<AnyName> {
  status?: "error" | "success";
  meta?: object;
  requestId?: string;
  data: AnyName;
}

const responseFromUserApi: IApiResponse<IUserGen> = {
  data: { username: "jimmy" },
};
const responseFromArticleApi: IApiResponse<IArticleGen> = {
  data: { title: "mega title" },
};

//так же можно и с функциями

function genericFunc<T = string>(arg: T) {} //можно задать дефолтный тип для дженерика
const arrowGenericFunc = <T>(arg: T) => {}; // не использовать с JSX
//что бы использовать такой синтаксис с JSX нужно добавить запятую
const arrowGenericFuncJSX = <T>(arg: T): T => {
  return arg;
};

//мы можем ограничивать типы дженериков с помощью extents.
//данныеполя одлжны быть в T
function createEntityGen<T extends { id: string; createAt: Date }>() {}

//Дженерик в классах

class OrderGen<T> {
  private data: T;
  constructor(arg: T) {
    this.data = arg;
  }
}
