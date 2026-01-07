/* ============================================================
   MAIN JAVASCRIPT - IKRAN ABDULLAHI
   ============================================================ */

window.onload = showHome;

// --- 1. HOME PAGE ---
function showHome() {
    const content = document.getElementById("content");
    content.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #1e5eff;">Home Page</h2>
            <p style="font-size: 18px;">Welcome to my JavaScript Project.</p>
            <p>This project cover Chapters 7, 8, and 9 with visible outputs.</p>
        </div>
    `;
}

// --- 2. ABOUT ME ---
function showAbout() {
    document.getElementById("content").innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #1e5eff; margin-bottom: 20px;">About Me</h2>
            <img src="image.jpg" alt="Profile" style="width: 180px; height: 180px; border-radius: 50%; object-fit: cover; border: 5px solid #1e5eff; box-shadow: 0 8px 15px rgba(0,0,0,0.2); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            <div style="text-align: left; max-width: 400px; margin: 25px auto; background: #fff; padding: 20px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border-left: 8px solid #1e5eff;">
                <p><strong>Name:</strong> Ikran Abdullahi Ibrahim</p>
                <p><strong>ID:</strong> C5240003</p>
                <p><strong>University:</strong> Jamhuuriya</p>
                <p><strong>Faculty:</strong> IT</p>
                <p><strong>Department:</strong> Multimedia</p>
                <hr style="border: 0.5px solid #eee; margin: 15px 0;">
                <p style="font-weight: bold; color: #1e5eff;">Useful Resources:</p>
                <ul style="list-style: none; padding: 0;">
                    <li style="margin-bottom: 8px;">🔗 <a href="https://developer.mozilla.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">MDN Web Docs</a></li>
                    <li style="margin-bottom: 8px;">🔗 <a href="https://www.freecodecamp.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">FreeCodeCamp</a></li>
                    <li style="margin-bottom: 8px;">🔗 <a href="https://www.geeksforgeeks.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">GeeksforGeeks</a></li>
                </ul>
            </div>
        </div>
    `;
}

// --- 3. SHOW CHAPTERS NAVIGATION ---
function showChapters() {
    document.getElementById("content").innerHTML = `
        <div style="text-align: center;">
            <h2 style="color: #28a745;">JavaScript Chapters</h2>
            <button class="chapter-btn" onclick="chapter7()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 7 (20 Objects)</button>
            <button class="chapter-btn" onclick="chapter8()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 8 (20 DOM)</button>
            <button class="chapter-btn" onclick="chapter9()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 9 (20 Events)</button>
        </div>
        <div id="chapter-display" style="margin-top: 30px;"></div>
    `;
}

/* --- CHAPTER 7: 20 OBJECTS --- */
function chapter7() {
    let output = "<h3>Chapter 7: Object Operations</h3><div style='display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:15px;'>";
    for(let i=1; i<=20; i++) {
        let student = { id: i, name: "Student "+i, grade: Math.floor(Math.random() * 100) };
        output += `
            <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #ddd;">
                <strong>Ex ${i}: Student Object</strong><br>
                <button onclick="alert('Student: ${student.name}\\nGrade: ${student.grade}%')">Show Info</button>
                <div style="margin-top:5px; font-size:12px; color:#666; background:#eee; padding:5px;">Output: ${JSON.stringify(student)}</div>
            </div>`;
    }
    output += "</div>";
    document.getElementById("chapter-display").innerHTML = output;
}

