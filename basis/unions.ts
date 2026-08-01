// ОБЬЕДИНЕНИЯ UNIONS

/*
Обьединения для примитивов работают как ИЛИ, тоесть или строка или число и тд...
Но для интерфейсов или типов они дают 3 варианта или как первый тип или как второй
или как оба сразу.
*/

type TUnionA = {
  fieldA: string;
};

type TUnionB = {
  fieldB: string;
};

type TUnionAB = TUnionA | TUnionB;

const testObjA: TUnionAB = {
  fieldA: "dsfsdf",
};
const testObjB: TUnionAB = {
  fieldA: "dsfsdf",
};
const testObjAB: TUnionAB = {
  fieldA: "dsfsdf",
  fieldB: "dsfsdf",
};

//Если же мы хотим сделать именно как ИЛИ без обьединения то мы можем
//использовать never и должны это описать в типах

type TC = {
  fieldC: string;
  fieldD?: never; // тут мы как раз указываем что поле необязательное, и не может быть присвоенно
};

type TD = {
  fieldC?: undefined; // тут мы как раз указываем что поле необязательное, и не может быть присвоенно
  fieldD: string;
};

type TCD = TC | TD;

const testObjC: TCD = {
  fieldC: "dsfsdf",
};
const testObjD: TCD = {
  fieldD: "dsfsdf",
};
