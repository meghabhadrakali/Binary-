let currentLanguage =
localStorage.getItem("language") || "en";


/* ================= QUESTIONS ================= */

let questions = [

{
question:{
en:"Which irrigation method saves water?",
kn:"ಯಾವ ನೀರಾವರಿ ವಿಧಾನ ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ?",
hi:"कौन-सी सिंचाई विधि पानी बचाती है?"
},
options:{
en:["Drip irrigation","Flood irrigation","Rain flooding"],
kn:["ಡ್ರಿಪ್ ನೀರಾವರಿ","ಪ್ರವಾಹ ನೀರಾವರಿ","ಮಳೆ ಪ್ರವಾಹ"],
hi:["ड्रिप सिंचाई","बाढ़ सिंचाई","बारिश का प्रवाह"]
},
answer:0
},

{
question:{
en:"Organic farming avoids using?",
kn:"ಸಾವಯವ ಕೃಷಿ ಯಾವುದನ್ನು ಬಳಸುವುದಿಲ್ಲ?",
hi:"जैविक खेती किसका उपयोग नहीं करती?"
},
options:{
en:["Natural manure","Chemical fertilizers","Compost"],
kn:["ಸಹಜ ಗೊಬ್ಬರ","ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ","ಕಂಪೋಸ್ಟ್"],
hi:["प्राकृतिक खाद","रासायनिक उर्वरक","कम्पोस्ट"]
},
answer:1
},

{
question:{
en:"Crop rotation helps improve?",
kn:"ಬೆಳೆ ಪರಿವರ್ತನೆ ಏನನ್ನು ಉತ್ತಮಗೊಳಿಸುತ್ತದೆ?",
hi:"फसल चक्र क्या सुधारता है?"
},
options:{
en:["Soil fertility","Plastic waste","Air pollution"],
kn:["ಮಣ್ಣಿನ ಫಲವತ್ತತೆ","ಪ್ಲಾಸ್ಟಿಕ್ ಕಸ","ವಾಯು ಮಾಲಿನ್ಯ"],
hi:["मिट्टी की उर्वरता","प्लास्टिक कचरा","वायु प्रदूषण"]
},
answer:0
},

{
question:{
en:"Which farming method conserves soil moisture?",
kn:"ಯಾವ ವಿಧಾನ ಮಣ್ಣಿನ ತೇವತೆಯನ್ನು ಉಳಿಸುತ್ತದೆ?",
hi:"कौन-सी विधि मिट्टी की नमी बचाती है?"
},
options:{
en:["Mulching","Burning","Overgrazing"],
kn:["ಮಲ್ಚಿಂಗ್","ಬೆಂಕಿ ಹಚ್ಚುವುದು","ಅತಿಯಾಗಿ ಮೇಯಿಸುವುದು"],
hi:["मल्चिंग","जलाना","अधिक चराई"]
},
answer:0
},

{
question:{
en:"Which irrigation method is most efficient?",
kn:"ಯಾವ ನೀರಾವರಿ ವಿಧಾನ ಅತ್ಯಂತ ಪರಿಣಾಮಕಾರಿ?",
hi:"कौन-सी सिंचाई विधि सबसे प्रभावी है?"
},
options:{
en:["Sprinkler irrigation","Drip irrigation","Flood irrigation"],
kn:["ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ","ಡ್ರಿಪ್ ನೀರಾವರಿ","ಪ್ರವಾಹ ನೀರಾವರಿ"],
hi:["स्प्रिंकलर सिंचाई","ड्रिप सिंचाई","बाढ़ सिंचाई"]
},
answer:1
},

{
question:{
en:"What does composting produce?",
kn:"ಕಂಪೋಸ್ಟ್ ಮಾಡುವುದರಿಂದ ಏನು ಉತ್ಪತ್ತಿಯಾಗುತ್ತದೆ?",
hi:"कम्पोस्ट बनाने से क्या मिलता है?"
},
options:{
en:["Plastic waste","Organic fertilizer","Chemical toxins"],
kn:["ಪ್ಲಾಸ್ಟಿಕ್ ಕಸ","ಸಾವಯವ ಗೊಬ್ಬರ","ರಾಸಾಯನಿಕ ವಿಷ"],
hi:["प्लास्टिक कचरा","जैविक खाद","रासायनिक विष"]
},
answer:1
},

{
question:{
en:"Which practice reduces soil erosion?",
kn:"ಯಾವ ಕ್ರಮ ಮಣ್ಣಿನ ಕೊಚ್ಚುವಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ?",
hi:"कौन-सी विधि मिट्टी कटाव कम करती है?"
},
options:{
en:["Deforestation","Contour plowing","Over-irrigation"],
kn:["ಅರಣ್ಯ ನಾಶ","ಕಂಟೂರ್ ಉಳುಮೆ","ಅತಿಯಾದ ನೀರಾವರಿ"],
hi:["वन कटाई","कंटूर जुताई","अधिक सिंचाई"]
},
answer:1
},

{
question:{
en:"Green manure is used to improve?",
kn:"ಹಸಿರು ಗೊಬ್ಬರ ಏನನ್ನು ಉತ್ತಮಗೊಳಿಸುತ್ತದೆ?",
hi:"हरी खाद किसे सुधारती है?"
},
options:{
en:["Water pollution","Soil fertility","Air quality"],
kn:["ನೀರಿನ ಮಾಲಿನ್ಯ","ಮಣ್ಣಿನ ಫಲವತ್ತತೆ","ವಾಯು ಗುಣಮಟ್ಟ"],
hi:["जल प्रदूषण","मिट्टी की उर्वरता","वायु गुणवत्ता"]
},
answer:1
},

{
question:{
en:"Which farming avoids synthetic chemicals?",
kn:"ಯಾವ ಕೃಷಿ ಕೃತಕ ರಾಸಾಯನಿಕಗಳನ್ನು ತಪ್ಪಿಸುತ್ತದೆ?",
hi:"कौन-सी खेती कृत्रिम रसायनों से बचती है?"
},
options:{
en:["Organic farming","Industrial farming","Factory farming"],
kn:["ಸಾವಯವ ಕೃಷಿ","ಉದ್ಯಮಿಕ ಕೃಷಿ","ಕಾರ್ಖಾನೆ ಕೃಷಿ"],
hi:["जैविक खेती","औद्योगिक खेती","फैक्ट्री खेती"]
},
answer:0
},

{
question:{
en:"Agroforestry involves?",
kn:"ಅಗ್ರೋಫಾರೆಸ್ಟ್ರಿ ಎಂದರೆ ಏನು?",
hi:"एग्रोफॉरेस्ट्री में क्या शामिल होता है?"
},
options:{
en:["Growing only crops","Mixing trees with crops","Only livestock"],
kn:["ಮಾತ್ರ ಬೆಳೆಗಳು","ಮರಗಳು ಮತ್ತು ಬೆಳೆಗಳು","ಮಾತ್ರ ಪಶುಗಳು"],
hi:["केवल फसलें","पेड़ और फसल साथ","केवल पशु"]
},
answer:1
},

{
question:{
en:"Rainwater harvesting helps in?",
kn:"ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ ಏನಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
hi:"वर्षा जल संचयन किसमें मदद करता है?"
},
options:{
en:["Water wastage","Water conservation","Soil pollution"],
kn:["ನೀರಿನ ವ್ಯರ್ಥತೆ","ನೀರು ಸಂರಕ್ಷಣೆ","ಮಣ್ಣಿನ ಮಾಲಿನ್ಯ"],
hi:["पानी की बर्बादी","जल संरक्षण","मिट्टी प्रदूषण"]
},
answer:1
},

{
question:{
en:"Which practice increases biodiversity?",
kn:"ಯಾವ ಕ್ರಮ ಜೈವ ವೈವಿಧ್ಯತೆ ಹೆಚ್ಚಿಸುತ್ತದೆ?",
hi:"कौन-सी विधि जैव विविधता बढ़ाती है?"
},
options:{
en:["Monocropping","Crop rotation","Deforestation"],
kn:["ಒಂದೇ ಬೆಳೆ","ಬೆಳೆ ಪರಿವರ್ತನೆ","ಅರಣ್ಯ ನಾಶ"],
hi:["एक ही फसल","फसल चक्र","वन कटाई"]
},
answer:1
},

{
question:{
en:"Which gas is reduced by sustainable farming?",
kn:"ಸತತ ಕೃಷಿಯಿಂದ ಯಾವ ಅನಿಲ ಕಡಿಮೆಯಾಗುತ್ತದೆ?",
hi:"सतत खेती से कौन-सी गैस कम होती है?"
},
options:{
en:["Oxygen","Carbon dioxide","Nitrogen"],
kn:["ಆಮ್ಲಜನಕ","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","ನೈಟ್ರೋಜನ್"],
hi:["ऑक्सीजन","कार्बन डाइऑक्साइड","नाइट्रोजन"]
},
answer:1
},

{
question:{
en:"Which method uses natural pest control?",
kn:"ಯಾವ ವಿಧಾನ ಸಹಜ ಕೀಟ ನಿಯಂತ್ರಣ ಬಳಸುತ್ತದೆ?",
hi:"कौन-सी विधि प्राकृतिक कीट नियंत्रण करती है?"
},
options:{
en:["Chemical spraying","Biological control","Burning fields"],
kn:["ರಾಸಾಯನಿಕ ಸ್ಪ್ರೇ","ಜೈವ ನಿಯಂತ್ರಣ","ಬೆಳೆ ಸುಡುವುದು"],
hi:["रासायनिक छिड़काव","जैविक नियंत्रण","खेत जलाना"]
},
answer:1
},

{
question:{
en:"Which practice saves water in farming?",
kn:"ಯಾವ ವಿಧಾನ ಕೃಷಿಯಲ್ಲಿ ನೀರು ಉಳಿಸುತ್ತದೆ?",
hi:"कौन-सी विधि खेती में पानी बचाती है?"
},
options:{
en:["Drip irrigation","Flood irrigation","Overwatering"],
kn:["ಡ್ರಿಪ್ ನೀರಾವರಿ","ಪ್ರವಾಹ ನೀರಾವರಿ","ಅತಿಯಾಗಿ ನೀರು ಹಾಕುವುದು"],
hi:["ड्रिप सिंचाई","बाढ़ सिंचाई","अधिक पानी देना"]
},
answer:0
},

{
question:{
en:"What is vermicomposting?",
kn:"ವರ್ಮಿಕಾಂಪೋಸ್ಟಿಂಗ್ ಎಂದರೇನು?",
hi:"वर्मीकम्पोस्टिंग क्या है?"
},
options:{
en:["Using chemicals","Using earthworms","Burning waste"],
kn:["ರಾಸಾಯನಿಕ ಬಳಕೆ","ಹುಳುಗಳ ಬಳಕೆ","ಕಸ ಸುಡುವುದು"],
hi:["रसायनों का उपयोग","केंचुओं का उपयोग","कचरा जलाना"]
},
answer:1
},

{
question:{
en:"Which improves soil structure?",
kn:"ಮಣ್ಣಿನ ರಚನೆ ಯಾವುದು ಉತ್ತಮಗೊಳಿಸುತ್ತದೆ?",
hi:"मिट्टी की संरचना क्या सुधारता है?"
},
options:{
en:["Organic matter","Plastic waste","Chemicals"],
kn:["ಸಾವಯವ ಪದಾರ್ಥ","ಪ್ಲಾಸ್ಟಿಕ್ ಕಸ","ರಾಸಾಯನಿಕಗಳು"],
hi:["जैविक पदार्थ","प्लास्टिक कचरा","रसायन"]
},
answer:0
},

{
question:{
en:"Which crop practice prevents pests naturally?",
kn:"ಯಾವ ವಿಧಾನ ಸಹಜವಾಗಿ ಕೀಟಗಳನ್ನು ತಡೆಯುತ್ತದೆ?",
hi:"कौन-सी विधि प्राकृतिक रूप से कीट रोकती है?"
},
options:{
en:["Monoculture","Crop rotation","Deforestation"],
kn:["ಒಂದೇ ಬೆಳೆ","ಬೆಳೆ ಪರಿವರ್ತನೆ","ಅರಣ್ಯ ನಾಶ"],
hi:["एकल फसल","फसल चक्र","वन कटाई"]
},
answer:1
},

{
question:{
en:"Which farming practice reduces pollution?",
kn:"ಯಾವ ಕೃಷಿ ವಿಧಾನ ಮಾಲಿನ್ಯ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ?",
hi:"कौन-सी खेती प्रदूषण कम करती है?"
},
options:{
en:["Organic farming","Chemical farming","Overuse fertilizers"],
kn:["ಸಾವಯವ ಕೃಷಿ","ರಾಸಾಯನಿಕ ಕೃಷಿ","ಅತಿಯಾಗಿ ಗೊಬ್ಬರ ಬಳಕೆ"],
hi:["जैविक खेती","रासायनिक खेती","अधिक उर्वरक उपयोग"]
},
answer:0
},

{
question:{
en:"Which farming method protects environment?",
kn:"ಯಾವ ಕೃಷಿ ವಿಧಾನ ಪರಿಸರವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ?",
hi:"कौन-सी खेती पर्यावरण की रक्षा करती है?"
},
options:{
en:["Sustainable farming","Intensive farming","Slash and burn"],
kn:["ಸತತ ಕೃಷಿ","ತೀವ್ರ ಕೃಷಿ","ಬೆಂಕಿ ಕೃಷಿ"],
hi:["सतत खेती","तीव्र खेती","झूम खेती"]
},
answer:0
}

];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let timer;
let timeLeft = 60;

