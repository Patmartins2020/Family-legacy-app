import { useState } from "react"

export default function Quiz(){

const [quizzes,setQuizzes] = useState([])
const [title,setTitle] = useState("")

const [question,setQuestion] = useState("")
const [optionA,setOptionA] = useState("")
const [optionB,setOptionB] = useState("")
const [optionC,setOptionC] = useState("")
const [optionD,setOptionD] = useState("")
const [answer,setAnswer] = useState("")

const [currentQuiz,setCurrentQuiz] = useState(null)
const [score,setScore] = useState(null)

function createQuiz(){

if(!title || !question) return

const newQuiz={
 title,
 question,
 options:[optionA,optionB,optionC,optionD],
 answer
}

setQuizzes([...quizzes,newQuiz])

setTitle("")
setQuestion("")
setOptionA("")
setOptionB("")
setOptionC("")
setOptionD("")
setAnswer("")

}

function takeQuiz(quiz){
setCurrentQuiz(quiz)
setScore(null)
}

function submitAnswer(choice){

if(choice===currentQuiz.answer)
setScore("Correct 🎉")
else
setScore("Wrong ❌")

}

return(

<div style={{padding:30}}>

<h1>Quiz Platform</h1>

<h2>Create Quiz</h2>

<input
placeholder="Quiz title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<input
placeholder="Question"
value={question}
onChange={(e)=>setQuestion(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<input placeholder="Option A" value={optionA} onChange={(e)=>setOptionA(e.target.value)} style={{width:"100%",padding:10,marginBottom:5}} />
<input placeholder="Option B" value={optionB} onChange={(e)=>setOptionB(e.target.value)} style={{width:"100%",padding:10,marginBottom:5}} />
<input placeholder="Option C" value={optionC} onChange={(e)=>setOptionC(e.target.value)} style={{width:"100%",padding:10,marginBottom:5}} />
<input placeholder="Option D" value={optionD} onChange={(e)=>setOptionD(e.target.value)} style={{width:"100%",padding:10,marginBottom:10}} />

<input
placeholder="Correct Answer"
value={answer}
onChange={(e)=>setAnswer(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={createQuiz} style={{padding:10}}>Create Quiz</button>

<hr style={{margin:"40px 0"}}/>

<h2>Available Quizzes</h2>

{quizzes.map((quiz,index)=> (

<div key={index} style={{marginBottom:20,border:"1px solid #ddd",padding:15,borderRadius:10}}>

<h3>{quiz.title}</h3>

<button onClick={()=>takeQuiz(quiz)}>Take Quiz</button>

</div>

))}

{currentQuiz && (

<div style={{marginTop:40,border:"2px solid #333",padding:20,borderRadius:10}}>

<h2>{currentQuiz.title}</h2>

<p>{currentQuiz.question}</p>

{currentQuiz.options.map((opt,i)=> (

<button
key={i}
onClick={()=>submitAnswer(opt)}
style={{display:"block",marginBottom:10,padding:10}}
>

{opt}

</button>

))}

{score && <h3>{score}</h3>}

</div>

)}

</div>

)

}