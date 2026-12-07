from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

llm = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0,
    max_tokens=None
)

if __name__ == "__main__":
    while True:
        usr = input("You: ")

        if usr.lower() == "exit":
            break

        ans = llm.invoke(usr)
        print(ans.content)
# while True:
#     usr = input("You: ")

#     if usr.lower() == "exit":
#         print("Chatbot: Goodbye!")
#         break

#     ans = llm.invoke(usr)

#     print("Bot: ",ans.content)
