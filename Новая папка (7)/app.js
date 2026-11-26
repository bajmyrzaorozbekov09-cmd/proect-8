const h1 = document.getElementById("text")
const btn = document.querySelector("button")
const parent = document.querySelector("#parent")
const btns = document.querySelectorAll("button")

// console.log(btns);


  // console.log(ul);

  // h1.innerHTML = "hello"
  // h1.style.color = "red"

  // const text = prompt("введите текст")
  
  // h1.innerHTML = text

  // // const text = prompt ("введите текст")

  // h1.style.color = text
  //    console.log("ul");


  // const var2 = document.createElement("li")
  // var2.innerHTML = "hello"

  // const var3 = document.createElement("li")
  //  var3.innerHTML = "hello"

  //  const var4 = document.createElement("li")
  //  var4.innerHTML = "hello"

   for (let i = 1; i <= 100; i++) {
    console.log(i); 
      const varLi = document.createElement("li")
   varLi.innerHTML = "hello" + i
   parent.append(varLi)
  }

  
 

