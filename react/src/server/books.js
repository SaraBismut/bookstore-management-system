const categories=require('./categories').Categories;

//module.exports.books = [    
//    { code: 1, name: "My First Book", authorName: "David Levi", publishYear: 2012, numOfCopies: 0, numPages: 100, price: 80, discountPercentages: 10, categories: [categories.Fiction, categories.Drama], rating: 0, numberOfRading: 0 },
//    { code: 2, name: "Book1", authorName: "Avraham Mizrachi", publishYear: 2019, numOfCopies: 8, numPages: 103, price: 80, discountPercentages: 10, categories: [categories.Fiction, categories.Drama], rating: 0, numberOfRading: 0 },
//    { code: 3, name: "Book3", authorName: "David Levi", publishYear: 2022, numOfCopies: 20, numPages: 260, price: 95, discountPercentages: 15, categories: [categories.Plot, categories.Drama], rating: 0, numberOfRading: 0 },
//    { code: 4, name: "Book4", authorName: "Israel Meir", publishYear: 2023, numOfCopies: 12, numPages: 220, price: 145, discountPercentages: 20, categories: [categories.Biology, categories.Geography], rating: 0, numberOfRading: 0 },
//    { code: 5, name: "Book5", authorName: "Israel Meir", publishYear: 2023, numOfCopies: 12, numPages: 220, price: 145, discountPercentages: 20, categories: [categories.Biology, categories.Geography], rating: 0, numberOfRading: 0 }
//];

module.exports.books = [ 
  {
    code: 1,
    name: "In Pursuit of the Lost Secret",
    authorName: "Elisha Steinfeld",
    publishYear: 2022,
    numOfCopies: 150,
    numPages: 280,
    price: 89.00,
    discountPercentages: 10,
    categories: [categories.ReligiousFiction, categories.Teen],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 2,
    name: "Gates of Prayer and Morality",
    authorName: "Rabbi Mordechai Levin",
    publishYear: 2019,
    numOfCopies: 500,
    numPages: 450,
    price: 65.00,
    discountPercentages: 5,
    categories: [categories.HolyTexts, categories.Education],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 3,
    name: "History of Jerusalem's Leaders",
    authorName: "David Cohen",
    publishYear: 2021,
    numOfCopies: 80,
    numPages: 340,
    price: 79.50,
    discountPercentages: 12,
    categories: [categories.History, categories.Biography],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 4,
    name: "Teddy Bear and His Friends in the Enchanted Forest",
    authorName: "Avital Cohen",
    publishYear: 2023,
    numOfCopies: 300,
    numPages: 48,
    price: 45.00,
    discountPercentages: 0,
    categories: [categories.Children],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 5,
    name: "The Secret Code in the Synagogue",
    authorName: "Menachem Glick",
    publishYear: 2020,
    numOfCopies: 220,
    numPages: 180,
    price: 60.00,
    discountPercentages: 15,
    categories: [categories.ReligiousFiction, categories.Drama],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 6,
    name: "Daily Study: Laws of Shabbat",
    authorName: "Rabbi Yitzhak Fishman",
    publishYear: 2023,
    numOfCopies: 400,
    numPages: 120,
    price: 55.00,
    discountPercentages: 10,
    categories: [categories.Halacha, categories.HolyTexts],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 7,
    name: "The Code of the Lost Scroll",
    authorName: "Haya Rotem",
    publishYear: 2022,
    numOfCopies: 180,
    numPages: 250,
    price: 75.00,
    discountPercentages: 8,
    categories: [categories.ReligiousFiction, categories.History, categories.Teen],
    rating: 0,
    numberOfRading: 0
  },
  {
    code: 8,
    name: "The Lost Crown",
    authorName: "Avraham Perl",
    publishYear: 2023,
    numOfCopies: 130,
    numPages: 310,
    price: 85.00,
    discountPercentages: 10,
    categories: [categories.ReligiousFiction, categories.History],
    rating: 0,
    numberOfRading: 0
  }
];