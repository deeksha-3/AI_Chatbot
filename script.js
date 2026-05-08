function sendMessage(){

  let input = document.getElementById("userInput").value;

  if(input.trim() === "") return;

  let chatbox = document.getElementById("chatbox");

  chatbox.innerHTML += `
    <div class="message user">
      ${input}
    </div>
  `;

  let reply = "🤖 I am your AI Assistant!";

  if(input.toLowerCase().includes("hello")){
    reply = "👋 Hello! How can I help you today?";
  }

  else if(input.toLowerCase().includes("name")){
    reply = "🤖 My name is AI Assistant.";
  }

  else if(input.toLowerCase().includes("project")){
    reply = "📚 This is an attractive AI chatbot project.";
  }

  else if(input.toLowerCase().includes("ai")){
    reply = "🧠 Artificial Intelligence helps machines think smartly.";
  }

  else if(input.toLowerCase().includes("bye")){
    reply = "👋 Goodbye! Have a great day.";
  }

  setTimeout(()=>{

    chatbox.innerHTML += `
      <div class="message bot">
        ${reply}
      </div>
    `;

    chatbox.scrollTop = chatbox.scrollHeight;

  },500);

  document.getElementById("userInput").value = "";
}