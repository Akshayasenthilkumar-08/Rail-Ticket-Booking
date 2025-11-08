 var word=document.getElementById("word");
      var letter=word.textContent.split("");
      word.innerHTML=letter.map((p)=>{
         if(p === " ") return `<span>&nbsp;</span>`;
         return `<span>${p}</span>`
      })
      .join("")