const GAMES=[["🧠", "Memory Master", "Memory & attention", "memory"], ["🔢", "Math Ninja", "Mental calculation", "math"], ["🔍", "Detective Brain", "Logic", "detective"], ["🧩", "Pattern Hunter", "Pattern recognition", "pattern"], ["🗣️", "Word Wizard", "Language", "word"]];
const DATA={"memory": [["Remember the objects: 🍎 📚 ⚽ 🔑 🚲 🧸", "🍎 📚 ⚽ 🔑 🚲 🧸", ["🍎 📚 ⚽ 🔑 🚲 🧸", "🍎 📚 🐶 🔑 🚲 🧸", "🍎 📖 ⚽ 🔒 🚲 🧸", "🍊 📚 ⚽ 🔑 🛵 🧸"]], ["Remember: 🐘 🍌 🚀 🎸 🌈 🦁", "🐘 🍌 🚀 🎸 🌈 🦁", ["🐘 🍌 🚀 🎸 🌈 🦁", "🐘 🍎 🚀 🎹 🌈 🦁", "🐼 🍌 ✈️ 🎸 ⭐ 🐯", "🐘 🍌 🚀 🎸 🌧️ 🐱"]], ["Remember: 🌟 🍉 🚗 🐶 📱 🎲", "🌟 🍉 🚗 🐶 📱 🎲", ["🌟 🍉 🚗 🐶 📱 🎲", "⭐ 🍉 🚙 🐱 📱 🎯", "🌟 🍎 🚗 🐶 💻 🎲", "🌙 🍉 🚗 🐰 📱 🎲"]], ["Remember: 🐼 🍎 🎧 ⚽ 🌙 📖", "🐼 🍎 🎧 ⚽ 🌙 📖", ["🐼 🍎 🎧 ⚽ 🌙 📖", "🐻 🍎 🎧 🏀 ☀️ 📖", "🐼 🍊 🎸 ⚽ 🌙 📕", "🐼 🍎 🎧 ⚽ ⭐ 📖"]], ["Remember: 🦊 🍇 🎹 🏀 ☀️ 📚", "🦊 🍇 🎹 🏀 ☀️ 📚", ["🦊 🍇 🎹 🏀 ☀️ 📚", "🐱 🍇 🎸 🏀 🌙 📚", "🦊 🍎 🎹 ⚽ ☀️ 📖", "🦊 🍇 🎹 🏀 🌈 📚"]], ["Remember: 🐸 🍓 🚁 🎸 🌈 🧩", "🐸 🍓 🚁 🎸 🌈 🧩", ["🐸 🍓 🚁 🎸 🌈 🧩", "🐸 🍎 ✈️ 🎸 🌈 🧸", "🐢 🍓 🚁 🎹 ⭐ 🧩", "🐸 🍓 🚁 🎸 ☀️ 🧩"]], ["Remember: 🐯 🍌 🛵 🎻 ⭐ 🎒", "🐯 🍌 🛵 🎻 ⭐ 🎒", ["🐯 🍌 🛵 🎻 ⭐ 🎒", "🦁 🍌 🚲 🎻 ⭐ 📚", "🐯 🍎 🛵 🎸 🌟 🎒", "🐯 🍌 🛵 🎻 🌙 🧢"]], ["Remember: 🐨 🍊 🚀 🥁 🌧️ 📕", "🐨 🍊 🚀 🥁 🌧️ 📕", ["🐨 🍊 🚀 🥁 🌧️ 📕", "🐼 🍊 ✈️ 🥁 ☀️ 📕", "🐨 🍎 🚀 🎸 🌧️ 📗", "🐨 🍊 🚀 🥁 🌈 📘"]], ["Remember: 🐵 🍍 🚙 🎺 🌞 📘", "🐵 🍍 🚙 🎺 🌞 📘", ["🐵 🍍 🚙 🎺 🌞 📘", "🐒 🍌 🚗 🎺 🌙 📕", "🐵 🍍 🚲 🎸 🌞 📘", "🐵 🍊 🚙 🎺 ⭐ 📗"]], ["Remember: 🦋 🍉 🚁 🎸 🌟 📚", "🦋 🍉 🚁 🎸 🌟 📚", ["🦋 🍉 🚁 🎸 🌟 📚", "🐝 🍉 ✈️ 🎸 ⭐ 📖", "🦋 🍎 🚁 🎹 🌙 📚", "🦋 🍉 🚲 🎸 🌟 📕"]]], "math": [["15 + 27 = ?", "42", ["32", "42", "52", "40"]], ["8 × 6 = ?", "48", ["42", "48", "54", "56"]], ["50 − 17 + 8 = ?", "41", ["31", "41", "45", "33"]], ["7 × 4 + 6 = ?", "34", ["28", "30", "34", "36"]], ["36 ÷ 6 + 9 = ?", "15", ["12", "15", "18", "21"]], ["9 × 5 − 10 = ?", "35", ["25", "30", "35", "40"]], ["72 ÷ 8 + 6 = ?", "15", ["12", "15", "16", "18"]], ["12 + 8 × 2 = ?", "28", ["28", "40", "32", "24"]], ["100 − 45 + 5 = ?", "60", ["50", "55", "60", "65"]], ["6 × 7 − 9 = ?", "33", ["31", "33", "35", "37"]]], "detective": [["Ravi is taller than Arun. Arun is taller than Kiran. Who is shortest?", "Kiran", ["Ravi", "Arun", "Kiran", "Cannot tell"]], ["A clock starts at 3. Move four numbers clockwise. Where do you land?", "7", ["5", "6", "7", "8"]], ["All birds have wings. A sparrow is a bird. What can we conclude?", "It has wings", ["It has wings", "It is blue", "It can swim", "It is large"]], ["A box is heavier than a book. The book is heavier than a pencil. Which is lightest?", "Pencil", ["Box", "Book", "Pencil", "Cannot tell"]], ["You see wet roads and dark clouds. Most likely reason?", "Rain", ["Snow", "Rain", "Sun", "Wind"]], ["Maya is before Ravi. Ravi is before Ali. Who is last?", "Ali", ["Maya", "Ravi", "Ali", "Cannot tell"]], ["If today is Monday, two days later is?", "Wednesday", ["Tuesday", "Wednesday", "Thursday", "Friday"]], ["A footprint is found at a door. What is it?", "A clue", ["A clue", "A solution", "A question", "A prize"]], ["Five cows have four legs each. How many legs?", "20", ["10", "15", "20", "25"]], ["Which clue is least useful in a mystery?", "An unrelated fact", ["A footprint", "A witness clue", "A broken lock", "An unrelated fact"]]], "pattern": [["2, 4, 6, 8, ?", "10", ["9", "10", "11", "12"]], ["3, 6, 12, 24, ?", "48", ["36", "42", "48", "54"]], ["🔴 🔵 🔴 🔵 🔴 ?", "🔵", ["🔴", "🟢", "🔵", "🟡"]], ["5, 10, 15, 20, ?", "25", ["22", "25", "30", "35"]], ["10, 9, 8, 7, ?", "6", ["5", "6", "7", "8"]], ["A, C, E, G, ?", "I", ["H", "I", "J", "K"]], ["1, 4, 9, 16, ?", "25", ["20", "24", "25", "30"]], ["⭐ 🌙 ⭐ 🌙 ⭐ ?", "🌙", ["⭐", "🌙", "☀️", "🌈"]], ["20, 18, 16, 14, ?", "12", ["10", "11", "12", "13"]], ["2, 3, 5, 8, 12, ?", "17", ["15", "16", "17", "18"]]], "word": [["Unscramble: T A C", "CAT", ["CAT", "ACT", "COT", "CUT"]], ["Unscramble: R E T A W", "WATER", ["WATER", "WRITE", "TOWER", "TEAR"]], ["Unscramble: L O O H C S", "SCHOOL", ["SCHOOL", "CHOOLS", "CHOOSE", "SCOHOL"]], ["Opposite of HOT?", "COLD", ["COLD", "WARM", "FAST", "HIGH"]], ["Which word names an animal?", "TIGER", ["TABLE", "TIGER", "TRAIN", "TREE"]], ["SUN + FLOWER = ?", "SUNFLOWER", ["SUNFLOWER", "SUNLIGHT", "FLOWERBED", "SUNSET"]], ["Which word rhymes with CAT?", "BAT", ["DOG", "BAT", "SUN", "TREE"]], ["Which is a fruit?", "MANGO", ["CARROT", "MANGO", "POTATO", "SPINACH"]], ["Plural of CHILD?", "CHILDREN", ["CHILDS", "CHILDREN", "CHILDES", "CHILD"]], ["Which word means very happy?", "JOYFUL", ["ANGRY", "JOYFUL", "TIRED", "SAD"]]], "spot": [["Which is the animal?", "🐱", ["📚", "✏️", "🐱", "📐"]], ["Which tells time?", "⌚", ["🎒", "⌚", "📚", "✏️"]], ["Which is a fruit?", "🍎", ["⚽", "📖", "🍎", "🧢"]], ["Which symbol is different?", "⭐", ["🔵", "🔵", "🔵", "⭐"]], ["Which is transport?", "🚲", ["🍎", "📚", "🚲", "🎨"]], ["Which is musical?", "🎸", ["🎸", "📕", "✏️", "🌳"]], ["Which belongs in the sky?", "☁️", ["🐟", "🌳", "☁️", "🐘"]], ["Which is a school-subject symbol?", "📐", ["🍕", "📐", "🚗", "🐶"]], ["Which is used for communication?", "📱", ["🥁", "📱", "🍎", "🪁"]], ["Which is a sport?", "🏏", ["📚", "🍌", "🏏", "🧸"]]], "shop": [["2 apples at ₹10 each + milk ₹25 = ?", "₹45", ["₹35", "₹40", "₹45", "₹50"]], ["₹100 − ₹60 = ?", "₹40", ["₹20", "₹30", "₹40", "₹50"]], ["₹50 item with ₹10 discount = ?", "₹40", ["₹30", "₹35", "₹40", "₹45"]], ["3 pencils at ₹5 each = ?", "₹15", ["₹10", "₹15", "₹20", "₹25"]], ["₹200 − ₹75 = ?", "₹125", ["₹100", "₹115", "₹125", "₹135"]], ["2 notebooks at ₹30 each = ?", "₹60", ["₹50", "₹60", "₹70", "₹80"]], ["₹90 split equally among 3 children = ?", "₹30", ["₹20", "₹25", "₹30", "₹35"]], ["₹40 toy + ₹15 ball = ?", "₹55", ["₹45", "₹50", "₹55", "₹60"]], ["You have ₹100 and spend ₹35. Left?", "₹65", ["₹55", "₹60", "₹65", "₹70"]], ["5 candies at ₹2 each = ?", "₹10", ["₹8", "₹10", "₹12", "₹15"]]], "future": [["Best first step for school plastic waste?", "Measure and sort the waste", ["Ignore it", "Measure and sort the waste", "Burn it", "Throw it away"]], ["Best low-cost reading corner?", "Reuse boxes and donated books", ["Do nothing", "Reuse boxes and donated books", "Close the room", "Waste paper"]], ["Best way to save garden water?", "Use collected rainwater", ["Leave tap running", "Use collected rainwater", "Waste drinking water", "Never water plants"]], ["Classroom is dark. Smart solution?", "Use daylight and clean windows", ["Block windows", "Use daylight and clean windows", "Turn off all lights", "Paint windows black"]], ["How can students reduce paper waste?", "Use both sides of paper", ["Use one side only", "Use both sides of paper", "Throw paper away", "Tear notebooks"]], ["A broken chair can become a project. What skill helps?", "Creative reuse", ["Creative reuse", "Ignoring it", "Throwing it", "Hiding it"]], ["Which project helps birds?", "Make a safe bird-water station", ["Make loud noise", "Make a safe bird-water station", "Remove trees", "Waste water"]], ["How can a team solve a problem better?", "Share ideas and test them", ["Argue", "Share ideas and test them", "Stop trying", "Choose randomly"]], ["What makes a model useful?", "It solves a real problem", ["It looks expensive", "It solves a real problem", "It is heavy", "It has no purpose"]], ["What is a good invention idea?", "Simple solution to a real need", ["Random object", "Simple solution to a real need", "Copy without thinking", "Something nobody can use"]]], "ai": [["AI gives a confident answer. What should you do?", "Check with another trusted source", ["Believe immediately", "Check with another trusted source", "Share everywhere", "Never ask questions"]], ["Safest information to give an AI tool?", "A general school question", ["Your password", "Your address", "A general school question", "A private photo"]], ["What makes a prompt clearer?", "Giving useful details", ["Giving useful details", "Random words", "No context", "Password"]], ["Can AI make mistakes?", "Yes", ["Never", "Yes", "Only at night", "Only children can make mistakes"]], ["Should you share a friend's private photo with AI?", "No", ["Yes", "No", "Always", "Only if funny"]], ["AI can be useful for?", "Helping generate ideas", ["Helping generate ideas", "Replacing every teacher", "Knowing everything perfectly", "Reading minds"]], ["AI homework: best approach?", "Learn and verify the answer", ["Copy blindly", "Learn and verify the answer", "Never read it", "Submit without checking"]], ["Which is a strong password practice?", "Keep passwords private", ["Share with friends", "Keep passwords private", "Post online", "Use your name only"]], ["AI can recognize patterns in data. Useful?", "Yes", ["No", "Yes", "Only for games", "Only for phones"]], ["Who should make important decisions about children?", "Responsible humans", ["A random bot", "Responsible humans", "A game", "A password"]]], "treasure": [["I have hands but cannot clap. What am I?", "Clock", ["Clock", "Tree", "Book", "Shoe"]], ["Many keys but cannot open a door?", "Keyboard", ["Keyboard", "Bottle", "Bag", "Chair"]], ["1, 3, 5, 7, ?", "9", ["8", "9", "10", "11"]], ["I am full of pages but I am not a tree. What am I?", "Book", ["Book", "Cup", "Shoe", "Ball"]], ["I have four legs but cannot walk. What am I?", "Table", ["Table", "Bird", "Fish", "Cloud"]], ["I travel around the world while staying in a corner. What am I?", "Stamp", ["Stamp", "Car", "Tree", "Chair"]], ["The more you take, the more you leave behind. What are they?", "Footsteps", ["Coins", "Footsteps", "Books", "Clouds"]], ["What has a face and two hands?", "Clock", ["Clock", "Shoe", "Bag", "Tree"]], ["What comes next: 2, 4, 6, 8?", "10", ["9", "10", "11", "12"]], ["What is opposite of NORTH?", "South", ["East", "West", "South", "North"]]]};

