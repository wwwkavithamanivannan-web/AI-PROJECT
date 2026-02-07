const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
};

export const AiChat = model.startChat({
    messages: [
        { role: "user", content: "Hello" },
        { role: "model", content: "Great to meet you. What would you like to know?" },
    ]
});

export const QuizSession = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                { text: "Create a set of 10 quiz questions based on the following chapter Introduction to India's Healthcare Landscape.It present only 10 questions, each question have a question,array of options and correctAnswer." },
            ],
        },
        {
            role: "model",
            parts: [
                { text: "```json\n[\n    {\n        \"question\": \"Which of the following is a significant challenge faced by India's healthcare system?\",\n        \"options\": [\n            \"Overabundance of doctors in rural areas\",\n            \"Universal access to quality healthcare\",\n            \"High out-of-pocket expenditure on healthcare\",\n             \"Fully digitized patient records\"\n        ],\n        \"correctAnswer\": \"High out-of-pocket expenditure on healthcare\"\n    },\n   {\n        \"question\": \"The National Health Policy of India aims to achieve which primary goal?\",\n        \"options\": [\n            \"Promoting private healthcare dominance\",\n            \"Achieving universal health coverage\",\n            \"Increasing healthcare costs\",\n            \"Limiting access to public hospitals\"\n        ],\n        \"correctAnswer\": \"Achieving universal health coverage\"\n    },\n    {\n        \"question\": \"What is the approximate doctor-to-population ratio in India?\",\n        \"options\": [\n            \"1 doctor per 100 people\",\n            \"1 doctor per 1000 people\",\n            \"1 doctor per 10,000 people\",\n            \"1 doctor per 5000 people\"\n         ],\n        \"correctAnswer\": \"1 doctor per 1000 people\"\n    },\n    {\n        \"question\": \"Which level of healthcare in India focuses on primary care and prevention?\",\n        \"options\": [\n            \"Tertiary care\",\n            \"Secondary care\",\n            \"Primary care\",\n            \"Quaternary care\"\n\n        ],\n        \"correctAnswer\": \"Primary care\"\n    },\n     {\n        \"question\": \"What is a major factor contributing to the disparity in healthcare access in India?\",\n        \"options\": [\n            \"Equal distribution of resources\",\n            \"Uniform geographical distribution of healthcare providers\",\n            \"Socioeconomic inequalities\",\n            \"High literacy rates among all population groups\"\n        ],\n        \"correctAnswer\": \"Socioeconomic inequalities\"\n    },\n     {\n        \"question\": \"Which of the following is a common communicable disease in India?\",\n        \"options\": [\n            \"Cardiovascular disease\",\n             \"Diabetes\",\n             \"Cancer\",\n            \"Tuberculosis\"\n\n        ],\n        \"correctAnswer\": \"Tuberculosis\"\n    },\n    {\n      \"question\": \"What does 'AYUSH' in the context of Indian healthcare refer to?\",\n      \"options\": [\n        \"Allopathy, Yoga, Unani, Siddha, and Homeopathy\",\n        \"Ayurveda, Yoga, Unani, Siddha, and Homeopathy\",\n        \"Advanced Young Universal Services in Healthcare\",\n        \"American, Yoga, Unani, Siddha, and Homeopathy\"\n      ],\n      \"correctAnswer\": \"Ayurveda, Yoga, Unani, Siddha, and Homeopathy\"\n    },\n    {\n        \"question\": \"What type of healthcare system is predominant in India?\",\n        \"options\": [\n            \"Completely public-funded\",\n            \"Completely private-funded\",\n            \"A mix of public and private healthcare providers\",\n            \"Only traditional medicine-based\"\n        ],\n        \"correctAnswer\": \"A mix of public and private healthcare providers\"\n    },\n     {\n        \"question\": \"Which of the following initiatives aims to improve maternal and child health in India?\",\n        \"options\": [\n            \"Swachh Bharat Abhiyan\",\n            \"National Health Mission\",\n             \"Digital India Programme\",\n             \"Make in India Campaign\"\n         ],\n        \"correctAnswer\": \"National Health Mission\"\n    },\n    {\n         \"question\": \"What is a significant challenge related to health infrastructure in India?\",\n          \"options\": [\n            \"Over-capacity of hospitals in rural areas\",\n            \"Adequate supply of medical equipment\",\n             \"Shortage of beds and medical personnel\",\n              \"Efficient waste management systems\"\n          ],\n         \"correctAnswer\": \"Shortage of beds and medical personnel\"\n    }\n]\n```\n" },
            ],
        },
    ],
});


