import { quizData } from './quizdata.js'

const ulEl = document.getElementById("ul-el")
const noQuestions = document.getElementById("no-questions")
const startQuiz = document.getElementById("start-quiz")
const moreSub = document.getElementById("more-subjects")

const displaySubjects = (pages) => {
    const course1 = document.getElementById("ul-el")
    const course2 = document.getElementById("more-subjects")
    const morebtn = document.getElementById("more-subjects-btn")
    const lessbtn = document.getElementById("less-subjects-btn")
    if (pages === 2) {
        course1.style.display = "none"
        course2.style.display = "grid"
        morebtn.style.display = "none"
        lessbtn.style.display = "block"
    }
    else {
        lessbtn.style.display = "none"
        course1.style.display = "grid"
        course2.style.display = "none"
        morebtn.style.display = "block"
    }
}

const toggleSteps = (steps) => {
    const step1 = document.getElementById("step-1")
    const step2 = document.getElementById("step-2")
    if (steps === 2) {
        step1.style.display = "none"
        step2.style.display = "block"

    }
    else {
        step1.style.display = "block"
        step2.style.display = "none"

    }
}

const addSubjects = (subName) => {
    const li = document.createElement("li")
    li.className = "select-item"
    const btn = document.createElement("button")
    btn.textContent = subName
    btn.className = "btn"
    btn.addEventListener("click", () => {
        const currentActive = document.querySelector(".btn.active")
        if (currentActive) {
            currentActive.classList.remove('active')
        }
        btn.classList.add('active')
        setTimeout(() => toggleSteps(2), 500)
    })
    li.appendChild(btn)
    moreSub.appendChild(li)
}

const selectCategory = (categoryName) => {
    const li = document.createElement("li")
    li.className = "select-item"
    const btn = document.createElement("button")
    btn.textContent = categoryName
    btn.className = "btn"
    btn.addEventListener("click", () => {
        const currentActive = document.querySelector(".btn.active")
        if (currentActive) {
            currentActive.classList.remove('active')
        }
        btn.classList.add('active')
        setTimeout(() => toggleSteps(2), 500)
    })
    li.appendChild(btn)
    ulEl.appendChild(li)
}
selectCategory("C++")
selectCategory("JavaScript")
selectCategory("Java")
selectCategory("PhP")

addSubjects("Python")
addSubjects("C#")
addSubjects("Go")
addSubjects("Ruby")

document.getElementById("to-step-2").onclick = () => toggleSteps(2)
document.getElementById("to-step-1").onclick = () => toggleSteps(1)

document.getElementById("more-subjects-btn").onclick = () => displaySubjects(2)
document.getElementById("less-subjects-btn").onclick = () => displaySubjects(1)

const noofQuestions = (number) => {
    const li = document.createElement("li")
    li.className = "no-questions"
    const btn = document.createElement("button")
    btn.textContent = number
    btn.className = "btn-select"
    btn.addEventListener("click", () => {
        const currentActive = document.querySelector(".btn-select.active")
        if (currentActive) {
            currentActive.classList.remove('active')
        }
        btn.classList.add('active')
    })
    li.appendChild(btn)
    noQuestions.appendChild(li)

}
noofQuestions(5)
noofQuestions(10)
noofQuestions(15)
noofQuestions(20)

startQuiz.addEventListener("click", () => {
    const para = document.getElementById("para")
    para.innerHTML = ""

    const selectedBtn = document.querySelector(".btn.active")
    const selectedNum = noQuestions.querySelector(".btn-select.active")

    if (selectedBtn && selectedNum) {
        category = selectedBtn.textContent
        amount = parseInt(selectedNum.textContent)

        document.getElementById("step-2").style.display = "none"
        const questionArea = document.querySelector(".question-contaner")
        questionArea.style.display = "block"

        startActualQuiz(category, amount)
    }

    else {
        const message = document.createElement("p")
        message.textContent = "Please select both a subject and a number!"
        message.style.color = "red"
        para.appendChild(message)
    }

})
let category = ""
let amount = 0
let currentQuestions = []
let currentIdx = 0
let score = 0
//unclear part YOu Should see again
const startActualQuiz = (category, amount) => {
    const container = document.querySelector(".question-contaner");
    container.innerHTML = ""; // Clear the Score screen from before!
    const allCategoryQuestions = quizData[category]
    currentQuestions = [...allCategoryQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, amount)
    currentIdx = 0
    score = 0
    renderQuestions()
}

const renderQuestions = () => {
    const container = document.querySelector(".question-contaner")
    const currentData = currentQuestions[currentIdx]

    container.innerHTML = `
    <div id="timer-display">TL : 15s</div>
<p class="q-text">${currentData.q}</p>
        <div class="options-list">
            ${currentData.options.map(options => `
                <button class="option-btn">${options}</button>
            `).join('')}
        </div>
        <div class = "quiz-page">
<span>${currentIdx + 1} of ${currentQuestions.length}</span>
</div>`
startTimer(currentData.a)
    const buttons = container.querySelectorAll(".option-btn")
    buttons.forEach(btn => {
        btn.onclick = () => {
           
            handleAnswer(btn.textContent, currentData.a);
             
        }
    })

}

let timer
let timeLeft = 15
//unclear part see it again
const startTimer = (correctAnswer) =>{
    timeLeft = 15
    const timeDisplay = document.getElementById("timer-display")
    clearInterval(timer)
    timer = setInterval(()=>{
        timeLeft--
        if(timeDisplay){
             timeDisplay.textContent =`TL : ${timeLeft} 's`
        }
        if(timeLeft <= 0){
            clearInterval(timer)
            handleAnswer(null,correctAnswer)
        }
    },1000)

}

const handleAnswer = (selected, correct) => {
    clearInterval(timer)
    const container = document.querySelector(".question-contaner")
    const buttons = container.querySelectorAll(".option-btn")

    buttons.forEach(btn => {
        btn.disabled = true
        if (btn.textContent === correct/* && selected === correct*/) {
            btn.style.backgroundColor = "lightgreen"

        }
        if (btn.textContent === selected && selected !== correct) {
            btn.style.backgroundColor = "lightcoral"

        }
    })
    if (selected === correct) {
        score++
    }

    const btnCont = document.createElement("button")
    btnCont.textContent = "continue"
    btnCont.className = "btn-continue"
    container.appendChild(btnCont)
    btnCont.addEventListener("click", () => {
        currentIdx++
        if (currentIdx < currentQuestions.length) { renderQuestions() }
        else { showResults(category, amount) }
    })
}

const showResults = (category, amount) => {
    clearInterval(timer)
    const container = document.querySelector(".question-contaner")
    container.innerHTML = `
    <div class ="show-result">
    <h2>Score:<strong>${score}/${currentQuestions.length}</strong></h2>
    <button class="btn-restart">Restart</button>
    <button class ="btn-subjects">Subjects</button>  
    </div>`
    const restartBtn = container.querySelector(".btn-restart")
    restartBtn.addEventListener("click", () => startActualQuiz(category, amount))

    const btnSubjects =container.querySelector(".btn-subjects")
    btnSubjects.addEventListener("click",()=>{
        container.style.display ="none"
        toggleSteps(1)
        document.querySelectorAll(".active").forEach(el =>el.classList.remove("active"))
    })

}