let teams=["🦁 Lions","🐯 Tigers","🦅 Eagles","🐉 Dragons"];
let scores={};
let activeTeam=teams[0];
let gameIndex=0,questionIndex=0;
let timerId=null,timeLeft=10,started=false,revealed=false,soundOn=true;
let memoryPhase="ready"; // ready -> show -> guess

teams.forEach(t=>scores[t]=0);
const $=id=>document.getElementById(id);

function enterFull(){
  if(!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(()=>{});
}

function renderHome(){
  $("homeTeams").innerHTML=teams.map(t=>`<span class="pill">👥 ${t}</span>`).join("");
  $("gameTable").innerHTML=GAMES.map((g,i)=>`
    <div class="tableCard ${i===gameIndex?"current":""} ${i>gameIndex?"locked":""}">
      <div class="num">GAME ${String(i+1).padStart(2,"0")}</div>
      <div class="gameIcon">${g[0]}</div>
      <div class="gameName">${g[1]}</div>
      <div class="gameSkill">${g[2]}</div>
      <div class="hint">${i<gameIndex?"✅ COMPLETED":i===gameIndex?"▶ NEXT":"🔒 LOCKED"}</div>
    </div>`).join("");
}

function renderRail(){
  $("railGames").innerHTML=GAMES.map((g,i)=>`
    <button class="railGame ${i===gameIndex?"current":""} ${i<gameIndex?"done":""} ${i>gameIndex?"locked":""}" data-i="${i}" ${i!==gameIndex?"disabled":""}>
      <span class="railIcon">${g[0]}</span>
      <span><div class="railName">Game ${i+1} • ${g[1]}</div><div class="railSkill">${i<gameIndex?"Completed":i===gameIndex?g[2]:"Locked — finish previous game"}</div></span>
    </button>`).join("");
}

function renderTeams(){
  $("liveTeams").innerHTML=teams.map(t=>`<button class="teamBtn ${t===activeTeam?"activeTeam":""}" data-team="${encodeURIComponent(t)}">${t}</button>`).join("");
  document.querySelectorAll("#liveTeams .teamBtn").forEach(b=>b.onclick=()=>{
    activeTeam=decodeURIComponent(b.dataset.team);renderScores();
  });
}

function renderScores(){
  $("activeScore").textContent=scores[activeTeam]||0;
  $("leader").innerHTML=Object.entries(scores).sort((a,b)=>b[1]-a[1]).map((x,i)=>`
    <div class="leaderCard"><b>${["🥇","🥈","🥉","🏅"][i]||"⭐"} ${x[0]}</b><br><span>${x[1]} ⭐</span></div>`).join("");
  renderTeams();
}

function addTeam(){
  const input=$("teamInput");
  const name=input.value.trim();
  if(!name){alert("Please enter a team name.");return;}
  if(teams.includes(name)){alert("That team already exists.");return;}
  teams.push(name);scores[name]=0;activeTeam=name;input.value="";
  renderHome();renderScores();$("homeStatus").textContent=name+" added successfully!";
}

function removeTeam(){
  if(teams.length<=1){alert("At least one team must remain.");return;}
  const name=prompt("Enter the EXACT team name to remove:\n\n"+teams.join("\n"));
  if(!name)return;
  const idx=teams.indexOf(name.trim());
  if(idx<0){alert("Team not found. Please use the exact displayed name.");return;}
  const removed=teams.splice(idx,1)[0];
  delete scores[removed];
  if(activeTeam===removed)activeTeam=teams[0];
  renderHome();renderScores();$("homeStatus").textContent=removed+" removed.";
}

function startJourney(){
  if(teams.length===0){alert("Add at least one team first.");return;}
  $("home").classList.add("hide");$("game").classList.remove("hide");
  gameIndex=0;questionIndex=0;started=false;revealed=false;memoryPhase="ready";
  enterFull();setupGame();$("status").textContent="🚀 Game 1 is ready. Let the journey begin!";
}

function setupGame(){
  stopTimer();started=false;revealed=false;
  memoryPhase="ready";
  $("mission").textContent="GAME "+String(gameIndex+1).padStart(2,"0");
  $("gameTitle").textContent=GAMES[gameIndex][0]+" "+GAMES[gameIndex][1];
  $("skill").textContent=GAMES[gameIndex][2];
  $("progressText").textContent=`GAME ${gameIndex+1} / ${GAMES.length}`;
  $("progressFill").style.width=((gameIndex+1)/GAMES.length*100)+"%";
  $("timer").textContent="10";$("startQ").disabled=false;
  renderRail();renderScores();renderQuestion();
}

function startQuestion(){
  const type=GAMES[gameIndex][3];

  // MEMORY MASTER:
  // Initial state is blurred. Press START to reveal the objects for memorization.
  // After the 10-second memorization phase, objects automatically blur again.
  if(type==="memory"){
    if(memoryPhase==="ready"){
      memoryPhase="show";
      started=true;revealed=false;
      $("startQ").disabled=true;
      $("status").textContent="👀 MEMORIZE! The objects are visible now.";
      renderQuestion();
      startTimer("memory");
      beep(680);
      return;
    }
    return;
  }

  started=true;revealed=false;$("startQ").disabled=true;
  $("status").textContent="🚀 "+activeTeam+" — GO!";
  startTimer("question");renderQuestion();beep(620);
}

function startTimer(mode){
  stopTimer();timeLeft=10;$("timer").textContent=timeLeft;
  timerId=setInterval(()=>{
    timeLeft--;$("timer").textContent=timeLeft;
    if(timeLeft<=0){
      stopTimer();

      if(mode==="memory"){
        memoryPhase="guess";
        started=false;
        $("timer").textContent="—";
        $("startQ").disabled=true;
        $("status").textContent="🧠 TIME! The board is hidden. Now choose the set you remember.";
        renderQuestion();
        beep(130);
      }else{
        $("status").textContent="⏰ TIME OVER! The answer is still hidden. Press REVEAL.";
        beep(130);
      }
    }
  },1000);
}

function stopTimer(){
  if(timerId){clearInterval(timerId);timerId=null;}
}

function revealAnswer(){
  const type=GAMES[gameIndex][3];

  if(type==="memory" && memoryPhase!=="guess"){
    $("status").textContent="🧠 First memorize the board, then the timer will hide it.";
    return;
  }

  revealed=true;stopTimer();renderQuestion();
  $("status").textContent="👀 ANSWER REVEALED. Award points if correct.";
  beep(420);
}

function nextQuestion(){
  stopTimer();
  questionIndex++;
  if(questionIndex>=10){completeGame();return;}
  started=false;revealed=false;memoryPhase="ready";
  $("timer").textContent="10";$("startQ").disabled=false;
  $("status").textContent="Next question ready.";renderQuestion();
}

function pointButtons(){
 return `<div class="points">Award: <button onclick="givePoints(5)">+5 ⭐</button><button onclick="givePoints(10)">+10 ⭐</button><button onclick="givePoints(20)">+20 ⭐</button><button onclick="givePoints(50)">+50 ⭐</button></div>`;
}

function givePoints(n){
 scores[activeTeam]+=n;renderScores();party();celebrate("🎉 AMAZING!",activeTeam+" earned +"+n+" points!");
 $("status").textContent=activeTeam+" earned +"+n+" points.";
}

function renderQuestion(){
  const type=GAMES[gameIndex][3];
  if(type==="memory") renderMemory();
  else renderNormal(type);
}

function renderMemory(){
  const q=DATA.memory[questionIndex];

  // READY: blurred from the very first screen.
  // SHOW: clear board during the memorization countdown.
  // GUESS: blurred again and four choices appear.
  const isShow=memoryPhase==="show";
  const isGuess=memoryPhase==="guess";
  const isReady=memoryPhase==="ready";

  const choiceButtons=isGuess ? q[2].map(x=>
    `<button class="option memoryChoice" data-answer="${encodeURIComponent(x)}">${x}</button>`
  ).join("") : "";

  $("question").innerHTML=`<div class="challenge">
    <h2>🧠 MEMORIZE THE BOARD!</h2>
    <p class="muted">
      ${isReady?"Press START to reveal the objects.":isShow?"👀 Memorize them before the timer ends!":"🤔 Which set did you see?"}
    </p>

    <div class="memoryGrid ${isShow?"":"blur"}">
      ${q[1].split(" ").map(x=>`<div class="memoryTile">${x}</div>`).join("")}
    </div>

    ${isGuess ? `<div class="options">${choiceButtons}</div>` : ""}
    ${revealed ? `<h3>✅ Correct set: ${q[1]}</h3>${pointButtons()}` : ""}
  </div>`;

  if(isGuess && !revealed) bindOptions(q[1]);
}

function renderNormal(type){
  const q=DATA[type][questionIndex];
  $("question").innerHTML=`<div class="challenge">
    <h2>${q[0]}</h2>
    <div class="options">${q[2].map(x=>`<button class="option" data-answer="${encodeURIComponent(x)}">${x}</button>`).join("")}</div>
    ${revealed?`<h3>Answer: ${q[1]}</h3>${pointButtons()}`:""}
  </div>`;
  if(started)bindOptions(q[1]);
}

function bindOptions(correct){
 document.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{
   const answer=decodeURIComponent(btn.dataset.answer);
   document.querySelectorAll(".option").forEach(b=>b.disabled=true);

   if(answer===String(correct)){
     btn.classList.add("correct");party();beep(760);
     $("status").textContent="🎯 CORRECT! Choose the points.";
     $("status").insertAdjacentHTML("beforeend",pointButtons());
   }else{
     btn.classList.add("wrong");beep(180);
     $("status").textContent="❌ Not correct. Press REVEAL to check.";
   }
 });
}

