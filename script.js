// ЗАДАНИЕ 1
// let obj = {
//     a: 1,
//     b: 2,
//     c: 3
// }
// console.log(obj.c, obj["c"])

// ЗАДАНИЕ 2
// let obj = {
//     1: "Пн",
//     2: "Вт",
//     3: "Ср",
//     4: "Чт",
//     5: "Пт",
//     6: "Сб",
//     7: "Вс"
// }
// console.log(obj[6])

// ЗАДАНИЕ 3
// a = []
// for (let i=0; i < 20; i++){
//     a[i] = i
// }

// let sum = 0
// for (let i=0; i < a.length; i++){
//     sum+=i
// }
// console.log(sum/a.length)


// ЗАДАНИЕ 4
// a = []
// for (let i=0; i < 20; i++){
//     a[i] = i
// }
// b = []

// for (let i=0; i < 30; i++){
//     b[i] = i
// }

// let c = a.concat(b)
// console.log(c)

// ЗАДАНИЕ 5
// let arr = ['a', 'b', 'c']
// let arr_2 = [1, 2 ,3]
// let arr_3 = arr.concat(arr_2)

// console.log(arr_3)

// ЗАДАНИЕ 6
// let arr = [1, 2, 3]
// console.log(arr.reverse())

// ЗАДАНИЕ 7
// arr1 = [4,5,6]
// arr1.unshift(1, 2, 3)
// console.log(arr1)

// ЗАДАНИЕ 8
// let arr1 = ['js', 'css', 'jq']
// console.log(arr1[0], arr1[arr1.length-1])

// ЗАДАНИЕ 9
// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = arr1.slice(3, 5)
// console.log(arr2) 

// ЗАДАНИЕ 10
// let a = [1,2,3,4,5]
// a.splice(3, 0, 'a', 'b', 'c')
// console.log(a)

// ЗАДАНИЕ 11
// let a = [3, 4, 1, 2, 7]
// a.sort()
// console.log(a)

// ЗАДАНИЕ 12
// let obj = {
//     js:'test',
//     jq:'hello',
//     css:'world'
// }
// console.log(Object.keys(obj))

// ЗАДАНИЕ 13
// let a = []
// for (let i = 0; i < 30; i++){
//     a[i] = Math.floor(Math.random()*20)
// }
// if (a.includes(5)){
//     console.log("Да")
// }
// else{
//     console.log("Нет")
// }
// console.log(a)

// ЗАДАНИЕ 14
// let a = []
// for (let i = 0; i < 20; i++){
//     a[i] = Math.floor(Math.random()*50) - Math.floor(Math.random()*50)
// }
// let b = a.filter((num) => num>0 && num < 10)
// console.log(a)
// console.log(b)

// ЗАДАНИЕ 15
// let arr = [23, 24, 22, 9, 11]
// let arr2 = arr.map((num) => num**2)
// console.log(arr2)

// ЗАДАНИЕ 16
// obj = {
//     name: "Иван",
//     sayHello: f = function(){
//         console.log(this.name)
//     }
// }
// obj.sayHello()

//ЗАДАНИЕ 17
// let obj = {
//     arr: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
//     is_include: function(num){
//         if (this.arr.includes(num)){
//             return "Уже есть"
//         }
//         else{
//             this.arr.push(num)
//             return num
//         }
//     }
// }

// console.log(obj.is_include(5))

// ЗАДАНИЕ 18
// function Student(name, surname){
//     this.name = name
//     this.surname = surname

//     this.say_hello = function(){
//         console.log(`Привет, это ${name} ${surname}`)
//     }
// }

// stud_1 = new Student("Иван", "Иванов")
// stud_1.say_hello()
