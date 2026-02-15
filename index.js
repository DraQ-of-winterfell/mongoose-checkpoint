// Import mongoose and dotenv to handle environment variables
import dotenv from "dotenv";
import mongoose from "mongoose";

// Configure dotenv to read the .env file
dotenv.config();

// Connect to mongodb using the connection string from .env file
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to database successfully"))
  .catch((err) => console.error("Database unable to connect: ", err));

// ------------------
// 1️⃣ Define Schema
// ------------------

// Schema is like a "blueprint" for data
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Must always have a name
  },
  age: Number,
  favoriteFoods: [String],
});

// Create the Model (like a collection constructor)
const Person = mongoose.model("Person", personSchema);

// ------------------
// 2️⃣ Create and Save a Record
// ------------------

// Create a new person document using the model
const person = new Person({
  name: "David Scott",
  age: 24,
  favoriteFoods: ["Chicken Pie", "Fries", "Sausage rolls"],
});

// Save it to the database
person
  .save()
  .then((data) => {
    console.log("Person saved successfully:", data);
  })
  .catch((err) => console.error("Error saving person:", err));

// ------------------
// 3️⃣ Create Many Records
// ------------------

const arrayOfPeople = [
  { name: "Soma", age: 22, favoriteFoods: ["Abacha", "Chinese rice"] },
  { name: "Israel", age: 27, favoriteFoods: ["Eforiro", "Asun"] },
  { name: "James", age: 24, favoriteFoods: ["Pasta", "Pizza"] },
];

Person.create(arrayOfPeople)
  .then((data) => {
    console.log("People created successfully:", data);
  })
  .catch((err) => {
    console.error("Error creating people:", err);
  });

// ------------------
// 4️⃣ Find all people with a given name
// ------------------
Person.find({ name: "Soma" })
  .then((people) => {
    console.log(people);
  })
  .catch((err) => {
    console.error(err);
  });

// ------------------
// 5️⃣ Find one person by favorite food
// ------------------
Person.findOne({ favoriteFoods: "Abacha" })
  .then((person) => {
    console.log(person);
  })
  .catch((err) => {
    console.error(err);
  });

// ------------------
// 6️⃣ Find by ID
// ------------------

const personId = "68fa18c8a15d311c20a43ea8";

Person.findById(personId)
  .then((person) => {
    console.log("Found by ID:", person);
  })
  .catch((err) => console.error(err));

// ------------------
// 7️⃣ Update (Find → Edit → Save)
// ------------------

Person.findById(personId)
  .then((person) => {
    if (!person) throw new Error("Person not found"); // Handle if not found
    person.favoriteFoods.push("Hamburger"); // Add new food
    return person.save(); // Save the updated person
  })
  .then((updatedPerson) => {
    console.log("Updated favoriteFoods:", updatedPerson);
  })
  .catch((err) => console.error(err));

// ------------------
// 8️⃣ Update using findOneAndUpdate
// ------------------

Person.findOneAndUpdate(
  { name: "James" }, // Search condition
  { age: 20 }, // What to update
  { new: true } // Return the updated document instead of the old one
)
  .then((updatedPerson) => {
    console.log("Updated person age:", updatedPerson);
  })
  .catch((err) => console.error(err));

// ------------------
// 9️⃣ Delete by ID
// ------------------

Person.findByIdAndDelete(personId)
  .then((removedPerson) => {
    console.log("Deleted person:", removedPerson);
  })
  .catch((err) => console.error(err));

// ------------------
// 🔟 Delete Many (Remove all James)
// ------------------

Person.deleteMany({ name: "James" })
  .then((result) => {
    console.log("Deleted all James:", result);
  })
  .catch((err) => console.error(err));

// ------------------
// 1️⃣1️⃣ Chain query helpers
// ------------------

Person.find({ favoriteFoods: "Chinese rice" })
  .sort("name") // Sort alphabetically by name
  .limit(2) // Only show 2 results
  .select("-age") // Hide age field
  .then((data) => {
    console.log("Filtered search result:", data);
  })
  .catch((err) => console.error(err));
