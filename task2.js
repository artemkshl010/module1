function createStudent(name, grades) {
    const sum = grades.reduce((acc, grade) => acc + grade, 0);

    const average = Number((sum / grades.length).toFixed(2));

    return {
        name,
        grades,
        average,
        isPassed: average >= 60
    };
}

console.log(createStudent("Іван", [80, 65, 90]));
console.log(createStudent("Марія", [40, 55, 30]));