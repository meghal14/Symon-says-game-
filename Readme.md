# Meghal (Symon says)

Read Me Page – Easy

HTML structure
CSS styling
Responsive design

Simon Says Game – Medium

HTML + CSS
JavaScript events
Arrays and game logic

A memory game with 4 colored buttons. The game highlights a random sequence of buttons, and the player must repeat the same sequence by clicking the buttons in the correct order. After each successful round, the sequence becomes longer. The game ends when the player clicks the wrong button, and the final score is displayed.

## Chatbot setup

1. Start the frontend with VS Code Live Server on port 5500.
2. In `Model_integration`, create a `.env` file containing `GROQ_API_KEY=your_api_key`.
3. Install backend requirements with `python -m pip install -r requirement.txt`.
4. From `Model_integration`, start the API with `python -m uvicorn app:app --reload --port 8000`.

The chatbot sends messages to the local API at `http://127.0.0.1:8000`.