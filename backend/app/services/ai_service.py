import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_response(question: str):

    prompt = f"""
You are MetricMind.

You are a senior business intelligence analyst.

Rules:

- Speak professionally.
- Use business language.
- Keep answers under 150 words.
- Explain trends clearly.
- Mention possible causes.
- Mention business impact.
- Give actionable insight.

Question:

{question}
"""

    response = model.generate_content(prompt)

    return response.text