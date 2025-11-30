const fs = require("fs");
const path = require("path");

const firstNamesMale = [
  "Ramesh",
  "Vikram",
  "Ajit",
  "Nilesh",
  "Pratap",
  "Rajesh",
  "Milind",
  "Suresh",
  "Anil",
  "Rohit",
  "Manoj",
  "Santosh",
  "Sunil",
  "Kiran",
  "Vikas",
  "Dinesh",
  "Lalit",
  "Rahul",
  "Nitin",
  "Sachin",
];
const firstNamesFemale = [
  "Sakshi",
  "Asha",
  "Priya",
  "Meena",
  "Rekha",
  "Shweta",
  "Pooja",
  "Anjali",
  "Savita",
  "Neha",
  "Mitali",
  "Shilpa",
  "Smita",
  "Nisha",
  "Kavya",
  "Soniya",
  "Priyanka",
  "Sneha",
  "Rina",
  "Sangeeta",
];
const lastNames = [
  "Patil",
  "Kadam",
  "Kulkarni",
  "More",
  "Deshmukh",
  "Shinde",
  "Godbole",
  "Kale",
  "Jadhav",
  "Joshi",
  "Ingle",
  "Bhise",
  "Mahajan",
  "Bhosale",
  "Khot",
  "Zope",
  "Phadke",
  "Chougule",
  "Waghmare",
  "Sutar",
  "Pawar",
  "Rathod",
  "Bamne",
  "Sable",
  "Kamble",
  "Korde",
  "Gajanan",
  "Udane",
  "Dhonde",
  "Yadav",
  "Marathe",
];
const streets = [
  "Gavali Galli",
  "Anand Nagar",
  "Shivaji Chowk",
  "Ganesh Peth",
  "Kadam Road",
  "Station Road",
  "Nagar Palika Lane",
  "Shankar Galli",
  "Bazar Road",
  "Rangoli Chowk",
  "Ashok Nagar",
  "Police Line",
  "Malwadi",
  "Khadak Peth",
  "Anand Chowk",
  "Shivaji Nagar",
  "Santosh Colony",
  "Laxmi Chowk",
  "School Road",
  "Market Yard",
  "Old Bus Stand",
  "New Colony",
  "Ambedkar Chowk",
  "Railway Road",
  "Shinde Galli",
  "Rathi Peth",
  "Shastri Chowk",
  "Dange Galli",
  "Sadashiv Peth",
  "Bhakti Nagar",
];

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const total = 4000;
const items = [];

for (let i = 0; i < total; i++) {
  const isMale = Math.random() > 0.45; // ~55% male
  const first = isMale ? rand(firstNamesMale) : rand(firstNamesFemale);
  const last = rand(lastNames);
  const name = `${last} ${first}`;
  const father = `${rand(lastNames)} ${rand(firstNamesMale)}`;
  const address = `${rand(streets)} Purna`;
  const id = "SWH" + (9000000 + i).toString();
  const age = randInt(18, 80);
  const gender = isMale ? "पुरुष" : "महिला";
  items.push({ name, father, address, id, age, gender });
}

const outPath = path.join(__dirname, "..", "src", "assets", "voters.json");
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), "utf8");
console.log("Wrote", items.length, "voters to", outPath);
