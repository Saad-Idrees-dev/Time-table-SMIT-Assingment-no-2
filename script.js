function toggleMode(){
  document.body.classList.toggle("dark");

  const btn = document.getElementById("modeBtn");

  if(document.body.classList.contains("dark")){
    btn.innerText = "Light Mode";
  }else{
    btn.innerText = "Dark Mode";
  }
}