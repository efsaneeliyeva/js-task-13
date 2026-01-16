const createPage = document.getElementById("createPage");
const oldPage = document.getElementById("oldPage");
const createQuote = document.getElementById("createQuote");
const oldQuote = document.getElementById("oldQuote");
const newQuote = document.getElementById("newQuote");
const quoteBox = document.getElementById("quoteBox");
const endpoints = "https://dummyjson.com/quotes";


createQuote.onclick = ()=>{
    createPage.style.display = "block";
    oldPage.style.display = "none";
}
oldQuote.onclick = ()=>{
    createPage.style.display = "none";
    oldPage.style.display = "block";
    oldQuotess();
}
newQuote.onclick = ()=>{
    show_quotes();
};

const show_quotes = ()=>{
    axios.get(endpoints).then((res)=>{
        if(res.status === 200){
            const quote = res.data.quotes [Math.floor(Math.random() * res.data.quotes.length)];
            quoteBox.innerHTML = "";
            const quoteDiv = document.createElement("div");
            quoteDiv.innerHTML +=`
            <p>${quote.quote}</p>
            <h3>${quote.author}</h3>
            `;

            quoteBox.appendChild(quoteDiv);
            const saveBtn = document.createElement("button");
            saveBtn.innerHTML = "save";
            saveBtn.classList.add("save");
            saveBtn.onclick=()=>{
            let saved = JSON.parse(localStorage.getItem("saved_quotes") || "[]");
            saved.push(quote);
            localStorage.setItem("saved_quotes", JSON.stringify(saved));
            show_quotes();
            }

            const cancelBtn = document.createElement("button");
            cancelBtn.innerHTML = "cancel";
            cancelBtn.classList.add("cancel");
            cancelBtn.onclick=()=>{
                show_quotes();
            }
            quoteDiv.appendChild(saveBtn);
            quoteDiv.appendChild(cancelBtn);
        }
    })
}
const oldQuotess = () => {
  const oldQuotes = document.getElementById("oldQuotes");
  let saved = JSON.parse(localStorage.getItem("saved_quotes")) || [];
  oldQuotes.innerHTML = "";
  saved.forEach((quote) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p class="oldQuotesss">${quote.quote} ➡️ ${quote.author} </p>  
    `;
    oldQuotes.appendChild(div);
    const p = div.querySelector("p");
    const delBtn = document.createElement("button");
    delBtn.innerHTML = "❌";
    delBtn.classList.add("deleteBtn");
    delBtn.onclick = () => {
        saved = saved.filter(q => q.quote !== quote.quote);
        localStorage.setItem("saved_quotes", JSON.stringify(saved));
        div.remove();
    };
    
    p.appendChild(delBtn);
    oldQuotes.appendChild(div);
    div.appendChild(p);

  });
};
oldQuotess();




const tbody = document.getElementById("tbody");
const endpoint = "https://dummyjson.com/todos";
let saved = JSON.parse(localStorage.getItem("saved_todos"));

axios.get(endpoint).then((res)=>{
    if(res.status === 200){
        saved = res.data.todos;
        localStorage.setItem("saved_todos", JSON.stringify(saved));
        tbody.innerHTML = "";
        saved.forEach((todo)=>{
            const tr = document.createElement("tr");
            tr.innerHTML += `
            <td>${todo.id}</td>
            <td>${todo.todo}</td>
            <td>${todo.completed ? "✅" : "❌"}</td>
            `;
           
          if(todo.completed == true){
            tr.classList.add("true");
        }tr.classList.add("false");

        const delBtn = document.createElement("button");
        delBtn.innerHTML = "🗑️";
        delBtn.classList.add("delete");
        delBtn.onclick = () => {
            saved = saved.filter(t => t.id !== todo.id);
            localStorage.setItem("saved_todos", JSON.stringify(saved));
            tr.remove();
        };
        const td = document.createElement("td");
        td.appendChild(delBtn);
        tr.appendChild(td);
        tbody.appendChild(tr);
        })
    }
})