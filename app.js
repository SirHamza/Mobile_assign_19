
let firstName = prompt("Enter Student First Name:");
let lastName = prompt("Enter Student Last Name:");

let studentName = firstName + " " + lastName;



let subjects = [
    "English",
    "Math",
    "Computer",
    "Physics",
    "Chemistry"
];

let marks = [];


for (let i = 0; i < subjects.length; i++) {

    let subjectMarks;

    while (true) {

        subjectMarks = Number(
            prompt("Enter marks for " + subjects[i] + " (0-100):")
        );

        if (
            subjectMarks >= 0 &&
            subjectMarks <= 100 &&
            !isNaN(subjectMarks)
        ) {
            marks.push(subjectMarks);
            break;
        } else {
            alert("Invalid marks! Enter marks between 0 and 100.");
        }
    }
}


function calculateTotal(marksArray) {

    let total = 0;

    for (let i = 0; i < marksArray.length; i++) {

        total = total + marksArray[i];

    }

    return total;
}


const calculatePercentage = function(totalMarks) {

    let percentage = (totalMarks / 500) * 100;
return percentage;
};



function calculateGrade(percentage) {

    if (percentage >= 90) {

        return "A+";
    } else if (percentage >= 80) {

        return "A";
    } else if (percentage >= 70) {

        return "B";
    } else if (percentage >= 60) {

        return "C";
    } else if (percentage >= 50) {

        return "D";
    } else {

        return "Fail";
    }
}



const checkResult = function(percentage) {

    if (percentage >= 50) {

        return "Pass";
    } else {

        return "Fail";
    }
};


function displayResult(
    studentName,
    subjects,
    marks,
    totalMarks,
    percentage,
    grade,
    result
) {

    let resultMessage = "";

    resultMessage += "Student Name: " + studentName + "\n\n";

    for (let i = 0; i < subjects.length; i++) {

        resultMessage += subjects[i] + ": " + marks[i] + "\n\n";

    }

    resultMessage += "Total Marks: " + totalMarks + " / 500\n\n";
    resultMessage += "Percentage: " + percentage + "%\n\n";
    resultMessage += "Grade: " + grade + "\n\n";
    resultMessage += "Result: " + result;

    alert(resultMessage);
    console.log(resultMessage);
}



let totalMarks = calculateTotal(marks);
let percentage = calculatePercentage(totalMarks);
let grade = calculateGrade(percentage);
let result = checkResult(percentage);



displayResult(
    studentName,
    subjects,
    marks,
    totalMarks,
    percentage,
    grade,
    result
);