function startTimer()
{
clearInterval(timer);
timeLeft = 60;

document.getElementById("timer").innerHTML = timeLeft;

timer = setInterval(function()
{
timeLeft--;

document.getElementById("timer").innerHTML = timeLeft;

if(timeLeft <= 0)
{
clearInterval(timer);
nextQuestion();
}

},1000);
}

function loadQuestion()
{
if(!questions[currentQuestion]) return;

opt1.disabled=false;
opt2.disabled=false;
opt3.disabled=false;

opt1.style.background="#16a34a";
opt2.style.background="#16a34a";
opt3.style.background="#16a34a";

document.getElementById("question").innerHTML =
questions[currentQuestion].question[currentLanguage];

opt1.innerHTML =
questions[currentQuestion].options[currentLanguage][0];

opt2.innerHTML =
questions[currentQuestion].options[currentLanguage][1];

opt3.innerHTML =
questions[currentQuestion].options[currentLanguage][2];

startTimer();
}

function checkAnswer(optionIndex)
{

clearInterval(timer);

// disable buttons after click
document.getElementById("opt1").disabled = true;
document.getElementById("opt2").disabled = true;
document.getElementById("opt3").disabled = true;


let correctAnswer =
questions[currentQuestion].answer;


// prevent duplicate saving
if(!userAnswers[currentQuestion])
{

userAnswers[currentQuestion] = {

question:
questions[currentQuestion].question[currentLanguage],

selected:
questions[currentQuestion].options[currentLanguage][optionIndex],

correct:
questions[currentQuestion].options[currentLanguage][correctAnswer],

isCorrect:
optionIndex === correctAnswer

};

}


// scoring logic
if(optionIndex === correctAnswer)
{
score += 10;
}


// highlight answers
if(optionIndex === correctAnswer)
{
document.getElementById("opt" + (optionIndex + 1))
.style.background = "green";
}
else
{
document.getElementById("opt" + (optionIndex + 1))
.style.background = "red";

document.getElementById("opt" + (correctAnswer + 1))
.style.background = "green";
}


// move next question
setTimeout(() =>
{

currentQuestion++;

if(currentQuestion < questions.length)
{
loadQuestion();
}
else
{

localStorage.setItem("score", score);

localStorage.setItem(
"answers",
JSON.stringify(userAnswers)
);

window.location.href = "dashboard.html";

}

}, 800);

}

function nextQuestion()
{
if(currentQuestion<questions.length-1)
{
currentQuestion++;
loadQuestion();
}
}

function previousQuestion()
{
if(currentQuestion>0)
{
currentQuestion--;
loadQuestion();
}
}

function shuffleQuestions()
{
questions.sort(()=>Math.random()-0.5);
}

window.onload=function()
{
shuffleQuestions();
loadQuestion();
};