export const GenerateCourseLayout_AI = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                { text: "Generate A Course Tutorial on Following Detail with field as Course Name, Description, Along with Chapter Name, About, Duration : Category:'Programming',Topic:'Python',Level:'Basic',Duration:'1 hours',NoOfChapter:5, in Json Format\n" },
            ],
        },
        {
            role: "model",
            parts: [
                { text: "```json\n{\n  \"course\": {\n    \"name\": \"Python Programming Fundamentals\",\n    \"description\": \"This course provides a comprehensive introduction to Python programming. You will learn the fundamental concepts of Python syntax, data types, operators, control flow, functions, and modules. By the end of this course, you will be able to write basic Python programs to solve simple problems.\",\n    \"chapters\": [\n      {\n        \"name\": \"Introduction to Python\",\n        \"about\": \"This chapter covers the basics of Python, including its history, installation, and basic syntax.\",\n        \"duration\": \"15 minutes\"\n      },\n      {\n        \"name\": \"Data Types and Variables\",\n        \"about\": \"This chapter explores the different data types in Python, such as integers, floats, strings, and booleans, as well as how to declare and use variables.\",\n        \"duration\": \"20 minutes\"\n      },\n      {\n        \"name\": \"Operators and Expressions\",\n        \"about\": \"This chapter covers arithmetic, comparison, logical, and bitwise operators, along with how to form expressions using these operators.\",\n        \"duration\": \"20 minutes\"\n      },\n      {\n        \"name\": \"Control Flow\",\n        \"about\": \"This chapter delves into control flow statements like conditional statements (if-else) and loops (for and while) to control the execution of your code.\",\n        \"duration\": \"20 minutes\"\n      },\n      {\n        \"name\": \"Functions and Modules\",\n        \"about\": \"This chapter explains how to define and call functions to organize your code and use pre-written code from Python modules.\",\n        \"duration\": \"15 minutes\"\n      }\n    ],\n    \"category\": \"Programming\",\n    \"topic\": \"Python\",\n    \"level\": \"Basic\",\n    \"duration\": \"1 hour\",\n    \"noOfChapters\": 5\n  }\n}\n```" },
            ],
        },
    ],
});