/* --- CHAPTER 8: 20 ADVANCED DOM EXAMPLES (CUSUB) --- */
function chapter8() {
    let output = `
        <h3 style="color: #d9534f;">Chapter 8: Real-time DOM Manipulation</h3>
        <p>Guji badhamada si aad u aragto isbedelka tooska ah (Visual Output).</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    `;

    // 1. Add List Item
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>1. Create/Append Child:</strong> <ul id="listEx"><li>Base Item</li></ul> <button onclick="let li=document.createElement('li'); li.innerText='New Item'; document.getElementById('listEx').appendChild(li);">Add Li</button></div>`;

    // 2. Remove Element
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>2. Remove Child:</strong> <p id="remP">Delete me!</p> <button onclick="document.getElementById('remP').remove();">Remove P</button></div>`;

    // 3. Change Img Src
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>3. Change Attribute:</strong> <img id="chImg" src="https://via.placeholder.com/40" style="display:block;margin:5px 0;"> <button onclick="document.getElementById('chImg').src='https://via.placeholder.com/40/blue/white?text=OK'">Change Src</button></div>`;

    // 4. Show/Hide Box
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>4. Toggle Display:</strong> <div id="tBox" style="height:20px; background:red;"></div> <button onclick="let b=document.getElementById('tBox'); b.style.display=(b.style.display==='none'?'block':'none');">Toggle</button></div>`;

    // 5. Random Background
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>5. Style Change:</strong> <div id="bgB" style="padding:5px;">Color Box</div> <button onclick="document.getElementById('bgB').style.backgroundColor='#'+Math.floor(Math.random()*16777215).toString(16);">Random Color</button></div>`;

    // 6. InnerHTML
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>6. Inject HTML:</strong> <div id="inH">Text</div> <button onclick="document.getElementById('inH').innerHTML='<b style=color:green>Success!</b>';">Go</button></div>`;

    // 7. Counter
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>7. Counter (innerText):</strong> <span id="cnt" style="font-size:20px;">0</span> <button onclick="let s=document.getElementById('cnt'); s.innerText=parseInt(s.innerText)+1;">+</button></div>`;

    // 8. Input Value Mirror
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>8. Get Input Value:</strong> <input type="text" id="inpV" oninput="document.getElementById('mirr').innerText=this.value"> <p id="mirr" style="color:blue;"></p></div>`;

    // 9. Change Border
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>9. Border Change:</strong> <div id="borB" style="border:1px solid black;">Box</div> <button onclick="document.getElementById('borB').style.border='3px dotted orange';">Change</button></div>`;

    // 10. Replace Heading
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>10. OuterHTML:</strong> <h5 id="oldH">Heading</h5> <button onclick="document.getElementById('oldH').outerHTML='<h3 style=color:red>New H3</h3>';">Replace</button></div>`;

    // 11. Disable Input
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>11. Disable Element:</strong> <input id="disInp"> <button onclick="document.getElementById('disInp').disabled=true;">Lock</button></div>`;

    // 12. Add Tooltip
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>12. Add Tooltip:</strong> <p id="tipP">Hover me</p> <button onclick="document.getElementById('tipP').title='Hello World!'; alert('Title added')">Set Tip</button></div>`;

    // 13. Box Shadow
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>13. Box Shadow:</strong> <div id="shd" style="background:#eee;">Box</div> <button onclick="document.getElementById('shd').style.boxShadow='5px 5px 5px gray';">Shadow</button></div>`;

    // 14. Change Font
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>14. Font Family:</strong> <p id="fP">Text</p> <button onclick="document.getElementById('fP').style.fontFamily='Courier New';">Courier</button></div>`;

    // 15. Create Button
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;" id="btnCont"><strong>15. Create Btn:</strong> <button onclick="let b=document.createElement('button'); b.innerText='New'; document.getElementById('btnCont').appendChild(b);">Generate</button></div>`;

    // 16. Width Change
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>16. Change Width:</strong> <div id="wBox" style="width:20px;height:10px;background:blue;"></div> <button onclick="document.getElementById('wBox').style.width='100px';">Grow</button></div>`;

    // 17. Change Type (Password to Text)
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>17. Change Type:</strong> <input type="password" id="pass" value="123"> <button onclick="document.getElementById('pass').type='text';">Show Pass</button></div>`;

    // 18. Set Attribute (ID)
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>18. Set ID:</strong> <p id="pOld">Change my ID</p> <button onclick="document.getElementById('pOld').id='pNew'; alert('ID changed to pNew')">Change ID</button></div>`;

    // 19. Text Transform
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>19. Uppercase:</strong> <p id="upP">small letters</p> <button onclick="document.getElementById('upP').style.textTransform='uppercase';">CAPS</button></div>`;

    // 20. Clear Inner Area
    output += `<div style="border:1px solid #ddd; padding:10px; border-radius:8px;"><strong>20. Clear Content:</strong> <div id="clA" style="background:yellow;">Old Content</div> <button onclick="document.getElementById('clA').innerHTML='Cleared!';">Clear</button></div>`;

    output += "</div>";
    document.getElementById("chapter-display").innerHTML = output;
}

/* --- CHAPTER 9: 20 EVENTS --- */
function chapter9() {
    let output = "<h3>Chapter 9: Interactive Events</h3><div style='display:grid; grid-template-columns: 1fr 1fr; gap:10px;'>";
    const events = ["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "contextmenu", "focus", "blur", "input", "change", "copy", "paste", "keydown", "keyup", "wheel", "drag", "invalid", "scroll", "reset"];
    
    events.forEach((ev, index) => {
        output += `
            <div style="background:#eef2ff; padding:10px; border-radius:5px; border-left:5px solid #1e5eff;">
                <strong>${index+1}. ${ev.toUpperCase()}</strong><br>
                <input type="text" placeholder="Test ${ev} here..." id="inp${index}" style="width:100%; margin-top:5px;">
                <div id="status${index}" style="margin-top:5px; padding:5px; background:white; border:1px dashed #1e5eff; font-size:12px;">Result: Waiting...</div>
            </div>`;
    });
    output += "</div>";
    document.getElementById("chapter-display").innerHTML = output;

    events.forEach((ev, index) => {
        let el = document.getElementById(`inp${index}`);
        let status = document.getElementById(`status${index}`);
        el.addEventListener(ev, (e) => {
            status.innerHTML = `<span style="color:green;">✔ ${ev} detected!</span>`;
            status.style.backgroundColor = "#d4edda";
            if(ev === 'input') status.innerHTML = `Typing: ${e.target.value}`;
        });
    });
}

// CSS Style
const style = document.createElement('style');
style.innerHTML = `
    body { font-family: sans-serif; margin: 0; background: #f4f4f4; }
    header { background: #1e5eff; color: white; padding: 20px; text-align: center; }
    nav button { margin: 5px; padding: 10px 20px; border: none; cursor: pointer; border-radius: 5px; font-weight: bold; }
    main { padding: 30px; max-width: 950px; margin: 20px auto; background: white; border-radius: 10px; min-height: 400px; }
`;
document.head.appendChild(style);