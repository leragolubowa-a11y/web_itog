// Данные меню ресторана
const menuItems = [
    {
        id: 1,
        name: "Маргарита",
        category: "pizza",
        description: "Классическая итальянская пицца с томатным соусом, моцареллой и базиликом",
        price: 550,
        time: 15,
        image: "images/pizza-margherita.jpg"
    },
    {
        id: 2,
        name: "Пепперони",
        category: "pizza",
        description: "Острая пицца с колбасками пепперони и сыром моцарелла",
        price: 650,
        time: 18,
        image: "images/pizza-pepperoni.jpg"
    },
    {
        id: 3,
        name: "Карбонара",
        category: "pasta",
        description: "Паста с беконом, сливочным соусом, яичным желтком и пармезаном",
        price: 480,
        time: 15,
        image: "images./pasta-carbonara.jpg"
    },
    {
        id: 4,
        name: "Болоньезе",
        category: "pasta",
        description: "Спагетти с мясным соусом из говядины, томатов и ароматных трав",
        price: 520,
        time: 15,
        image: "images./pasta-baloneze.jpg"
    },
    {
        id: 5,
        name: "Цезарь",
        category: "salad",
        description: "Салат с курицей, листьями салата, гренками, пармезаном и соусом цезарь",
        price: 420,
        time: 10,
        image: "images/caesar-salad.jpg"
    },
    {
        id: 6,
        name: "Греческий",
        category: "salad",
        description: "Классический салат с помидорами, огурцами, оливками, сыром фета и оливковым маслом",
        price: 380,
        time: 10,
        image: "images/grecheskiy.jpg"
    },
    {
        id: 7,
        name: "Тирамису",
        category: "dessert",
        description: "Итальянский десерт из печенья савоярди, маскарпоне и кофе",
        price: 350,
        time: 7,
        image: "images/tiramisu.jpg"
    },
    {
        id: 8,
        name: "Панна котта",
        category: "dessert",
        description: "Нежный итальянский десерт из сливок, ванили и ягодного соуса",
        price: 320,
        time: 7,
        image: "images/panna kotta.jpg"
    },
    {
        id: 9,
        name: "Капуччино",
        category: "drink",
        description: "Ароматный кофе с молочной пенкой и корицей",
        price: 180,
        time: 5,
        image: "images/kapuchino.jpg"
    },
    {
        id: 10,
        name: "Лимонада",
        category: "drink",
        description: "Освежающий лимонад с мятой и лаймом",
        price: 220,
        time: 10,
        image: "images/limonad.jpg"
    },
    {
        id: 11,
        name: "Четыре сыра",
        category: "pizza",
        description: "Пицца с сырами моцарелла, горгонзола, пармезан и фонтина",
        price: 680,
        time: 20,
        image: "images/four cheese.jpg"
    },
    {
        id: 12,
        name: "Лазанья",
        category: "pasta",
        description: "Слоеная паста с мясным соусом, бешамель и сыром",
        price: 590,
        time: 25,
        image: "images/lazanya.jpg"
    }
];

// Категории меню
const categories = [
    { id: "all", name: "Все блюда" },
    { id: "pizza", name: "Пицца" },
    { id: "pasta", name: "Паста" },
    { id: "salad", name: "Салаты" },
    { id: "dessert", name: "Десерты" },
    { id: "drink", name: "Напитки" }
];