export const GenerateChapterContent_AI = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                { text: "Explain the concept in Detail on Topic:Java,Chapter:Object-Oriented Programming (OOP) Fundamentals, in JSON format with list of array with field as title,explanation on give chapter in detail,Code Example(Code field in <precode> format) if appllicable\n" },
            ],
        },
        {
            role: "model",
            parts: [
                { text: "```json\n[\n  {\n    \"title\": \"Introduction to Object-Oriented Programming (OOP)\",\n    \"explanation\": \"Object-Oriented Programming (OOP) is a programming paradigm that uses objects and classes to structure and organize code. It emphasizes the use of objects, which are data structures that contain both data (attributes) and behavior (methods). OOP principles promote code reusability, maintainability, and modularity.\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Classes and Objects\",\n    \"explanation\": \"A class is a blueprint or template that defines the structure and behavior of an object. An object is an instance of a class, representing a real-world entity. For example, a `Car` class could define the attributes (color, make, model) and methods (start, stop, accelerate) common to all cars. Creating an object from the `Car` class would result in a specific car instance with its own unique data values.\",\n    \"code\": \"<precode>\\nclass Car {\\n  String color;\\n  String make;\\n  String model;\\n  \\n  void start() {\\n    System.out.println(\\\"Car started!\\\");\\n  }\\n  \\n  void stop() {\\n    System.out.println(\\\"Car stopped!\\\");\\n  }\\n}\\n\\n// Creating a car object\\nCar myCar = new Car();\\nmyCar.color = \\\"Red\\\";\\nmyCar.make = \\\"Toyota\\\";\\nmyCar.model = \\\"Camry\\\";\\nmyCar.start();\\n</precode>\"\n  },\n  {\n    \"title\": \"Encapsulation\",\n    \"explanation\": \"Encapsulation is the principle of bundling data and methods that operate on that data within a single unit (class). It restricts access to data from outside the class, protecting data integrity and enforcing controlled access through methods. This promotes modularity and data security.\",\n    \"code\": \"<precode>\\nclass BankAccount {\\n  private double balance;\\n  \\n  public void deposit(double amount) {\\n    balance += amount;\\n  }\\n  \\n  public double getBalance() {\\n    return balance;\\n  }\\n}\\n\\nBankAccount myAccount = new BankAccount();\\nmyAccount.deposit(1000); // Accessing data through method\\nSystem.out.println(\\\"Balance: \\\" + myAccount.getBalance());\\n</precode>\"\n  },\n  {\n    \"title\": \"Abstraction\",\n    \"explanation\": \"Abstraction hides the complex implementation details of an object and exposes only the necessary information to the user. This allows for simplified interaction and reduces complexity. Abstract classes and interfaces play a key role in abstraction.\",\n    \"code\": \"<precode>\\nabstract class Shape {\\n  abstract double calculateArea();\\n}\\n\\nclass Circle extends Shape {\\n  double radius;\\n  \\n  Circle(double radius) {\\n    this.radius = radius;\\n  }\\n  \\n  @Override\\n  double calculateArea() {\\n    return Math.PI * radius * radius;\\n  }\\n}\\n\\nShape myCircle = new Circle(5.0);\\nSystem.out.println(\\\"Area: \\\" + myCircle.calculateArea());\\n</precode>\"\n  },\n  {\n    \"title\": \"Inheritance\",\n    \"explanation\": \"Inheritance allows a class (child class or subclass) to inherit properties and methods from another class (parent class or superclass). This promotes code reusability and facilitates hierarchical relationships between classes. The child class can extend or override inherited behavior.\",\n    \"code\": \"<precode>\\nclass Animal {\\n  String name;\\n  \\n  void eat() {\\n    System.out.println(\\\"Animal eating!\\\");\\n  }\\n}\\n\\nclass Dog extends Animal {\\n  void bark() {\\n    System.out.println(\\\"Dog barking!\\\");\\n  }\\n}\\n\\nDog myDog = new Dog();\\nmyDog.name = \\\"Buddy\\\";\\nmyDog.eat(); // Inherited from Animal\\nmyDog.bark();\\n</precode>\"\n  },\n  {\n    \"title\": \"Polymorphism\",\n    \"explanation\": \"Polymorphism means \\\"many forms\\\" and allows objects of different classes to be treated as objects of a common superclass. This enables writing code that can work with objects of various types, promoting flexibility and extensibility. Polymorphism is achieved through method overriding and method overloading.\",\n    \"code\": \"<precode>\\nclass Animal {\\n  void makeSound() {\\n    System.out.println(\\\"Animal making a sound!\\\");\\n  }\\n}\\n\\nclass Cat extends Animal {\\n  @Override\\n  void makeSound() {\\n    System.out.println(\\\"Meow!\\\");\\n  }\\n}\\n\\nclass Dog extends Animal {\\n  @Override\\n  void makeSound() {\\n    System.out.println(\\\"Woof!\\\");\\n  }\\n}\\n\\nAnimal[] animals = {new Cat(), new Dog()};\\nfor (Animal animal : animals) {\\n  animal.makeSound(); // Polymorphism in action\\n}\\n</precode>\"\n  }\n]\n```" },
            ],
        },
    ],
});

// const result = await chatSession.sendMessage("INSERT_INPUT_HERE");
// console.log(result.response.text());