function completeGame(){
  stopTimer();started=false;
  const sorted=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  $("endTitle").textContent=GAMES[gameIndex][0]+" "+GAMES[gameIndex][1]+" COMPLETE!";
  $("finalScores").innerHTML=sorted.map((x,i)=>`<div class="final"><span>${["🥇","🥈","🥉","🏅"][i]||"⭐"} ${x[0]}</span><b>${x[1]} ⭐</b></div>`).join("");
  $("gameEnd").classList.remove("hide");party();
  $("nextGame").textContent=gameIndex===GAMES.length-1?"🏆 FINISH PROJECT":"🚀 NEXT GAME";
}

function nextGame(){
  $("gameEnd").classList.add("hide");

  if(gameIndex<GAMES.length-1){
    gameIndex++;questionIndex=0;
    setupGame();enterFull();
    $("status").textContent="🎮 Game "+(gameIndex+1)+" unlocked! Get ready.";
  }else{
    $("game").classList.add("hide");$("home").classList.remove("hide");
    $("homeStatus").textContent="🏆 ALL GAMES COMPLETE! Project Udaan finished!";
    renderHome();
  }
}

function goHome(){
  stopTimer();$("gameEnd").classList.add("hide");$("game").classList.add("hide");$("home").classList.remove("hide");renderHome();
}

