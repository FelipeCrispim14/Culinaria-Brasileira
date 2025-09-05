    window.addEventListener("load", () => {
      document.body.classList.add("fade-in");
    });

    document.querySelectorAll("a[href]").forEach(link => {
      let destino = link.getAttribute("href");
      if (destino && !destino.startsWith("http")) { 
        link.addEventListener("click", function(e) {
          e.preventDefault();
          document.body.classList.remove("fade-in");
          document.body.classList.add("fade-out");
          setTimeout(() => {
            window.location.href = destino;
          }, 500);
        });
      }
    });

    
    const easterEgg = document.getElementById("easter-egg");
    const segredo = ["b","r","a","s","i","l"];
    let pos = 0;

    document.addEventListener("keydown", (e) => {
      if(e.key.toLowerCase() === segredo[pos]) {
        pos++;
        if(pos === segredo.length) {
          easterEgg.classList.add("show");
          setTimeout(() => easterEgg.classList.remove("show"), 3000);
          pos = 0;
        }
      } else {
        pos = 0;
      }
    });

     

