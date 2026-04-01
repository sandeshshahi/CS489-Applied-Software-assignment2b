import * as fs from "fs";
import * as path from "path";
import { Patient } from "./models/Patient";

function main() {
  // 1. Create array of Patient objects based on the provided table
  // Note: Missing data points are passed as undefined
  const patients: Patient[] = [
    new Patient(
      1,
      "Daniel",
      "Agar",
      new Date("1987-01-19"),
      "(641) 123-0009",
      "dagar@m.as",
      "1 N Street",
    ),
    new Patient(
      2,
      "Ana",
      "Smith",
      new Date("1948-12-05"),
      undefined,
      "amsith@te.edu",
      undefined,
    ),
    new Patient(
      3,
      "Marcus",
      "Garvey",
      new Date("2001-09-18"),
      "(123) 292-0018",
      undefined,
      "4 East Ave",
    ),
    new Patient(
      4,
      "Jeff",
      "Goldbloom",
      new Date("1995-02-28"),
      "(999) 165-1192",
      "jgold@es.co.za",
      undefined,
    ),
    new Patient(
      5,
      "Mary",
      "Washington",
      new Date("1932-05-31"),
      undefined,
      undefined,
      "30 W Burlington",
    ),
  ];

  // 2. Sort by Patient's current Age in descending order (Oldest first)
  patients.sort((a, b) => b.getAge() - a.getAge());

  // 3. Convert to JSON format (toJSON in the Patient class handles adding the age)
  const jsonOutput = JSON.stringify(patients, null, 2);

  // 4. Write data out to a file in the local filesystem
  const outputDir = path.join(__dirname, "../output");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir); // Create output directory if it doesn't exist
  }

  const filePath = path.join(outputDir, "patients.json");
  fs.writeFileSync(filePath, jsonOutput, "utf8");

  console.log(
    `Success! Patient data sorted by age (descending) written to: ${filePath}`,
  );
}

// Execute the application
main();
