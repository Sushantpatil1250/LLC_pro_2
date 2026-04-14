// Initialize with one subject
document.addEventListener('DOMContentLoaded', function() {
    addSubject();
});

// Add subject button event
document.getElementById('addSubjectBtn').addEventListener('click', addSubject);

// Event delegation for remove buttons
document.getElementById('subjectsContainer').addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-subject')) {
        e.target.closest('.subject-item').remove();
    }
});

// Function to add a new subject
function addSubject() {
    const container = document.getElementById('subjectsContainer');
    const subjectItem = document.createElement('div');
    subjectItem.className = 'subject-item';
    
    subjectItem.innerHTML = `
        <input type="text" class="subject-name" placeholder="Subject Name" required>
        <input type="number" class="subject-marks" min="0" max="100" placeholder="Marks (0-100)" required>
        <button type="button" class="remove-subject">❌</button>
    `;
    
    container.appendChild(subjectItem);
}

// Calculate button event
document.getElementById('calculateBtn').addEventListener('click', function() {
    const subjectItems = document.querySelectorAll('.subject-item');
    const subjects = [];
    let isValid = true;
    let errorMessage = '';

    if (subjectItems.length === 0) {
        errorMessage = 'Please add at least one subject.';
        isValid = false;
    } else {
        subjectItems.forEach((item, index) => {
            const name = item.querySelector('.subject-name').value.trim();
            const marksValue = item.querySelector('.subject-marks').value;
            
            if (name === '') {
                isValid = false;
                errorMessage = `Please enter a name for subject ${index + 1}.`;
                return;
            }
            
            if (marksValue === '' || isNaN(marksValue) || marksValue < 0 || marksValue > 100) {
                isValid = false;
                errorMessage = `Please enter valid marks (0-100) for ${name}.`;
                return;
            }
            
            const marks = parseFloat(marksValue);
            subjects.push({ name, marks });
        });
    }

    if (!isValid) {
        document.getElementById('error').textContent = errorMessage;
        document.getElementById('results').style.display = 'none';
        return;
    }

    // Clear error
    document.getElementById('error').textContent = '';

    // Calculations
    const total = subjects.reduce((sum, subject) => sum + subject.marks, 0);
    const average = total / subjects.length;
    
    const highest = subjects.reduce((max, subject) => subject.marks > max.marks ? subject : max);
    const lowest = subjects.reduce((min, subject) => subject.marks < min.marks ? subject : min);

    // Determine grade
    let grade, gradeClass;
    if (average >= 90) {
        grade = 'A';
        gradeClass = 'grade-a';
    } else if (average >= 75) {
        grade = 'B';
        gradeClass = 'grade-b';
    } else if (average >= 60) {
        grade = 'C';
        gradeClass = 'grade-c';
    } else if (average >= 40) {
        grade = 'D';
        gradeClass = 'grade-d';
    } else {
        grade = 'F';
        gradeClass = 'grade-f';
    }

    // Determine status
    const status = average >= 40 ? 'Pass' : 'Fail';
    const statusClass = status === 'Pass' ? 'pass' : 'fail';

    // Display results
    document.getElementById('totalMarks').textContent = total.toFixed(2);
    document.getElementById('averageMarks').textContent = average.toFixed(2);
    document.getElementById('grade').textContent = grade;
    document.getElementById('grade').className = `result-value ${gradeClass}`;
    document.getElementById('status').textContent = status;
    document.getElementById('status').className = `result-value ${statusClass}`;
    document.getElementById('highestMark').textContent = `${highest.name}: ${highest.marks.toFixed(2)}`;
    document.getElementById('lowestMark').textContent = `${lowest.name}: ${lowest.marks.toFixed(2)}`;

    // Display all subjects and marks
    const subjectsDisplay = document.getElementById('subjectsDisplay');
    subjectsDisplay.innerHTML = '';
    subjects.forEach(subject => {
        const subjectDiv = document.createElement('div');
        subjectDiv.className = 'subject-display';
        subjectDiv.innerHTML = `
            <span class="subject-name">${subject.name}</span>
            <span class="subject-marks">${subject.marks.toFixed(2)}</span>
        `;
        subjectsDisplay.appendChild(subjectDiv);
    });

    document.getElementById('results').style.display = 'block';
});