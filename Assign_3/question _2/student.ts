// Data Types
let studentName: string = "Ragav";
let studentAge: number = 22;
let isActive: boolean = true;

// Tuple
let studentInfo: [number, string] = [101, "MCA"];

// Array
let studentSkills: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript"
];

// Object Type
type Student = {
    id: number;
    name: string;
    course: string;
    phone: number | string; // Union Type
};

// Student Object
let student1: Student = {
    id: 1,
    name: "Ragav",
    course: "MCA",
    phone: "9876543210"
};

// Function
function calculateProfileCompletion(
    skills: string[],
    projects: number,
    contactAdded: boolean
): number {

    let percentage = 0;

    if(skills.length > 0){
        percentage += 40;
    }

    if(projects > 0){
        percentage += 40;
    }

    if(contactAdded){
        percentage += 20;
    }

    return percentage;
}

// Function Call
let completion = calculateProfileCompletion(
    studentSkills,
    2,
    true
);

console.log("Profile Completion:", completion + "%");