function party(){
 for(let i=0;i<85;i++){
   const c=document.createElement("div");c.className="confetti";
   c.style.left=Math.random()*100+"vw";
   c.style.background=["#ff3d81","#2868ff","#00bcd4","#ff9f1c","#16a66b","#8b5cf6"][i%6];
   c.style.animationDelay=Math.random()*.3+"s";
   document.body.appendChild(c);setTimeout(()=>c.remove(),2100);
 }
}

function celebrate(title,text){
 $("celebrateTitle").textContent=title;$("celebrateText").textContent=text;
 $("celebrate").classList.remove("hide");setTimeout(()=>$("celebrate").classList.add("hide"),1300);
}

function beep(freq){
 if(!soundOn)return;
 try{
   const A=new AudioContext(),o=A.createOscillator(),g=A.createGain();
   o.connect(g);g.connect(A.destination);o.frequency.value=freq;g.gain.value=.04;o.start();
   setTimeout(()=>{o.stop();A.close()},130);
 }catch(e){}
}

$("addHome").onclick=addTeam;
$("removeHome").onclick=removeTeam;
$("teamInput").addEventListener("keydown",e=>{if(e.key==="Enter")addTeam();});
$("addLive").onclick=()=>{const n=prompt("Enter new team name:");if(n){$("teamInput").value=n;addTeam();}};
$("removeLive").onclick=removeTeam;
$("launch").onclick=startJourney;
$("startQ").onclick=startQuestion;
$("reveal").onclick=revealAnswer;
$("nextQ").onclick=nextQuestion;
$("nextGame").onclick=nextGame;
$("homeBtn").onclick=goHome;
$("full").onclick=$("homeFull").onclick=enterFull;
$("reset").onclick=()=>{teams.forEach(t=>scores[t]=0);renderScores();$("status").textContent="All scores reset.";}
$("theme").onclick=$("homeTheme").onclick=()=>{
 document.body.classList.toggle("dark");
 const icon=document.body.classList.contains("dark")?"☀️":"🌙";
 $("theme").textContent=icon;$("homeTheme").textContent=icon;
};
$("sound").onclick=$("homeSound").onclick=()=>{
 soundOn=!soundOn;
 const icon=soundOn?"🔊":"🔇";
 $("sound").textContent=icon;$("homeSound").textContent=icon;
};

renderHome();renderRail();renderScores();
