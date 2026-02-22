// DOM elements
        const metricBtn = document.getElementById('metricBtn');
        const imperialBtn = document.getElementById('imperialBtn');
        const metricInputs = document.getElementById('metricInputs');
        const imperialInputs = document.getElementById('imperialInputs');
        const calculateBtn = document.getElementById('calculateBtn');
        const resetBtn = document.getElementById('resetBtn');
        
        // Input fields
        const heightCmInput = document.getElementById('heightCm');
        const weightKgInput = document.getElementById('weightKg');
        const heightFeetInput = document.getElementById('heightFeet');
        const heightInchesInput = document.getElementById('heightInches');
        const weightLbsInput = document.getElementById('weightLbs');
        
        // Result elements
        const bmiResult = document.getElementById('bmiResult');
        const bmiCategory = document.getElementById('bmiCategory');
        const bmiInfo = document.getElementById('bmiInfo');
        
        // BMI category elements
        const underweightCat = document.getElementById('underweightCat');
        const normalCat = document.getElementById('normalCat');
        const overweightCat = document.getElementById('overweightCat');
        const obeseCat = document.getElementById('obeseCat');
        
        // Measurement system toggle
        metricBtn.addEventListener('click', () => {
            metricBtn.classList.add('active');
            imperialBtn.classList.remove('active');
            metricInputs.style.display = 'block';
            imperialInputs.style.display = 'none';
            resetForm();
        });
        
        imperialBtn.addEventListener('click', () => {
            imperialBtn.classList.add('active');
            metricBtn.classList.remove('active');
            imperialInputs.style.display = 'block';
            metricInputs.style.display = 'none';
            resetForm();
        });
        
        // Calculate BMI
        calculateBtn.addEventListener('click', calculateBMI);
        
        // Reset form
        resetBtn.addEventListener('click', resetForm);
        
        // Calculate BMI function
        function calculateBMI() {
            let height, weight, bmi;
            let isMetric = metricBtn.classList.contains('active');
            
            // Get values based on measurement system
            if (isMetric) {
                // Metric calculation
                height = parseFloat(heightCmInput.value) / 100; // Convert cm to meters
                weight = parseFloat(weightKgInput.value);
                
                // Validate inputs
                if (!height || height <= 0 || !weight || weight <= 0) {
                    showError("Please enter valid height and weight values.");
                    return;
                }
                
                // BMI formula: weight (kg) / [height (m)]²
                bmi = weight / (height * height);
            } else {
                // Imperial calculation
                const feet = parseFloat(heightFeetInput.value);
                const inches = parseFloat(heightInchesInput.value);
                weight = parseFloat(weightLbsInput.value);
                
                // Validate inputs
                if (!feet || feet <= 0 || !inches || inches < 0 || !weight || weight <= 0) {
                    showError("Please enter valid height and weight values.");
                    return;
                }
                
                // Convert feet and inches to total inches
                height = (feet * 12) + inches;
                
                // BMI formula: [weight (lb) / height (in)²] * 703
                bmi = (weight / (height * height)) * 703;
            }
            
            // Round to 1 decimal place
            bmi = Math.round(bmi * 10) / 10;
            
            // Display result
            displayResult(bmi);
        }
        
        // Display BMI result and category
        function displayResult(bmi) {
            // Update BMI number
            bmiResult.textContent = bmi;
            
            // Determine category and update UI
            let category, info, color;
            
            // Remove active class from all categories
            underweightCat.classList.remove('active');
            normalCat.classList.remove('active');
            overweightCat.classList.remove('active');
            obeseCat.classList.remove('active');
            
            // Set category based on BMI value
            if (bmi < 18.5) {
                category = "Underweight";
                info = "You may need to gain weight. Consider consulting a nutritionist for advice.";
                color = "#3498db";
                underweightCat.classList.add('active');
            } else if (bmi >= 18.5 && bmi <= 24.9) {
                category = "Normal Weight";
                info = "You have a healthy weight for your height. Maintain your current lifestyle.";
                color = "#27ae60";
                normalCat.classList.add('active');
            } else if (bmi >= 25 && bmi <= 29.9) {
                category = "Overweight";
                info = "You may need to lose weight. Consider a balanced diet and regular exercise.";
                color = "#f39c12";
                overweightCat.classList.add('active');
            } else {
                category = "Obesity";
                info = "It's recommended to consult with a healthcare provider for weight management guidance.";
                color = "#e74c3c";
                obeseCat.classList.add('active');
            }
            
            // Update result elements
            bmiCategory.textContent = category;
            bmiCategory.style.color = color;
            bmiInfo.textContent = info;
            bmiResult.style.color = color;
        }
        
        // Show error message
        function showError(message) {
            bmiResult.textContent = "--.--";
            bmiCategory.textContent = "Invalid Input";
            bmiCategory.style.color = "#e74c3c";
            bmiInfo.textContent = message;
            bmiResult.style.color = "#2c3e50";
            
            // Remove active class from all categories
            underweightCat.classList.remove('active');
            normalCat.classList.remove('active');
            overweightCat.classList.remove('active');
            obeseCat.classList.remove('active');
        }
        
        // Reset form and results
        function resetForm() {
            // Clear inputs
            heightCmInput.value = "";
            weightKgInput.value = "";
            heightFeetInput.value = "";
            heightInchesInput.value = "";
            weightLbsInput.value = "";
            
            // Reset results
            bmiResult.textContent = "--.--";
            bmiResult.style.color = "#2c3e50";
            bmiCategory.textContent = "Enter your details";
            bmiCategory.style.color = "#2c3e50";
            bmiInfo.textContent = "Please provide your height and weight to calculate your BMI";
            
            // Remove active class from all categories
            underweightCat.classList.remove('active');
            normalCat.classList.remove('active');
            overweightCat.classList.remove('active');
            obeseCat.classList.remove('active');
        }
        
        // Add input validation to prevent negative values
        const allInputs = document.querySelectorAll('input[type="number"]');
        allInputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.value < 0) {
                    this.value = 0;
                }
            });
        });
        
        // Add example values for demo purposes
        window.addEventListener('load', function() {
            // Set example values for metric system
            heightCmInput.value = "175";
            weightKgInput.value = "70";
        });
